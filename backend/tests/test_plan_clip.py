"""Public synthetic regressions: no private project values or identifiers."""
import unittest
from math import nan, inf, sqrt
from backend.plan_clip import clip_plan

class PlanClipTests(unittest.TestCase):
    def test_horizontal(self):
        p=clip_plan((0,0),(1000,0),100,((-100,-100,100,100),(900,-100,1100,100)))
        self.assertAlmostEqual(p.clear_area_mm2,80000)
        self.assertAlmostEqual(p.blocked_area_mm2,20000)
        self.assertAlmostEqual(p.clear_prism_m3(300),.024)
    def test_vertical(self):
        p=clip_plan((0,0),(0,1000),100,((-100,-100,100,100),(-100,900,100,1100)))
        self.assertAlmostEqual(p.clear_area_mm2,80000)
    def test_no_columns(self):
        p=clip_plan((0,0),(300,400),50,())
        self.assertAlmostEqual(p.clear_area_mm2,25000)
        self.assertEqual(p.blocked_area_mm2,0)
    def test_overlapping_columns_union(self):
        p=clip_plan((0,0),(1000,0),100,((200,-50,400,50),(300,-50,500,50)))
        self.assertAlmostEqual(p.blocked_area_mm2,30000)
    def test_interior_partial_width(self):
        p=clip_plan((0,0),(1000,0),100,((200,0,400,50),))
        self.assertAlmostEqual(p.blocked_area_mm2,10000)
    def test_entirely_blocked(self):
        p=clip_plan((0,0),(100,0),20,((-10,-20,110,20),))
        self.assertEqual(p.clear_fragments,())
        self.assertAlmostEqual(p.blocked_area_mm2,2000)
    def test_touching_only(self):
        p=clip_plan((0,0),(100,0),20,((0,10,100,20),))
        self.assertEqual(p.blocked_area_mm2,0)
    def test_diagonal(self):
        p=clip_plan((0,0),(100,100),10,((-5,-5,5,5),))
        # blocked half-strip crossing a 10x10 square: integrate the
        # triangular end losses in coordinates rotated through 45 degrees.
        self.assertAlmostEqual(p.blocked_area_mm2,50*sqrt(2)-25)
    def test_reverse_translate(self):
        a,b=(10,20),(350,111); cols=((0,0,60,60),(320,80,380,140))
        p=clip_plan(a,b,35,cols); q=clip_plan(b,a,35,cols)
        self.assertAlmostEqual(p.clear_area_mm2,q.clear_area_mm2)
        z=clip_plan((a[0]+10000,a[1]-5000),(b[0]+10000,b[1]-5000),35,tuple((x+10000,y-5000,u+10000,v-5000) for x,y,u,v in cols))
        self.assertAlmostEqual(p.clear_area_mm2,z.clear_area_mm2)
    def test_invalid_input(self):
        for a,b,w,c in [((0,0),(0,0),10,()),((0,0),(1,0),0,()),((0,0),(1,0),nan,()),((0,0),(inf,0),1,()),((0,0),(1,0),1,((1,0,0,1),)),((0,0),(1,0),True,())]:
            with self.subTest(a=a,b=b,w=w,c=c):
                with self.assertRaises(ValueError): clip_plan(a,b,w,c)
    def test_bad_depth(self):
        p=clip_plan((0,0),(100,0),10,())
        for d in (0,-1,inf,nan):
            with self.assertRaises(ValueError): p.clear_prism_m3(d)
    def test_work_limit(self):
        with self.assertRaises(ValueError): clip_plan((0,0),(100,0),10,((20,-2,30,2),),max_cells=1)

if __name__=='__main__': unittest.main()
