"""Fail-closed opening evidence and deterministic renderer scope.

This module validates observed source-feature spans, not engineering apertures.
The caller is responsible for authenticating the source and witness coordinates.
The RNG scope serializes cooperating render jobs in the same process; unrelated
threads using the process-global random module are NOT isolated. For those,
run each render in its own process instead.
"""
from collections import Counter
from contextlib import contextmanager
from math import hypot, isfinite
import random
from threading import RLock

_RENDER_LOCK = RLock()

@contextmanager
def deterministic_render(seed: int):
    """Repeat a cooperating serial render and restore the caller's RNG state."""
    if type(seed) is not int:
        raise ValueError('integer seed required')
    with _RENDER_LOCK:
        state = random.getstate()
        try:
            random.seed(seed)
            yield
        finally:
            random.setstate(state)


def _number(x):
    if isinstance(x, bool) or not isinstance(x, (int, float)) or not isfinite(x):
        raise ValueError('finite numeric dimension required')
    return float(x)


def _point(p):
    if not isinstance(p, (list, tuple)) or len(p) != 2:
        raise ValueError('two dimensional point required')
    return tuple(map(_number, p))


def review_openings(features, schedule, expected_ids, *, tolerance_mm=25.0):
    """Compare source-witness spans and nominal type schedule without merging.

    Each feature must carry a stable ID, a source symbol, two source coordinates
    in mm, two witness locators, and an explicit review-only authority. The
    expected IDs come from the authenticated source tag inventory. Missing,
    duplicate, unplanned, ungrounded or malformed features fail closed.
    A numeric match is diagnostic; it never approves a wall host or opening.
    """
    tol = _number(tolerance_mm)
    if tol < 0:
        raise ValueError('negative tolerance')
    ids = list(expected_ids)
    if not ids or any(not isinstance(x,str) or not x for x in ids) or len(ids)!=len(set(ids)):
        raise ValueError('invalid expected IDs')
    expected = set(ids)
    normalized = {}
    for symbol, values in schedule.items():
        if not isinstance(symbol, str) or not symbol or len(values)!=3:
            raise ValueError('invalid schedule type')
        width, height = map(_number, values[:2]); count=values[2]
        if width<=0 or height<=0 or type(count) is not int or count<0:
            raise ValueError('invalid schedule dimensions/count')
        normalized[symbol]=(width,height,count)
    rows=[]; seen=set()
    for f in features:
        key=f['id']; symbol=f['symbol']
        if not isinstance(key,str) or key in seen or key not in expected:
            raise ValueError('unexpected or duplicate feature ID')
        if not isinstance(symbol,str) or not symbol or f.get('authority')!='SOURCE_WITNESS_REVIEW_ONLY':
            raise ValueError('feature authority or symbol invalid')
        w=f['source_paths']
        if not isinstance(w,(tuple,list)) or len(w)!=2 or any(not isinstance(q,(tuple,list)) or len(q)!=2 or any(type(i) is not int or i<0 for i in q) for q in w):
            raise ValueError('two source witness locators required')
        a,b=_point(f['start_mm']),_point(f['end_mm'])
        span=hypot(b[0]-a[0],b[1]-a[1])
        if not isfinite(span) or span<=0:
            raise ValueError('zero or nonfinite feature span')
        nominal=normalized.get(symbol)
        delta=span-nominal[0] if nominal else None
        status=('UNSCHEDULED_HOLD' if nominal is None else
                'SPAN_DIAGNOSTIC_MATCH' if abs(delta)<=tol else
                'SPAN_SCHEDULE_DISCREPANCY_HOLD')
        rows.append({'id':key,'symbol':symbol,'span_mm':span,
                     'nominal_width_mm':nominal[0] if nominal else None,
                     'nominal_height_mm':nominal[1] if nominal else None,
                     'delta_mm':delta,'status':status,'approved':False})
        seen.add(key)
    if seen!=expected:
        raise ValueError('missing source feature')
    counts=Counter(r['symbol'] for r in rows)
    types=[]
    for s in sorted(set(normalized)|set(counts)):
        n=normalized.get(s)
        types.append({'symbol':s,'observed_count':counts[s],
                      'scheduled_count':n[2] if n else None,
                      'count_delta':counts[s]-n[2] if n else None})
    return {'features':sorted(rows,key=lambda r:r['id']), 'types':types,
            'counts':dict(sorted(Counter(r['status'] for r in rows).items())),
            'engineering_release':False,'publication_allowed':False}
