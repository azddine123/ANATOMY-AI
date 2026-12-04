import os,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from fastapi.testclient import TestClient
from backend.app import app,hits
c=TestClient(app)
def setup_function():os.environ['ANATOMY_GATEWAY_TOKEN']='test-token';hits.clear()
def test_auth_and_secret_absence():
 assert c.post('/v1/resolve',json={'query':'kidney'}).status_code==401
 assert 'test-token' not in c.get('/health').text
 del os.environ['ANATOMY_GATEWAY_TOKEN']
 assert c.post('/v1/resolve',json={'query':'kidney'}).status_code==503
def test_multilingual_resolution():
 r=c.post('/v1/resolve',headers={'Authorization':'Bearer test-token'},json={'query':'rein gauche','language':'fr'})
 assert r.status_code==200 and r.json()['results'][0]['id']=='FMA7205'
def test_command_injection_rejected():
 for a in [{'type':'execute','ids':['FMA7205']},{'type':'hide','ids':['fake']},{'type':'opacity','ids':['FMA7205']}]:
  r=c.post('/v1/scene/validate',headers={'Authorization':'Bearer test-token'},json={'actions':[a]});assert r.status_code==422
def test_generation_not_misrepresented():
 assert c.post('/v1/tutor',headers={'Authorization':'Bearer test-token'},json={'query':'diagnose me'}).status_code==503
def test_rate_limit():
 for i in range(30):assert c.post('/v1/scene/validate',headers={'Authorization':'Bearer test-token'},json={'actions':[{'type':'isolate','ids':['FMA7205']}]}).status_code==200
 assert c.post('/v1/resolve',headers={'Authorization':'Bearer test-token'},json={'query':'kidney'}).status_code==429
