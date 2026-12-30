"""Tests isolés avec données fictives. Lancer python3 test_qcm.py."""
import qcm,io,json,re,tempfile,urllib.parse,sqlite3,csv,secrets
from pathlib import Path
from contextlib import closing
from concurrent.futures import ThreadPoolExecutor

def simulate(path='/',p=None,token='',origin=None,method=None):
    query=path.partition('?')[2]
    path=path.partition('?')[0]
    api=path in ('/api','/api-suivi/api')
    raw=b'' if p is None else (json.dumps(p) if api else urllib.parse.urlencode(p)).encode()
    e={'REQUEST_METHOD':method or ('POST' if p is not None else 'GET'),'PATH_INFO':path,
       'HTTP_ORIGIN':origin or (qcm.ORIGIN if api else 'https://suivi.example.org'),
       'HTTP_HOST':'suivi.example.org','wsgi.url_scheme':'https','wsgi.input':io.BytesIO(raw),
       'HTTP_COOKIE':token,'CONTENT_TYPE':'application/json' if api else 'application/x-www-form-urlencoded',
       'CONTENT_LENGTH':str(len(raw)),'QUERY_STRING':query}
    r=[]
    s=b''.join(qcm.application(e,lambda code,h:r.extend([int(code[:3]),dict(h)]))).decode()
    return (*r,s)

def run():
    pwd=secrets.token_urlsafe(24)
    qcm.init(pwd)
    assert 'Connexion enseignant' in simulate('/?csv=1&room=1')[2]
    assert simulate('/',dict(op='login',pwd='incorrect'))[0]==403
    assert simulate('/api-suivi/')[1]['Referrer-Policy']=='same-origin'
    for origin in ('null','https://invalid.example'):
        assert simulate('/api-suivi/',dict(op='login',pwd=pwd),origin=origin)[0]==403
    st,headers,_=simulate('/',dict(op='login',pwd=pwd))
    assert st==303 and headers['Location']=='?room=0'
    for path in ('','/api-suivi','/api-suivi/'):
        assert 'Connexion enseignant' in simulate(path)[2]
    assert simulate('/api-suivi/inconnu')[0]==404
    assert simulate('/api-suivi/api',method='OPTIONS')[0]==204
    cookie=headers['Set-Cookie'].split(';')[0]
    def get(path='/'):
        return simulate(path,token=cookie)[2]
    csrf=re.search('name="csrf" value="([^"]+)"',get())[1]
    def act(op,**kwargs):
        return simulate('/',dict(op=op,room=1,csrf=csrf,**kwargs),cookie)[0]
    assert simulate('/',dict(op='create'),cookie)[0]==403
    assert act('create',label='Test')==303
    code=re.search('<code>(.+?)</code>',get())[1]
    ok=dict(zip(qcm.KEYS,'BACCCBCABCCBCABCABCC'))
    p=dict(name='Élève Test',code=code,quiz=qcm.VERSION,answers=ok)
    send=lambda **kw:simulate('/api',{**p,**kw})
    assert simulate('/api',method='OPTIONS')[0]==204
    assert simulate('/api',p,origin='https://invalid.example')[0]==403
    assert send(code='ERREUR')[0]==403
    assert send(answers={})[0]==400
    assert send(answers={**ok,'q06':'D'})[0]==400
    r=json.loads(send()[2])
    assert json.loads(simulate('/api-suivi/api',p)[2])['reference']==r['reference']
    assert r['total']==20 and json.loads(send()[2])['reference']==r['reference']
    assert json.loads(send(answers={**ok,'q01':'D','q02':'NSP'})[2])['total']==18
    assert '18.0 / 20' in get() and 'Effectif · 1' in get()
    # Une erreur en fin de QCM ne doit pas faire remonter la question.
    assert json.loads(send(answers={**ok,'q19':'NSP','q20':'A'})[2])['total']==18
    assert re.findall(r'<summary>(Q[0-9]{2}) · ',get())==[k.upper() for k in qcm.KEYS]
    assert send(name='=Test <b>')[0]==200
    assert '&lt;b&gt;' in get()
    with ThreadPoolExecutor(max_workers=8) as pool:
        assert all(x==200 for x in pool.map(lambda i:send(name=f'Exemple {i}')[0], range(26)))
    data=list(csv.reader(io.StringIO(get('/?room=1&csv=1')),delimiter=';'))
    assert len(data)==31 and len(data[0])==30 and data[4][0].startswith("'=")
    assert act('close')==303 and send()[0]==403
    assert act('reopen')==303 and send()[0]==403
    assert act('delete',confirm='SUPPRIMER')==303
    with closing(sqlite3.connect(qcm.DB)) as db:
        assert not db.execute('select * from scores').fetchall()
    assert act('logout')==303 and 'Connexion enseignant' in get()
if __name__=='__main__':
    with tempfile.TemporaryDirectory() as d:
        qcm.DB=Path(d)/'data'/'test.sqlite'
        run()
    print('OK · /api-suivi, connexion, CORS, 20 réponses, code, doublons, statistiques dans l’ordre Q01 à Q20, 26 envois concurrents, CSV, suppression, déconnexion et nettoyage')
