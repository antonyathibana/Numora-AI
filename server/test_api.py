"""Use Python's standard unittest runner after building the UI."""
import os
import sqlite3
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient

work = tempfile.TemporaryDirectory()
os.environ.update(NUMORA_DB=str(Path(work.name)/'test.sqlite3'),
                  NUMORA_AI_URL='', NUMORA_AI_MODEL='', NUMORA_AI_KEY='')
from server import app

class ServerChecks(unittest.TestCase):
    def setUp(self):
        self.api=TestClient(app.APP)
        self.request={'lang':'en','numbers':{'life':8},'system':'Pythagorean','question':'My Life Path'}
        with sqlite3.connect(app.DB) as db:
            db.execute('DELETE FROM quotas')
        app.stock_explanation.cache_clear()
    def test_pages_and_static_files(self):
        for url in ('/','/business-names/','/daily-numerology/','/assets/'+next((app.ROOT/'dist/assets').glob('*.css')).name,'/name-correction/','/sitemap.xml','/privacy/'):
            self.assertEqual(self.api.get(url).status_code,200)
        for path in ('/server/.env','/.env','/server/app.py','/numora.sqlite3'):
            self.assertEqual(self.api.get(path).status_code,404)
    def test_offline(self):
        self.assertIn('false',self.api.get('/runtime.js').text)
        self.assertEqual(self.api.get('/api/health').json()['model_configured'],False)
        self.assertEqual(self.api.post('/api/ask',json=self.request).status_code,503)
    def test_invalid_private_fields(self):
        for extra in ({'name':'Nila'},{'date':'2000-01-01'},{'lang':'xx'},{'numbers':{'life':89}},{'question':'x'*401}):
            self.assertEqual(self.api.post('/api/ask',json=self.request|extra).status_code,422)
        self.assertEqual(self.api.post('/api/ask',json=self.request,headers={'Sec-Fetch-Site':'cross-site'}).status_code,403)
        self.assertEqual(self.api.post('/api/ask',json={'question':'z'*14000}).status_code,413)
    def test_cache_limit_and_no_prompt_storage(self):
        with patch.multiple(app,URL='http://localhost:8888',MODEL='stub',CAP=4,LIMIT=3),patch.object(app,'complete',return_value='sample') as model:
            self.assertIn('true',self.api.get('/runtime.js').text)
            for i in range(2):
                self.assertEqual(self.api.post('/api/ask',json=self.request).json(),{'answer':'sample'})
            self.assertEqual(model.call_count,1)
            req=self.request|{'question':'Please reflect on this theme.'}
            self.assertEqual(self.api.post('/api/ask',json=req).status_code,200)
            self.assertEqual(model.call_count,2)
            self.assertEqual(self.api.post('/api/ask',json=req).status_code,429)
            self.assertNotIn(b'Please reflect',Path(app.DB).read_bytes())
    def test_provider_response(self):
        stub=httpx_response()
        with patch.multiple(app,URL='http://localhost:8888',MODEL='stub'),patch('httpx.Client.post',return_value=stub):
            self.assertEqual(app.complete('{}'),'reflection')

def httpx_response():
    import httpx
    return httpx.Response(200,json={'choices':[{'message':{'content':'reflection'}}]},request=httpx.Request('POST','http://localhost'))
if __name__=='__main__':
    unittest.main()

