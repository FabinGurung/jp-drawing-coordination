import copy
import random
import unittest
from concurrent.futures import ThreadPoolExecutor
from backend.source_review import deterministic_render, review_openings


def feature(id, symbol, a, b):
    return {'id':id,'symbol':symbol,'start_mm':a,'end_mm':b,
            'source_paths':[[0,1],[2,3]],'authority':'SOURCE_WITNESS_REVIEW_ONLY'}


class SourceReviewTests(unittest.TestCase):
    def setUp(self):
        self.features=[feature('A','W',[0,0],[600,800]),feature('B','D',[0,0],[0,800]),feature('C','SD',[1,1],[201,1])]
        self.schedule={'W':[1000,1500,2],'D':[900,2000,1]}
        self.ids=['A','B','C']
    def run_review(self,features=None,schedule=None,ids=None,**kwargs):
        return review_openings(self.features if features is None else features,self.schedule if schedule is None else schedule,self.ids if ids is None else ids,**kwargs)
    def test_observed_and_nominal_kept_separate(self):
        r=self.run_review();self.assertEqual(r['counts'],{'SPAN_DIAGNOSTIC_MATCH':1,'SPAN_SCHEDULE_DISCREPANCY_HOLD':1,'UNSCHEDULED_HOLD':1})
        self.assertEqual(r['features'][1]['span_mm'],800);self.assertEqual(r['features'][1]['nominal_width_mm'],900)
        self.assertFalse(r['engineering_release']);self.assertFalse(r['publication_allowed']);self.assertTrue(all(not x['approved'] for x in r['features']))
        self.assertEqual(next(t for t in r['types'] if t['symbol']=='W')['count_delta'],-1)
    def test_order_independence(self): self.assertEqual(self.run_review(),self.run_review(list(reversed(self.features))))
    def test_reversal_translation(self):
        f=copy.deepcopy(self.features);f[0]['start_mm']=[1600,1800];f[0]['end_mm']=[1000,1000]
        self.assertEqual(self.run_review(),self.run_review(f))
    def test_missing(self):
        with self.assertRaises(ValueError):self.run_review(self.features[:2])
    def test_duplicate(self):
        with self.assertRaises(ValueError):self.run_review(self.features+[self.features[0]])
    def test_unexpected_id(self):
        with self.assertRaises(ValueError):self.run_review(ids=['A','B','X'])
    def test_unwitnessed(self):
        f=copy.deepcopy(self.features);f[0]['source_paths']=[]
        with self.assertRaises(ValueError):self.run_review(f)
    def test_authority(self):
        f=copy.deepcopy(self.features);f[0]['authority']='APPROVED'
        with self.assertRaises(ValueError):self.run_review(f)
    def test_bad_dimensions(self):
        for a in ([float('nan'),0],[True,0],[600,800]):
            f=copy.deepcopy(self.features);f[0]['start_mm']=a
            with self.assertRaises(ValueError):self.run_review(f)
    def test_bad_schedule(self):
        for x in ([0,1500,1],[1000,1500,True],[1000,1500,-1]):
            with self.assertRaises(ValueError):self.run_review(schedule={'W':x})
    def test_tolerance_boundary(self):
        f=[feature('A','W',[0,0],[1025,0])]
        self.assertEqual(self.run_review(f,ids=['A'])['features'][0]['status'],'SPAN_DIAGNOSTIC_MATCH')
        with self.assertRaises(ValueError):self.run_review(tolerance_mm=-1)
    def test_random_restore_and_repeat(self):
        state=random.getstate()
        def render():
            with deterministic_render(28005):return [random.random() for _ in range(10)]
        self.assertEqual(render(),render());self.assertEqual(state,random.getstate())
    def test_random_restore_exception(self):
        state=random.getstate()
        with self.assertRaises(RuntimeError):
            with deterministic_render(1):random.random();raise RuntimeError('test')
        self.assertEqual(state,random.getstate())
    def test_cooperating_threads(self):
        state=random.getstate()
        def render(i):
            with deterministic_render(42):return [random.random() for _ in range(30)]
        with ThreadPoolExecutor(8) as pool: rows=list(pool.map(render,range(100)))
        self.assertTrue(all(r==rows[0] for r in rows));self.assertEqual(state,random.getstate())
    def test_invalid_seed(self):
        with self.assertRaises(ValueError):
            with deterministic_render(True):pass

if __name__=='__main__':unittest.main()
