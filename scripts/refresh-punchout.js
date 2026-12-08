#!/usr/bin/env node
// scripts/refresh-punchout.js -- keep data/punchout-ledger.json current from /api/job-reps?punchout=1.
//
// Since 2026-12-08 the board is stage-based (Punch Out = active jobs, Warranty = old call backs), one row
// per job. The ledger remembers each open job so we can log how long it took to clear:
//   jobs[<job_id>] = { section, first_seen, last_seen, customer, rep, number, crew, company_crew }   (still open)
//   resolved[]     = { ...same, job_id, resolved, days, moved_to? }                                  (left the stage)
// first_seen = the date the job entered its stage (Leap stage_last_modified), else the first night seen.
// A job that moves Punch Out -> Warranty is logged as cleared from Punch Out (moved_to: 'warranty')
// and starts a new Warranty entry.
//
// Run nightly by .github/workflows/refresh-snapshots.yml after the SR snapshots; the commit redeploys
// Vercel, and api/job-reps.js require()s the fresh ledger.
// Usage: node scripts/refresh-punchout.js   (BASE_URL defaults to https://stats.douglasroofs.com)

const fs = require('fs');
const path = require('path');

const BASE = (process.env.BASE_URL || 'https://stats.douglasroofs.com').replace(/\/$/, '');
const FILE = path.resolve(__dirname, '..', 'data', 'punchout-ledger.json');
const TIMEOUT_MS = 240000;

const nyToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date()); // YYYY-MM-DD
const dayDiff = (a, b) => Math.max(0, Math.round((Date.parse(String(b).slice(0, 10) + 'T12:00:00Z') - Date.parse(String(a).slice(0, 10) + 'T12:00:00Z')) / 86400000));

async function fetchJson(url, attempt = 1) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: { accept: 'application/json' } });
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch { throw new Error(`HTTP ${res.status}, non-JSON body: ${text.slice(0, 200)}`); }
    if (!res.ok || (json && json.error)) throw new Error(`HTTP ${res.status}: ${text.slice(0, 200)}`);
    return json;
  } catch (e) {
    if (attempt < 3) { console.log(`  retrying after: ${e.message}`); return fetchJson(url, attempt + 1); }
    throw e;
  }
}

async function main() {
  let ledger = { updated: null, jobs: {}, resolved: [] };
  if (fs.existsSync(FILE)) ledger = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  ledger.resolved = ledger.resolved || [];
  if (!ledger.jobs) { // flag-era ledger (per customer): keep its resolved history, drop the open customers
    ledger.resolved.forEach((r) => { if (!r.section) r.section = 'punchout'; });
    delete ledger.customers; ledger.jobs = {};
    console.log('converted flag-era ledger to the stage-based format');
  }

  const url = `${BASE}/api/job-reps?punchout=1&t=${Date.now()}`;
  console.log(`GET ${url}`);
  const board = await fetchJson(url);
  if (!board.sections || !board.sections.punchout || !Array.isArray(board.sections.punchout.rows)) throw new Error('response has no sections.punchout.rows[]');
  const today = nyToday();
  const open = new Map(); // job_id -> section
  const added = [], cleared = [];

  for (const [section, sec] of Object.entries(board.sections)) {
    for (const r of sec.rows || []) {
      const id = String(r.job_id);
      open.set(id, section);
      const cur = ledger.jobs[id];
      const info = { section, customer: r.customer, rep: r.rep, number: r.number, crew: r.crew, company_crew: r.company_crew };
      const entered = r.since ? String(r.since).slice(0, 10) : today;
      if (cur && cur.section !== section) { // moved between buckets: close the old entry
        ledger.resolved.push(Object.assign({ job_id: id }, cur, { resolved: today, days: dayDiff(cur.first_seen, today), moved_to: section }));
        cleared.push(`${cur.customer} ${cur.section}->${section}`);
        delete ledger.jobs[id];
      }
      if (!ledger.jobs[id]) {
        ledger.jobs[id] = Object.assign({ first_seen: entered, last_seen: today }, info);
        added.push(`${r.customer} (${section}, since ${entered})`);
      } else {
        const j = ledger.jobs[id];
        if (entered < j.first_seen) j.first_seen = entered;
        Object.assign(j, info, { last_seen: today });
      }
    }
  }
  for (const id of Object.keys(ledger.jobs)) {
    if (open.has(id)) continue;
    const j = ledger.jobs[id];
    const days = dayDiff(j.first_seen, today);
    ledger.resolved.push(Object.assign({ job_id: id }, j, { resolved: today, days }));
    delete ledger.jobs[id];
    cleared.push(`${j.customer} (${j.section}, ${days}d)`);
  }
  ledger.resolved = ledger.resolved.slice(-500);
  ledger.updated = new Date().toISOString();
  fs.writeFileSync(FILE, JSON.stringify(ledger, null, 2) + '\n');

  const lines = [
    ...Object.entries(board.sections).map(([k, s]) => `${k}: ${s.open} open; buckets ${JSON.stringify(s.buckets)}`),
    `punchout ledger: new ${added.length ? added.join(', ') : 'none'}`,
    `punchout ledger: cleared ${cleared.length ? cleared.join(', ') : 'none'}`,
  ];
  console.log(lines.join('\n'));
  const SUMMARY = process.env.SUMMARY_FILE;
  if (SUMMARY) fs.appendFileSync(SUMMARY, lines.join('\n') + '\n');
}

main().catch((e) => { console.error(e); process.exit(1); });
