// api/doors.js -- doors knocked per rep this month, from Sales Rabbit.
//
// A "door" = a KNOCK EVENT: a SalesRabbit lead status-history entry (each disposition a rep
// records), status NOT in {Closed, Do Not Knock, Drive By}, event dated this month, credited to
// the rep who made the change (changedByUserId). This matches how Amplify counts Doors Knocked.
//
// ?office=herndon (default) | richmond   selects team scope + snapshot.
// ?live=1 : recompute fresh from Sales Rabbit (one /leadStatusHistories page, ~5-10s).
// default: serve the office SNAPSHOT instantly. Daily task refreshes the snapshot via ?live=1.
const SNAPSHOTS = {
  "herndon": {
    "updated": "2026-12-11T14:04:52.059Z",
    "total": 2614,
    "reps": [
      {
        "rep": "Brendon Mccauley",
        "doors": 516,
        "team": "RVA"
      },
      {
        "rep": "Jace Manoguerra",
        "doors": 388,
        "team": "other"
      },
      {
        "rep": "James Miles",
        "doors": 373,
        "team": "RVA"
      },
      {
        "rep": "Doug Coffman",
        "doors": 253,
        "team": "DC"
      },
      {
        "rep": "Paolo Castillo",
        "doors": 164,
        "team": "DC"
      },
      {
        "rep": "Jason Cresswell",
        "doors": 155,
        "team": "DC"
      },
      {
        "rep": "Konnor Gubler",
        "doors": 149,
        "team": "DC"
      },
      {
        "rep": "Diamond Beverly",
        "doors": 137,
        "team": "other"
      },
      {
        "rep": "David Kerns",
        "doors": 106,
        "team": "DC"
      },
      {
        "rep": "Lucas Morris",
        "doors": 99,
        "team": "DC"
      },
      {
        "rep": "Mike Mccarthy",
        "doors": 92,
        "team": "DC"
      },
      {
        "rep": "Christian Brown",
        "doors": 71,
        "team": "RVA"
      },
      {
        "rep": "Krysta Paulson",
        "doors": 49,
        "team": "DC"
      },
      {
        "rep": "Jack Obert",
        "doors": 17,
        "team": "DC"
      },
      {
        "rep": "Travis Kizzar",
        "doors": 16,
        "team": "RVA"
      },
      {
        "rep": "Andrew Funk",
        "doors": 10,
        "team": "DC"
      },
      {
        "rep": "Brian Chandler",
        "doors": 6,
        "team": "RVA"
      },
      {
        "rep": "Adam Mulvaney",
        "doors": 5,
        "team": "Office"
      },
      {
        "rep": "Harvey Shoemaker",
        "doors": 4,
        "team": "RVA"
      },
      {
        "rep": "Marc Mitchell",
        "doors": 3,
        "team": "DC"
      },
      {
        "rep": "Kyle Higginbotham",
        "doors": 1,
        "team": "Office"
      }
    ],
    "allowedReps": [
      "kyle higginbotham",
      "adam mulvaney",
      "steven arevalo",
      "marc mitchell",
      "andrew funk",
      "michael mccarthy",
      "george bechara",
      "jack obert",
      "harvey shoemaker",
      "kevin mahan",
      "robert wilson",
      "andrew prickel",
      "sean beasy",
      "christian brown",
      "travis kizzar",
      "david kerns",
      "jason cresswell",
      "liz charles",
      "doug coffman",
      "paolo castillo",
      "lucas morris",
      "brett jenkins",
      "konnor gubler",
      "krysta paulson",
      "diamond beverly",
      "brian chandler",
      "quincy edwards",
      "jace manoguerra",
      "james miles",
      "brendon mccauley"
    ],
    "roster": [
      "Kyle Higginbotham",
      "Adam Mulvaney",
      "Kyle Higginbotham",
      "Steven Arevalo",
      "Marc Mitchell",
      "Andrew Funk",
      "Mike Mccarthy",
      "George Bechara",
      "Jack Obert",
      "Harvey Shoemaker",
      "Kevin Mahan",
      "Robert Mumford-Wilson",
      "Andrew  Prickel",
      "sean beasy",
      "Christian Brown",
      "Travis Kizzar",
      "David Kerns",
      "Jason Cresswell",
      "Liz Charles",
      "Doug Coffman",
      "Paolo Castillo",
      "Lucas Morris",
      "Brett Jenkins",
      "Konnor Gubler",
      "Krysta Paulson",
      "Diamond Beverly",
      "Brian Chandler",
      "Quincy Edwards",
      "Jace Manoguerra",
      "James Miles",
      "Brendon Mccauley"
    ]
  },
  "richmond": {
    "updated": "2026-12-11T14:05:02.140Z",
    "total": 2614,
    "reps": [
      {
        "rep": "Brendon Mccauley",
        "doors": 516,
        "team": "RVA"
      },
      {
        "rep": "Jace Manoguerra",
        "doors": 388,
        "team": "other"
      },
      {
        "rep": "James Miles",
        "doors": 373,
        "team": "RVA"
      },
      {
        "rep": "Doug Coffman",
        "doors": 253,
        "team": "DC"
      },
      {
        "rep": "Paolo Castillo",
        "doors": 164,
        "team": "DC"
      },
      {
        "rep": "Jason Cresswell",
        "doors": 155,
        "team": "DC"
      },
      {
        "rep": "Konnor Gubler",
        "doors": 149,
        "team": "DC"
      },
      {
        "rep": "Diamond Beverly",
        "doors": 137,
        "team": "other"
      },
      {
        "rep": "David Kerns",
        "doors": 106,
        "team": "DC"
      },
      {
        "rep": "Lucas Morris",
        "doors": 99,
        "team": "DC"
      },
      {
        "rep": "Mike Mccarthy",
        "doors": 92,
        "team": "DC"
      },
      {
        "rep": "Christian Brown",
        "doors": 71,
        "team": "RVA"
      },
      {
        "rep": "Krysta Paulson",
        "doors": 49,
        "team": "DC"
      },
      {
        "rep": "Jack Obert",
        "doors": 17,
        "team": "DC"
      },
      {
        "rep": "Travis Kizzar",
        "doors": 16,
        "team": "RVA"
      },
      {
        "rep": "Andrew Funk",
        "doors": 10,
        "team": "DC"
      },
      {
        "rep": "Brian Chandler",
        "doors": 6,
        "team": "RVA"
      },
      {
        "rep": "Adam Mulvaney",
        "doors": 5,
        "team": "Office"
      },
      {
        "rep": "Harvey Shoemaker",
        "doors": 4,
        "team": "RVA"
      },
      {
        "rep": "Marc Mitchell",
        "doors": 3,
        "team": "DC"
      },
      {
        "rep": "Kyle Higginbotham",
        "doors": 1,
        "team": "Office"
      }
    ],
    "allowedReps": [
      "kyle higginbotham",
      "adam mulvaney",
      "steven arevalo",
      "marc mitchell",
      "andrew funk",
      "michael mccarthy",
      "george bechara",
      "jack obert",
      "harvey shoemaker",
      "kevin mahan",
      "robert wilson",
      "andrew prickel",
      "sean beasy",
      "christian brown",
      "travis kizzar",
      "david kerns",
      "jason cresswell",
      "liz charles",
      "doug coffman",
      "paolo castillo",
      "lucas morris",
      "brett jenkins",
      "konnor gubler",
      "krysta paulson",
      "diamond beverly",
      "brian chandler",
      "quincy edwards",
      "jace manoguerra",
      "james miles",
      "brendon mccauley"
    ],
    "roster": [
      "Kyle Higginbotham",
      "Adam Mulvaney",
      "Kyle Higginbotham",
      "Steven Arevalo",
      "Marc Mitchell",
      "Andrew Funk",
      "Mike Mccarthy",
      "George Bechara",
      "Jack Obert",
      "Harvey Shoemaker",
      "Kevin Mahan",
      "Robert Mumford-Wilson",
      "Andrew  Prickel",
      "sean beasy",
      "Christian Brown",
      "Travis Kizzar",
      "David Kerns",
      "Jason Cresswell",
      "Liz Charles",
      "Doug Coffman",
      "Paolo Castillo",
      "Lucas Morris",
      "Brett Jenkins",
      "Konnor Gubler",
      "Krysta Paulson",
      "Diamond Beverly",
      "Brian Chandler",
      "Quincy Edwards",
      "Jace Manoguerra",
      "James Miles",
      "Brendon Mccauley"
    ]
  }
};

const BASE = 'https://api.salesrabbit.com';
const EXCLUDE_NORM = new Set(['closed', 'donotknock', 'driveby']);
const SR_ALIAS = { 'mike mccarthy': 'michael mccarthy', 'izzy price': 'isabelle price', 'robert mumford-wilson': 'robert wilson' };
const CAP = 2000;

function tok() { const t = process.env.SALESRABBIT_TOKEN; if (!t) throw new Error('SALESRABBIT_TOKEN not set in Vercel'); return t; }
async function srGet(path, headers) { const res = await fetch(BASE + path, { headers: Object.assign({ Authorization: 'Bearer ' + tok(), Accept: 'application/json' }, headers || {}) }); const text = await res.text(); let json; try { json = JSON.parse(text); } catch (_) { json = text; } return { status: res.status, json }; }
function arr(j) { return Array.isArray(j) ? j : (j && (j.data || j.results || j.records || j.items)) || []; }
function pick(o, keys) { for (const k of keys) { if (o && o[k] != null) return o[k]; } return undefined; }
function monthStart() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), 1); }
function norm(s) { return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' '); }
function statusNorm(s) { return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]/g, ''); }
function repKey(name) { const n = norm(name); return SR_ALIAS[n] || n; }
// 2026-11-10: the Sales page groups reps by their ACTUAL SalesRabbit team name, so renaming, adding or
// moving reps between teams in SalesRabbit updates the page with no code change. '' = no team set.
function teamLabel(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
// A blank SalesRabbit team used to fail this test, which silently dropped the
// rep AND every door they knocked from the company total - they simply were
// not on the dashboard. Blank now counts as Herndon and surfaces as its own
// "No team set" group, so the gap is visible here instead of hidden. Richmond
// stays strict: a rep with no team cannot be assumed to be Richmond's.
// Every active SalesRabbit user counts (any team, or none). Richmond is no longer a separate office.
function teamAllowed(t, office) { return true; }

async function compute(office) {
  const usersRes = await srGet('/users');
  const allUsers = arr(usersRes.json).map((u) => ({
    id: String(pick(u, ['id'])),
    name: pick(u, ['fullName']) || [pick(u, ['firstName', 'first']), pick(u, ['lastName', 'last'])].filter(Boolean).join(' ').trim() || pick(u, ['name', 'email']) || '',
    team: pick(u, ['team']) || '',
    active: pick(u, ['active']),
  }));
  const allowedUsers = allUsers.filter((u) => teamAllowed(u.team, office) && u.active !== false);
  const byId = {}; allowedUsers.forEach((u) => { byId[u.id] = repKey(u.name); });
  const allowedReps = new Set(allowedUsers.map((u) => repKey(u.name)));
  const roster = allowedUsers.map((u) => u.name);
  const display = {}; allowedUsers.forEach((u) => { display[repKey(u.name)] = u.name; });
  const teamByRep = {}; allowedUsers.forEach((u) => { teamByRep[repKey(u.name)] = teamLabel(u.team); });

  const start = monthStart();
  const hdr = { 'If-Status-Modified-Since': start.toISOString() };
  const counts = {}; const seenLead = new Set(); let total = 0, eventsScanned = 0;
  for (let page = 1; page <= 120; page++) {
    const r = await srGet('/leadStatusHistories?perPage=' + CAP + '&page=' + page, hdr);
    const data = (r.json && r.json.data) || {};
    const ids = Object.keys(data);
    if (!ids.length) break;
      let fresh = 0;
    for (const lid of ids) {
      if (seenLead.has(lid)) continue; seenLead.add(lid); fresh++;
        const evs = data[lid] || [];
      for (const ev of evs) {
        eventsScanned++;
        const d = new Date(ev.statusUpdated || 0);
        if (isNaN(d) || d < start) continue;
        const rk = byId[String(ev.changedByUserId)];
        if (!rk) continue;
        const st = statusNorm(ev.name);
        if (EXCLUDE_NORM.has(st)) continue;
        counts[rk] = (counts[rk] || 0) + 1;
        total += 1;
      }
    }
    if (fresh === 0) break;
  }
  const reps = Object.keys(counts).map((k) => ({ rep: display[k] || k, doors: counts[k], team: teamByRep[k] || 'other' })).sort((a, b) => b.doors - a.doors);
  return { updated: new Date().toISOString(), total, reps, teamByRep, allowedReps: Array.from(allowedReps), roster, eventsScanned, leadsScanned: seenLead.size, office };
}

module.exports = async (req, res) => {
  try {
    res.setHeader('Access-Control-Allow-Origin', '*');
    const url = new URL(req.url, 'http://localhost');
    const office = (url.searchParams.get('office') || 'herndon').toLowerCase();
    const live = url.searchParams.get('live');
    if (url.searchParams.get('debug') === 'teams') {
      const uu = arr((await srGet('/users')).json);
      const byTeam = {};
      uu.forEach((u) => { const team = pick(u,['team'])||'(none)'; const active = pick(u,['active']); const name = pick(u,['fullName'])||[pick(u,['firstName','first']),pick(u,['lastName','last'])].filter(Boolean).join(' ').trim()||pick(u,['name','email'])||'?'; if(!byTeam[team])byTeam[team]=[]; byTeam[team].push(name+(active===false?' [inactive]':'')); });
      res.setHeader('Cache-Control','no-store');
      res.status(200).json({ teams: Object.keys(byTeam).map((t)=>({team:t,count:byTeam[t].length,reps:byTeam[t]})) });
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    // LIVE BY DEFAULT (2026-08-24). This used to serve a snapshot baked into
    // this file, refreshed by a "daily task" that never existed - so the numbers
    // silently froze on 2026-08-17 and drifted 24% low. Herndon read 2,188
    // against a true 3,165, and five reps who were out knocking showed ZERO
    // doors. A rep losing credit for a month of work is a much worse outcome
    // than a page that takes three seconds.
    //
    // The snapshot survives only as a fallback for when Sales Rabbit is
    // unreachable, and every response now says which one you are looking at.
    // ?snapshot=1 forces the old instant path; ?live=1 is the default and is
    // kept working so existing links do not break.
    if (url.searchParams.get('snapshot') === '1' && live !== '1') {
      res.status(200).json(Object.assign({ source: 'snapshot' }, SNAPSHOTS[office] || SNAPSHOTS.herndon));
      return;
    }
    try {
      const data = await compute(office);
      data.source = 'live';
      // Cached at Vercel's edge (2026-11-10): served instantly for 5 min, then the stale copy is served while a
      // fresh one is fetched in the background. The Refresh buttons add ?fresh=<time> to force a live pull, and
      // .github/workflows/warm-cache.yml re-pulls every page's URLs during business hours.
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
      res.status(200).json(data);
    } catch (e) {
      // Never fail the panel outright - stale numbers beat a blank card, as
      // long as the card can tell you they are stale.
      const snap = SNAPSHOTS[office] || SNAPSHOTS.herndon;
      res.status(200).json(Object.assign({}, snap, {
        source: 'snapshot-fallback',
        staleReason: 'Sales Rabbit live pull failed: ' + String((e && e.message) || e),
      }));
    }
  } catch (err) {
    res.status(500).json({ error: String(err && err.message ? err.message : err) });
  }
};

// A live Sales Rabbit pull is ~3s; the 10s default leaves no headroom.
module.exports.config = { maxDuration: 30 };
