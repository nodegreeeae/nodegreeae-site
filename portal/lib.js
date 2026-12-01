/* Shared logic for the client page (/q/) and Sam's dashboard (/hq/). Plain script, no build step. */
(function (g) {
  'use strict';
  var PQ = {};
  PQ.esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  PQ.marked = function (s) { return PQ.esc(s).replace(/\[[^\]]+\]/g, function (m) { return '<mark>' + m + '</mark>'; }); };
  PQ.hasBlank = function (s) { return /\[[^\]]+\]/.test(s || ''); };
  PQ.first = function (n) { return String(n).split(' ')[0]; };
  PQ.pad = function (n) { return (n < 10 ? '0' : '') + n; };
  PQ.localDate = function (d) { d = d || new Date(); return d.getFullYear() + '-' + PQ.pad(d.getMonth() + 1) + '-' + PQ.pad(d.getDate()); };

  PQ.st = function (state, id) { return (state.items && state.items[id]) || {}; };
  PQ.dayOf = function (co, it) { return it.off == null ? null : (co.start || 0) + it.off; };
  PQ.each = function (queue, fn) { queue.companies.forEach(function (co) { co.items.forEach(function (it) { fn(co, it); }); }); };
  PQ.find = function (queue, id) { var r = null; PQ.each(queue, function (co, it) { if (it.id === id) r = { co: co, it: it }; }); return r; };
  PQ.search = function (words) { return 'https://www.linkedin.com/search/results/people/?keywords=' + encodeURIComponent(words); };
  /* Who's hiring at this company. A name the client got from a rep (state.mgr) beats the one Sam listed.
     Sam only lists a manager after checking their LinkedIn shows a current sales development manager title. */
  PQ.manager = function (co, state) {
    var set = state && state.mgr && state.mgr[co.n], listed = co.mgrs || [];
    if (set && set.name) {
      var hit = listed.filter(function (m) { return m.name.toLowerCase() === set.name.toLowerCase(); })[0];
      return { name: set.name, first: PQ.first(set.name), role: hit ? hit.role : 'Hiring manager (a rep told you)', url: set.url || (hit && hit.url) || '', fromRep: true, listed: !!hit };
    }
    if (listed.length) return { name: listed[0].name, first: listed[0].first || PQ.first(listed[0].name), role: listed[0].role, url: listed[0].url, fromRep: false, listed: true };
    return null;
  };
  PQ.question = function (co, state, withRole) {
    var m = PQ.manager(co, state), listed = co.mgrs || [], it = withRole ? 'for the ' + (co.seat || 'SDR') + ' role' : 'for it';
    if (m && m.fromRep) return 'is ' + m.first + ' the one hiring ' + it + ', or is it someone else?';
    if (listed.length > 1) return 'is ' + (listed[0].first || PQ.first(listed[0].name)) + ' or ' + (listed[1].first || PQ.first(listed[1].name)) + ' the one hiring ' + it + '?';
    if (m) return 'is ' + m.first + ' the one hiring ' + it + ', or is it someone else?';
    return 'who\'s the one hiring ' + it + ' on your team?';
  };
  /* Builds what the client actually sees: Sam's queue + reps they added + the manager filled into every message.
     Steps that need a manager (email, call, bump) stay out until one is known. Everything else works off this. */
  /* v3 pacing: at most PQ.PACE new companies start on any one day, and a company's first day is its first PQ.FIRST_REPS reps only.
     Its other day-one connects (more reps, managers, the recruiter) move later. state.v3 is the day the client first opened v3:
     companies that started before it keep their old schedule, so nothing they already saw moves. Same input, same plan, every load.
     Item ids never change. */
  PQ.PACE = 3; PQ.FIRST_REPS = 3;
  PQ.pace = function (queue, state) {
    state = state || {};
    var from = state.v3 != null ? state.v3 : ((state.day && state.day.i) || 0), count = {}, plan = {}, last = 0;
    var order = queue.companies.map(function (co, i) { return { co: co, i: i }; })
      .sort(function (a, b) { return ((a.co.start || 0) - (b.co.start || 0)) || (a.i - b.i); });
    order.forEach(function (o) { var s = o.co.start || 0; if (s < from) { count[s] = (count[s] || 0) + 1; o.fixed = true; } });
    order.forEach(function (o) {
      if (o.fixed) return;
      var s = Math.max(o.co.start || 0, last, from);
      while ((count[s] || 0) >= PQ.PACE) s++;
      count[s] = (count[s] || 0) + 1; last = s; plan[o.co.n] = s;
    });
    var out = {}, k; for (k in queue) out[k] = queue[k];
    out.companies = queue.companies.map(function (co) {
      if (plan[co.n] == null) return co;
      var c = {}, j, reps = 0; for (j in co) c[j] = co[j];
      c.start = plan[co.n];
      c.items = co.items.map(function (it) {
        if (it.off !== 0 || (it.wave || 1) > 1) return it;
        var later = null;
        if (it.kind === 'rep' && !it.find) { reps++; if (reps > PQ.FIRST_REPS) later = 3; }
        else if (it.kind === 'mgr') later = 1;
        else if (it.kind === 'rec') later = 3;
        if (later == null) return it;
        var m = {}, f; for (f in it) m[f] = it[f]; m.off = later; m.wave = 2; return m;
      });
      return c;
    });
    return out;
  };
  PQ.merge = function (queue, state) {
    queue = PQ.pace(queue, state);
    var ex = (state && state.extra) || {}, out = {}, k;
    for (k in queue) out[k] = queue[k];
    out.companies = queue.companies.map(function (co) {
      var m = PQ.manager(co, state), q = PQ.question(co, state, false), qr = PQ.question(co, state, true);
      // {rep}: the rep who talked to the client (call done or referred). Call, email and manager message are written around them.
      var talk = null, ref = null;
      co.items.concat((ex[co.n] || []).map(function (r) { return { id: r.id, kind: 'rep', name: r.name }; })).forEach(function (it) {
        if (it.kind !== 'rep' || it.find) return; var s = PQ.st(state, it.id);
        if ((s.talked || s.referred) && !talk) talk = PQ.first(it.name); if (s.referred && !ref) ref = PQ.first(it.name);
      });
      var fill = function (s) {
        if (s == null) return s;
        return String(s).replace(/\{qr\}/g, qr).replace(/\{q\}/g, q).replace(/\{mgr\}/g, m ? m.first : '[Name]').replace(/\{mgrfull\}/g, m ? m.name + ', ' + m.role : '').replace(/\{rep\}/g, talk || ref || '[Rep]');
      };
      var fillItem = function (it) {
        var c = {}, f; for (f in it) c[f] = it[f];
        if (c.scriptB && !talk) c.script = c.scriptB; if (c.bodyB && !talk) c.body = c.bodyB;
        if (c.textB && !ref) { c.text = c.textB; c.textShort = c.textShortB; }
        ['name', 'role', 'm1', 'm2', 'callq', 'm3', 'ref', 'subject', 'body', 'script', 'text', 'textShort', 'dm', 'fu'].forEach(function (f) { if (c[f] != null) c[f] = fill(c[f]); });
        return c;
      };
      var items = co.items.filter(function (it) { return !it.nm || m; }).map(fillItem);
      // A manager a rep named who isn't one Sam listed gets their own connect step.
      if (m && m.fromRep && !m.listed) {
        var at = -1; items.forEach(function (it, i) { if (it.kind === 'rep' || it.kind === 'mgr') at = i; });
        items.splice(at + 1, 0, { id: 'k' + co.n, kind: 'mgr', off: 0, name: m.name, role: 'Hiring manager. A rep told you.', url: m.url || PQ.search(m.name + ' ' + (co.short || co.name)), dm: co.dm ? fill(co.dm) : null, fu: co.fum ? fill(co.fum) : null });
      }
      var list = ex[co.n] || [];
      if (list.length && co.tpl) {
        var rat = -1; items.forEach(function (it, i) { if (it.kind === 'rep') rat = i; });
        var add = list.map(function (r) {
          var f1 = PQ.first(r.name), sub = function (s) { return fill(String(s || '').replace(/\{first\}/g, f1)); };
          return { id: r.id, kind: 'rep', extra: true, off: Math.max(0, (r.d || 0) - (co.start || 0)), name: r.name, role: 'You added this rep.',
            url: r.url || PQ.search(r.name + ' ' + (co.short || co.name)), m1: sub(co.tpl.m1), m2: sub(co.tpl.m2), callq: sub(co.tpl.callq), m3: sub(co.tpl.m3), ref: sub(co.tpl.ref), fu: sub(co.tpl.fu) };
        });
        Array.prototype.splice.apply(items, [rat + 1, 0].concat(add));
      }
      var c2 = {}, j; for (j in co) c2[j] = co[j]; c2.items = items; c2.mgr = m; c2.repTalk = talk; c2.repRef = ref;
      c2.unlocked = !!talk || !!(m && m.fromRep); // a rep has told them who's hiring: manager message + call open up
      return c2;
    });
    return out;
  };
  /* Where a person stands, in plain words, and the one tap that moves them forward from a search or the People tab.
     next = [tap field, button label]; open = their next step is a message to send (opens it in focus mode). */
  PQ.status = function (co, it, s) {
    var stg = PQ.repStage(s);
    if (it.kind === 'rec') return !s.done ? { label: 'Not started', tone: 'dim', next: ['done', 'Request sent'] } : s.m1 ? { label: 'Messaged', tone: 'info' } : { label: 'Request sent', tone: 'dim' };
    if (it.kind === 'mgr') {
      if (!s.done) return { label: 'Not started', tone: 'dim', next: ['done', 'Request sent'] };
      if (!s.accepted) return { label: 'Request sent', tone: 'dim', next: ['accepted', 'They accepted'] };
      if (!s.m1) return co.unlocked && it.dm ? { label: 'Accepted', tone: 'info', open: 'Send message' } : { label: 'Connected', tone: 'info' };
      if (!s.replied) return { label: 'Messaged', tone: 'info', next: ['replied', 'They replied'] };
      return { label: 'Replied', tone: 'ok' };
    }
    return [
      { label: 'Not started', tone: 'dim', next: ['done', 'Request sent'] },
      { label: 'Request sent', tone: 'dim', next: ['accepted', 'They accepted'] },
      { label: 'Accepted', tone: 'info', open: 'Send message 1' },
      { label: 'Messaged', tone: 'info', next: ['replied', 'They replied'] },
      { label: 'Replied', tone: 'ok', next: ['call', 'Call booked'] },
      { label: 'Replied', tone: 'ok', next: ['call', 'Call booked'] },
      { label: 'Call booked', tone: 'ok', next: ['talked', 'Call done'] },
      { label: 'Call done', tone: 'ok', open: 'Send thank-you' },
      { label: 'Thank-you sent', tone: 'info', next: ['referred', 'They referred me'] },
      { label: 'Referred', tone: 'ok' }
    ][stg];
  };
  /* Everyone on the list you message: reps (incl. ones the client added), managers, recruiters. */
  PQ.people = function (queue, state) {
    var out = [];
    queue.companies.forEach(function (co) {
      co.items.forEach(function (it) {
        if (it.kind !== 'rep' && it.kind !== 'mgr' && it.kind !== 'rec') return;
        if (it.find) return;
        out.push({ co: co, it: it, st: PQ.status(co, it, PQ.st(state, it.id)) });
      });
    });
    return out;
  };
  /* Interviews. Rounds in their usual order; the mock call and the final can swap, and not every company has a peer round. */
  PQ.IV = [['rec', 'Recruiter screen'], ['mgr', 'Hiring manager'], ['mock', 'Mock call'], ['peer', 'Peer or panel'], ['vp', 'Final round'], ['offer', 'Offer']];
  PQ.ivLabel = function (k) { for (var i = 0; i < PQ.IV.length; i++) if (PQ.IV[i][0] === k) return PQ.IV[i][1]; return k; };
  PQ.iv = function (state, co) { var v = (state && state.iv && state.iv[co.n]) || {}; return { pass: v.pass || {}, when: v.when || {}, who: v.who || {}, out: v.out || null }; };
  /* The round they're on: one with a date that isn't passed yet (soonest first), else the first one after the last round they passed.
     The peer round is skipped unless they gave it a date or a name. */
  PQ.ivRound = function (state, co) {
    var v = PQ.iv(state, co), keys = PQ.IV.map(function (s) { return s[0]; }), last = -1;
    var dated = keys.filter(function (k) { return v.when[k] && !v.pass[k]; }).sort(function (a, b) { return v.when[a] < v.when[b] ? -1 : 1; });
    if (dated.length) return dated[0];
    keys.forEach(function (k, i) { if (v.pass[k]) last = i; });
    var open = keys.filter(function (k, i) { return i > last && (k !== 'peer' || v.who.peer); });
    return open[0] || 'offer';
  };
  PQ.lastDay = function (queue) { var m = 0; PQ.each(queue, function (co, it) { var d = PQ.dayOf(co, it); if (d != null && d > m) m = d; }); return m; };
  PQ.interview = function (state, co) { return !!PQ.st(state, 'co' + co.n).interview; };

  /* Rep flow: 0 not started, 1 waiting to accept, 2 send #1, 3 waiting on reply, 4 send #2 (10-min ask),
     5 waiting on a time, 6 call booked, 7 send thank-you, 8 waiting on the referral, 9 referred. */
  PQ.repStage = function (s) {
    if (!s.done) return 0; if (!s.accepted) return 1; if (!s.m1) return 2; if (!s.replied) return 3;
    // v5: no separate "ask for a time" message, they set the call up themselves.
    if (!s.call) return 5; if (!s.talked) return 6; if (!s.m3) return 7; if (!s.referred) return 8; return 9;
  };
  PQ.repActs = { 2: 1, 5: 1, 6: 1, 7: 1 }; // stages where the client has something to do right now (v5: 5 = they replied, set up the call)

  PQ.bumpHidden = function (state, co) {
    if (PQ.interview(state, co)) return true;
    return co.items.some(function (x) { return x.kind === 'call' && PQ.st(state, x.id).booked; });
  };

  /* Follow-ups: one nudge, FU_DAYS after a message with no reply. Days are the client's worked days or calendar days,
     whichever is larger, so it works for people who open it daily and for people who skip a few days. */
  PQ.FU_DAYS = 2; PQ.FU_KEEP = 4;
  PQ.fuBase = function (it, s) {
    if (!it.fu || s.replied) return null;
    if (it.kind === 'rep' || it.kind === 'mgr') return s.m1 ? 'm1' : null;
    if (it.kind === 'rec') return s.done ? 'done' : null;
    return null;
  };
  PQ.since = function (state, s, f, now) {
    var d = (s.d && s.d[f] != null) ? ((state.day && state.day.i) || 0) - s.d[f] : 0;
    var c = (s.t && s.t[f]) ? Math.floor(((now || Date.now()) - s.t[f]) / 86400000) : 0;
    return Math.max(d, c);
  };
  PQ.fuDue = function (state, co, it, now) {
    var s = PQ.st(state, it.id), f = PQ.fuBase(it, s);
    if (!f || s.fu) return false;
    if (it.kind !== 'rep' && PQ.bumpHidden(state, co)) return false; // already talking to the manager
    // The main manager's follow-up is the Day 6 bump, so they don't get a second nudge here.
    if (it.kind === 'mgr' && co.mgr && co.mgr.name === it.name && co.items.some(function (x) { return x.kind === 'bump'; })) return false;
    return PQ.since(state, s, f, now) >= PQ.FU_DAYS;
  };
  /* After the follow-up, a silent rep stays under Waiting for a few more days, then drops off Today (still in Full list). */
  PQ.fuStale = function (state, it, now) { var s = PQ.st(state, it.id); return !!s.fu && !s.replied && PQ.since(state, s, 'fu', now) > PQ.FU_KEEP; };

  /* Everything the Today view shows, for the client's current day. */
  PQ.today = function (queue, state) {
    var d = (state.day && state.day.i) || 0, ts = (state.day && state.day.ts) || 0;
    var out = { d: d, preps: [], calls: [], bumps: [], applies: [], newCos: [], added: [], leftovers: [], act: [], wait: [], fu: [] };
    queue.companies.forEach(function (co) {
      var fresh = [], isNew = (co.start || 0) === d;
      co.items.forEach(function (it) {
        var s = PQ.st(state, it.id), day = PQ.dayOf(co, it), e = { co: co, it: it };
        // Call + email come early once a rep has named the manager; otherwise on day 6 as the fallback.
        if ((it.kind === 'call' || it.kind === 'email') && day > d && co.unlocked) {
          if (s.done && !(s.t && s.t.done >= ts)) return;
          out.calls.push(e); return;
        }
        if (it.kind === 'prep') { if (PQ.interview(state, co) && (!s.done || (s.t && s.t.done >= ts))) out.preps.push(e); return; }
        // A manager whose connect is scheduled for later comes forward the moment a rep says who's hiring.
        if (it.kind === 'mgr' && day > d && co.unlocked) {
          if (!s.done || (s.t && s.t.done >= ts)) { out.added.push(e); return; }
          day = d - 1; // already connected: handled below like any manager from an earlier day
        }
        if (it.kind === 'bump' && PQ.bumpHidden(state, co) && !s.done) return;
        if (day === d) {
          if (it.kind === 'call' || (it.kind === 'email' && !isNew)) out.calls.push(e); else if (it.kind === 'bump') out.bumps.push(e);
          else if (it.kind === 'apply' && !isNew) out.applies.push(e); // apply through the referral, or directly after a week
          else if ((it.extra || it.wave > 1) && !isNew) out.added.push(e); // next wave of reps, or one the client added, at a company already started
          else fresh.push(it);
        } else if (day < d) {
          var doneToday = s.done && s.t && s.t.done >= ts;
          if (!s.done || doneToday) out.leftovers.push(e);
          else if (PQ.fuDue(state, co, it) || (s.fu && s.t && s.t.fu >= ts)) out.fu.push(e); // due, or sent today (so the day's count holds)
          else if (it.kind === 'rep') { var stg = PQ.repStage(s); if (stg >= 1 && stg <= 8 && !(stg === 3 && PQ.fuStale(state, it))) (PQ.repActs[stg] ? out.act : out.wait).push(e); }
          else if (it.kind === 'mgr' && it.dm) { var ms = PQ.repStage(s); if (ms === 1 || (ms === 2 && !co.unlocked) || (ms === 3 && !PQ.fuStale(state, it))) out.wait.push(e); else if (ms === 2) out.act.push(e); } // manager: waiting to accept, one message, waiting on a reply
        }
      });
      if (fresh.length) out.newCos.push({ co: co, items: fresh });
    });
    var T = out.preps.concat(out.calls, out.bumps, out.applies, out.leftovers, out.added);
    out.newCos.forEach(function (n) { n.items.forEach(function (it) { T.push({ co: n.co, it: it }); }); });
    out.total = T.length + out.fu.length;
    out.done = T.filter(function (e) { return PQ.st(state, e.it.id).done; }).length + out.fu.filter(function (e) { return PQ.st(state, e.it.id).fu; }).length;
    out.allDone = out.total > 0 && out.done === out.total;
    out.past = d > PQ.lastDay(queue);
    return out;
  };

  /* What tomorrow holds, for the teaser. */
  PQ.tomorrow = function (queue, state) {
    var d = ((state.day && state.day.i) || 0) + 1, calls = 0, bumps = 0, applies = 0, more = 0, names = [];
    queue.companies.forEach(function (co) {
      var isNew = false;
      co.items.forEach(function (it) {
        var day = PQ.dayOf(co, it); if (day !== d) return;
        if (it.kind === 'call') calls++; else if (it.kind === 'bump') { if (!PQ.bumpHidden(state, co)) bumps++; } else if (it.kind === 'apply') applies++;
        else if (it.wave > 1 && (co.start || 0) !== d) { if (!PQ.st(state, it.id).done) more++; } // later connects at a company already started
        else if (it.kind !== 'email' || (co.start || 0) === d) isNew = true;
      });
      if (isNew) names.push(co.name);
    });
    return { d: d, calls: calls, bumps: bumps, applies: applies, more: more, names: names, empty: !calls && !bumps && !applies && !more && !names.length };
  };
  PQ.plural = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); };
  PQ.daySummary = function (t) {
    var parts = [];
    var nc = t.calls.filter(function (e) { return e.it.kind === 'call'; }).length;
    if (nc) parts.push(PQ.plural(nc, 'call'));
    if (t.newCos.length) parts.push(t.newCos.length + (t.newCos.length === 1 ? ' new company' : ' new companies'));
    if (t.bumps.length) parts.push(PQ.plural(t.bumps.length, 'bump'));
    if (t.applies && t.applies.length) parts.push(t.applies.length + ' to apply to');
    if (t.added.length) parts.push(t.added.some(function (e) { return e.it.kind !== 'rep'; }) ? t.added.length + ' more to connect with' : t.added.length + ' more ' + (t.added.length === 1 ? 'rep' : 'reps'));
    if (t.leftovers.length) parts.push(t.leftovers.length + ' left over');
    if (t.fu && t.fu.length) parts.push(PQ.plural(t.fu.length, 'follow-up'));
    if (t.preps.length) parts.push('interview prep');
    return parts.join(' · ');
  };

  /* Funnel numbers across the whole list. */
  PQ.totals = function (queue, state) {
    var t = { steps: 0, sent: 0, accepted: 0, replies: 0, repCalls: 0, referrals: 0, meetings: 0, interviews: 0, started: 0, companies: queue.companies.length };
    queue.companies.forEach(function (co) {
      var any = false;
      co.items.forEach(function (it) {
        var s = PQ.st(state, it.id);
        if (it.kind !== 'prep') t.steps++;
        if (s.done) { any = true; if (it.kind !== 'prep') t.sent++; }
        if (s.accepted) t.accepted++; if (s.replied) t.replies++; if (s.call) t.repCalls++; if (s.referred) t.referrals++; if (s.booked) t.meetings++;
      });
      if (PQ.interview(state, co)) { t.interviews++; any = true; }
      if (any) t.started++;
    });
    return t;
  };

  /* Taps per calendar day (viewer's local time) for the last n days, oldest first. */
  PQ.activity = function (state, n, now) {
    var days = [], map = {}, i, base = new Date(now || Date.now());
    for (i = n - 1; i >= 0; i--) { var d = new Date(base.getFullYear(), base.getMonth(), base.getDate() - i); var k = PQ.localDate(d); map[k] = days.length; days.push({ date: k, label: 'SMTWTFS'.charAt(d.getDay()), n: 0 }); }
    (state.log || []).forEach(function (e) { if (e.a === 'undo') return; var k = PQ.localDate(new Date(e.t)); if (map[k] != null) days[map[k]].n++; });
    return days;
  };
  PQ.rel = function (ts, now) {
    if (!ts) return 'never'; var s = Math.max(0, ((now || Date.now()) - ts) / 1000);
    if (s < 90) return 'just now'; if (s < 3600) return Math.round(s / 60) + ' min ago'; if (s < 86400) return Math.round(s / 3600) + ' hr ago';
    var d = Math.round(s / 86400); return d + (d === 1 ? ' day ago' : ' days ago');
  };
  PQ.ACTS = { done: 'done', accepted: 'they accepted', m1: 'sent message 1', replied: 'they replied', m2: 'locked in a time', call: 'rep call booked', talked: 'rep call done',
    m3: 'sent thank-you', referred: 'got the referral', booked: 'manager meeting booked', interview: 'INTERVIEW BOOKED', fu: 'sent a voice memo', undo: 'undid' };
  PQ.describe = function (queue, e) {
    if (e.a === 'suggest') return 'Sent companies for you to check';
    if (e.a === 'stuck') return 'Sent you a note';
    if (e.a === 'iv') { var mi = /^co(\d+)$/.exec(e.id), ci = mi && queue.companies.filter(function (c) { return String(c.n) === mi[1]; })[0];
      return (ci ? ci.name : 'A company') + ' · interview: ' + String(e.v || '').replace(/\b(rec|mgr|mock|peer|vp|offer)\b/g, function (k) { return PQ.ivLabel(k).toLowerCase(); }); }
    if (e.a === 'delrep') return 'Removed a rep they had added';
    if (e.a === 'setmgr' || e.a === 'clearmgr') { var mc = /^co(\d+)$/.exec(e.id), cc = mc && queue.companies.filter(function (c) { return String(c.n) === mc[1]; })[0];
      return (cc ? cc.name : 'A company') + ' · ' + (e.a === 'setmgr' ? 'hiring manager is ' + (e.v || '?') + ' (from a rep)' : 'cleared the hiring manager'); }
    var f = PQ.find(queue, e.id), who;
    if (e.a === 'addrep') return 'Added a rep: ' + (f ? f.it.name + ' (' + f.co.name + ')' : 'since removed');
    if (f) who = f.it.name + (f.it.name.indexOf(f.co.name) < 0 && f.it.name.indexOf('(') < 0 ? ' (' + f.co.name + ')' : '');
    else { var m = /^co(\d+)$/.exec(e.id); var co = m && queue.companies.filter(function (c) { return String(c.n) === m[1]; })[0]; who = co ? co.name : e.id; }
    return who + ' · ' + (PQ.ACTS[e.a] || e.a);
  };

  /* One call to the backend. Resolves {status, body}; never throws on HTTP errors. */
  PQ.api = function (body, headers) {
    var h = { 'content-type': 'application/json' }, k; for (k in headers) h[k] = headers[k];
    return fetch('/api/portal', { method: 'POST', headers: h, body: JSON.stringify(body), cache: 'no-store' })
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }, function () { return { status: r.status, body: {} }; }); });
  };
  PQ.copy = function (text, btn) {
    function ok() { if (!btn) return; var o = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = o; }, 1400); }
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); ok(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
  };
  g.PQ = PQ;
})(typeof window !== 'undefined' ? window : globalThis);
