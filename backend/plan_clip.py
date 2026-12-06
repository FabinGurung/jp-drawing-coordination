"""Dependency-free rectangular beam / column plan clipping (millimetres).

Results are plan areas and disjoint polygon fragments, not approved net
concrete volumes: elevation, member ownership and design are external inputs.
"""
from dataclasses import dataclass
from math import fsum, hypot, isfinite

Point = tuple[float, float]
Polygon = tuple[Point, ...]
Rect = tuple[float, float, float, float]


@dataclass(frozen=True)
class PlanClip:
    gross_area_mm2: float
    blocked_area_mm2: float
    clear_area_mm2: float
    clear_fragments: tuple[Polygon, ...]
    blocked_fragments: tuple[Polygon, ...]

    def clear_prism_m3(self, depth_mm: float) -> float:
        d = _finite(depth_mm)
        if d <= 0:
            raise ValueError('depth must be positive')
        return self.clear_area_mm2 * d / 1e9


def _finite(value):
    if isinstance(value, bool):
        raise ValueError('boolean is not a dimension')
    x = float(value)
    if not isfinite(x):
        raise ValueError('dimension must be finite')
    return x


def _area(p):
    if len(p) < 3:
        return 0.0
    x0, y0 = p[0]
    return abs(fsum((p[i][0]-x0)*(p[i+1][1]-y0) -
                    (p[i+1][0]-x0)*(p[i][1]-y0)
                    for i in range(1, len(p)-1))) / 2


def _half_plane(poly, axis, edge, keep_greater):
    if not poly:
        return ()
    def inside(p):
        return p[axis] >= edge if keep_greater else p[axis] <= edge
    result = []
    p = poly[-1]
    for q in poly:
        pi, qi = inside(p), inside(q)
        if pi != qi:
            t = (edge-p[axis])/(q[axis]-p[axis])
            r = [p[0]+t*(q[0]-p[0]), p[1]+t*(q[1]-p[1])]
            r[axis] = edge
            result.append(tuple(r))
        if qi:
            result.append(q)
        p = q
    return tuple(result)


def _cell(poly, x0, y0, x1, y1):
    for axis, edge, greater in ((0,x0,True),(0,x1,False),(1,y0,True),(1,y1,False)):
        poly = _half_plane(poly, axis, edge, greater)
    return poly


def clip_plan(a: Point, b: Point, width_mm: float,
              columns: tuple[Rect, ...], *, max_cells: int = 100000) -> PlanClip:
    """Subtract the union of axis-aligned column rectangles from a beam strip.

    a,b are beam centreline ends; column rectangles use minx,miny,maxx,maxy.
    Beam has flat ends. Each result polygon is an interior-disjoint fragment;
    adjacent edges are not dissolved. An entirely blocked member is valid.
    Overlapping column rectangles are counted once. Coordinates are localised
    for calculation and returned in the input frame. A work limit fails closed.
    """
    ax, ay = map(_finite, a); bx, by = map(_finite, b)
    w = _finite(width_mm)
    dx, dy = bx-ax, by-ay
    length = hypot(dx,dy)
    if w <= 0 or not isfinite(length) or length <= 0:
        raise ValueError('beam width and length must be finite and positive')
    if not isinstance(max_cells,int) or isinstance(max_cells,bool) or max_cells < 1:
        raise ValueError('max_cells must be a positive integer')
    gross = length*w
    if not isfinite(gross) or gross <= 0:
        raise ValueError('beam area is outside numeric range')
    nx, ny = -dy/length*w/2, dx/length*w/2
    beam = ((nx,ny),(dx+nx,dy+ny),(dx-nx,dy-ny),(-nx,-ny))
    minx, maxx = min(p[0] for p in beam), max(p[0] for p in beam)
    miny, maxy = min(p[1] for p in beam), max(p[1] for p in beam)
    # Reject aspect/scale combinations for which float coordinates collapse.
    if abs(_area(beam)-gross) > max(1e-9, gross*1e-10):
        raise ValueError('beam geometry is outside supported numeric precision')
    rects = []
    for raw in columns:
        x0,y0,x1,y1 = map(_finite,raw)
        if x0 >= x1 or y0 >= y1:
            raise ValueError('column rectangle must have positive dimensions')
        x0,x1 = max(x0-ax,minx), min(x1-ax,maxx)
        y0,y1 = max(y0-ay,miny), min(y1-ay,maxy)
        if x0 < x1 and y0 < y1:
            rects.append((x0,y0,x1,y1))
    xs=sorted({minx,maxx}|{x for r in rects for x in (r[0],r[2])})
    ys=sorted({miny,maxy}|{y for r in rects for y in (r[1],r[3])})
    count=(len(xs)-1)*(len(ys)-1)
    if count > max_cells or count*max(1,len(rects)) > 5_000_000:
        raise ValueError('clipping work limit exceeded')
    clear=[]; blocked=[]; ca=[]; ba=[]
    for x0,x1 in zip(xs,xs[1:]):
        for y0,y1 in zip(ys,ys[1:]):
            p=_cell(beam,x0,y0,x1,y1)
            area=_area(p)
            if area <= 0:
                continue
            # Boundaries of every rectangle are grid lines: each cell is
            # either wholly inside at least one rectangle or wholly outside.
            hit=any(r[0]<=x0 and x1<=r[2] and r[1]<=y0 and y1<=r[3] for r in rects)
            world=tuple((x+ax,y+ay) for x,y in p)
            # Avoid emitting coordinates that silently collapse on translation.
            if abs(_area(world)-area) > max(1e-7,gross*1e-9):
                raise ValueError('output coordinates lose geometric precision')
            (blocked if hit else clear).append(world)
            (ba if hit else ca).append(area)
    ac,ab=fsum(ca),fsum(ba)
    if abs(ac+ab-gross) > max(1e-7,gross*1e-9):
        raise ValueError('area conservation failed')
    return PlanClip(gross,ab,ac,tuple(clear),tuple(blocked))
