"""Diagnostic BTS SIO — application WSGI, Python 3.11+ sans dépendance."""
import csv, hashlib, hmac, html, io, json, os, re, secrets, sqlite3, time
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
from contextlib import closing
from http.cookies import SimpleCookie
from urllib.parse import parse_qs

QUESTIONS = [["Types","25","Chaîne de caractères (string)","Entier (integer)","Booléen (boolean)","B","25 est un nombre entier écrit sans guillemets.","","Réel (real)"],["Types","\"25\"","Chaîne de caractères (string)","Entier (integer)","Réel (real)","A","Les guillemets indiquent que les deux chiffres sont du texte.","","Booléen (boolean)"],["Types","true (vrai) ou false (faux)","Entier (integer)","Chaîne de caractères (string)","Booléen (boolean)","C","Un booléen ne peut prendre que deux valeurs, vrai ou faux.","","Réel (real)"],["Types","12,5","Entier (integer)","Chaîne de caractères (string)","Réel (real)","C","12,5 a une partie décimale non nulle. On utilise ici le type réel (real). En JavaScript, 12.5 et 25 sont tous les deux de type number.","","Booléen (boolean)"],["Types","\"0042\"","Entier (integer)","Réel (real)","Chaîne de caractères (string)","C","Les guillemets permettent de conserver le code du badge tel quel, avec les deux zéros au début.","","Booléen (boolean)"],["Variables","Comment appelle-t-on l’opération qui consiste à donner une valeur à une variable ?","Une comparaison","Une affectation","Une déclaration de type","B","Une affectation enregistre une valeur dans une variable. Une comparaison produit un résultat vrai ou faux.",""],["Variables","Le signe = se lit ici « reçoit ». On calcule d’abord ce qui est à droite du signe, puis on range le résultat dans la variable à gauche.\nQue vaut stock après ces deux instructions ?","3","12","9","C","On utilise la valeur actuelle de stock, soit 12. On calcule 12 − 3 puis on enregistre 9 dans stock.","stock = 12\nstock = stock - 3"],["Variables","Chaque billet coûte 8 €. Le symbole * indique une multiplication. Que vaut total à la fin de ces instructions ?","24","32","4","A","Le calcul de total utilise la quantité 3. Modifier ensuite la quantité ne relance pas le calcul.","quantite = 3\ntotal = 8 * quantite\nquantite = 4"],["Conditions","Un opérateur de comparaison permet de comparer deux valeurs. Que signifie le test age < 18 ?","L’âge est inférieur ou égal à 18 ans","L’âge est strictement inférieur à 18 ans","L’âge est supérieur à 18 ans","B","Avec <, 18 est exclu. Avec <=, 18 est inclus. Par exemple, pour une personne de 18 ans, age < 18 est faux et age <= 18 est vrai.",""],["Conditions","Une instruction if (« si ») vérifie une condition. Si elle est vraie, le programme exécute l’action prévue. Sinon, il passe au else (« sinon »).\n\nLa livraison coûte 5 €. Elle est gratuite à partir de 50 € d’achat, 50 € compris. Quelle condition faut-il mettre à la place des points d’interrogation ?","montant > 50","montant <= 50","montant >= 50","C","Le signe >= signifie « supérieur ou égal à ». Pour 50 €, le test est vrai. Avec >, un achat de 50 € ne donnerait pas droit à la livraison gratuite.","SI ??? ALORS\n  livraison = 0\nSINON\n  livraison = 5\nFIN SI"],["Conditions","Dans cet exemple, SI correspond à if et SINON à else. Quel message le programme affiche-t-il ?","Réservation acceptée","Les deux messages","Réservation refusée","C","La quantité demandée est supérieure au stock. Le test est faux, donc le programme exécute la branche SINON.","stock = 3\ndemande = 4\nSI demande <= stock ALORS\n  AFFICHER \"Réservation acceptée\"\nSINON\n  AFFICHER \"Réservation refusée\"\nFIN SI"],["Conditions","La connexion est autorisée seulement si le compte est actif et si le mot de passe est correct. Quelle condition applique cette règle ?","Le compte est actif OU le mot de passe est correct","Le compte est actif ET le mot de passe est correct","Le compte est actif, quel que soit le mot de passe","B","ET impose que les deux conditions soient vraies. Avec OU, une seule suffirait.",""],["Boucles","La boucle for (« pour ») répète les instructions pour chaque valeur de i. Ici, i commence à 2 et augmente de 1 à chaque tour, jusqu’à 5 inclus.\nCombien de fois le programme affiche-t-il « Bienvenue » ?","3 fois","5 fois","4 fois","C","La variable i prend successivement les valeurs 2, 3, 4 et 5. On affiche le message une fois par valeur.","POUR i DE 2 À 5\n  AFFICHER \"Bienvenue\"\nFIN POUR"],["Boucles","Une note doit être comprise entre 0 et 20. Si la note saisie est invalide, le programme doit la redemander autant de fois que nécessaire. Quelle structure convient le mieux ?","Une boucle while (« tant que ») qui redemande la note tant qu’elle est invalide","Un test if (« si ») qui redemande la note une seule fois si elle est invalide","Une boucle for (« pour ») qui redemande la note exactement trois fois","A","La boucle TANT QUE s’arrête lorsque sa condition devient fausse. Une note valide met donc fin aux demandes.",""],["Boucles","Que vaut total à la fin de cette boucle for (« pour ») ? Les valeurs de 1 à 3 sont incluses.","6","11","7","B","On part de 5 et on ajoute 2 à chaque tour. Les valeurs successives sont 7, 9 puis 11.","total = 5\nPOUR i DE 1 À 3\n  total = total + 2\nFIN POUR"],["Boucles","Une boucle while (« tant que ») vérifie sa condition avant chaque tour. Si la condition est vraie, elle exécute les instructions de la boucle, puis revient au test.\nQue se passe-t-il ici ?","Le message ne s’affiche jamais","Le message s’affiche trois fois","Le message se répète indéfiniment","C","La valeur de places reste égale à 3. Le test reste donc vrai à chaque tour.","places = 3\nTANT QUE places > 0\n  AFFICHER \"Place disponible\"\nFIN TANT QUE"],["Tableaux","Le nombre entre crochets indique la position d’une valeur dans le tableau. On l’appelle l’indice. La première case a pour indice 0. Ici, notes[0] vaut donc 12.\nQuelle valeur contient notes[1] ?","15","12","9","A","Les indices 0, 1 et 2 correspondent respectivement aux valeurs 12, 15 et 9.","notes = [12, 15, 9]"],["Tableaux","Les indices commencent à 0. Quelle instruction remplace uniquement le prénom Léo par Lina ?","prenoms[0] = \"Lina\"","prenoms[1] = \"Lina\"","prenoms[2] = \"Lina\"","B","Léo occupe la deuxième case, à l’indice 1. L’affectation modifie uniquement cette case.","prenoms = [\"Ana\", \"Léo\", \"Sam\"]"],["Fonctions","Dans cette fonction, quel est le rôle de quantite ?","C’est le nom de la fonction","C’est le résultat renvoyé","C’est un paramètre qui reçoit une valeur lors de l’appel de la fonction","C","Le nom de la fonction est prixTotal. Lors de l’appel prixTotal(3), le paramètre quantite reçoit 3.","FONCTION prixTotal(quantite)\n  RENVOYER 8 * quantite\nFIN FONCTION"],["Fonctions","Qu’affiche ce programme ?","24 puis 26","24 uniquement","26 uniquement","C","La fonction renvoie 24 sans l’afficher. Le programme ajoute 2 à cette valeur et seule l’instruction AFFICHER produit un affichage.","FONCTION prixTotal(quantite)\n  RENVOYER 8 * quantite\nFIN FONCTION\n\nmontant = prixTotal(3)\nAFFICHER montant + 2"]]
VERSION = 'algo-2026-01'
ORIGIN = 'https://siolefebvre.github.io'
ROOT = Path(__file__).resolve().parent
DB = ROOT / 'prive' / 'qcm.sqlite'
PARIS = ZoneInfo('Europe/Paris')
TOPICS = list(dict.fromkeys(q[0] for q in QUESTIONS))
KEYS = [f'q{i+1:02}' for i in range(len(QUESTIONS))]
ESC = lambda v: html.escape(str(v), quote=True)

def derive(pwd, salt):
    return hashlib.pbkdf2_hmac('sha256', pwd.encode(), salt, 650000)

def init(pwd):
    if len(pwd)<14:
        raise ValueError('Utilisez au moins 14 caractères.')
    DB.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
    with closing(sqlite3.connect(DB)) as c:
        DB.chmod(0o600)
        c.executescript("""
        CREATE TABLE IF NOT EXISTS admin(id INTEGER PRIMARY KEY, salt BLOB, verifier BLOB);
        CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,csrf TEXT,expires INT);
        CREATE TABLE IF NOT EXISTS rooms(id INTEGER PRIMARY KEY AUTOINCREMENT, label TEXT, code TEXT UNIQUE, until INT, version TEXT);
        CREATE TABLE IF NOT EXISTS scores(ref TEXT PRIMARY KEY, room INT REFERENCES rooms(id) ON DELETE CASCADE,
            stamp INT,name TEXT,answers TEXT, UNIQUE(room, name, answers));
        CREATE TABLE IF NOT EXISTS throttle(bucket TEXT PRIMARY KEY, hits INT, until INT);
        """)
        salt=secrets.token_bytes(16)
        c.execute('INSERT OR REPLACE INTO admin VALUES (1,?,?)',(salt,derive(pwd,salt)))
        c.execute('DELETE FROM sessions')
        c.commit()

def clean(s,limit):
    if not isinstance(s,str) or not 1<=len(s)<=limit or not s.isprintable():
        return ''
    return ' '.join(s.split())

def mark(a):
    scores=dict.fromkeys(TOPICS,0)
    for k,q in zip(KEYS,QUESTIONS):
        scores[q[0]]+=int(a[k]==q[5])
    return scores

def choice(q,v):
    return 'Je ne sais pas' if v=='NSP' else q[8] if v=='D' else q['ABC'.index(v)+2]

def date(ts):
    return datetime.fromtimestamp(ts,PARIS).strftime('%d/%m/%Y %H:%M')

def accept(c,p,now):
    if not isinstance(p,dict) or p.get('quiz')!=VERSION:
        return 400,dict(error='Version différente. Prévenez votre enseignant.')
    code=clean(p.get('code'),12).upper()
    name=clean(p.get('name'),80)
    a=p.get('answers')
    if len(name)<3 or not isinstance(a,dict) or set(a)!=set(KEYS):
        return 400,dict(error='Nom ou réponses incomplets.')
    for k,q in zip(KEYS,QUESTIONS):
        if a[k] not in (['A','B','C','NSP']+(['D'] if len(q)>8 else [])):
            return 400,dict(error='Choix non valide.')
    room=c.execute('SELECT id FROM rooms WHERE code=? AND version=? AND until>?',(code,VERSION,now)).fetchone()
    if not room:
        return 403,dict(error='Code incorrect ou séance fermée. Vérifiez le code avec votre enseignant.')
    rid=room[0]
    raw=json.dumps(a,sort_keys=True)
    existing=c.execute('SELECT ref FROM scores WHERE room=? AND name=? AND answers=?',(rid,name,raw)).fetchone()
    if existing:
        ref=existing[0]
    else:
        if c.execute('SELECT count(*) FROM scores WHERE room=?',(rid,)).fetchone()[0]>=250:
            return 409,dict(error='Séance pleine. Prévenez votre enseignant.')
        ref=secrets.token_hex(8)
        c.execute('INSERT INTO scores VALUES(?,?,?,?,?)',(ref,rid,now,name,raw))
    scores=mark(a)
    return 200,dict(ok=True,reference=ref,total=sum(scores.values()),scores=scores)

def format_csv(rows):
    f=io.StringIO()
    out=csv.writer(f,delimiter=';')
    out.writerow(['Nom et prénom','Date (Paris)','Référence','Total /20',*TOPICS,*[k+' '+q[1] for k,q in zip(KEYS,QUESTIONS)]])
    for ref,ts,name,a,s in rows:
        safe="'"+name if name.startswith(('=','+','-','@')) else name
        out.writerow([safe,date(ts),ref,sum(s.values()),*s.values(),*[choice(q,a[k]) for k,q in zip(KEYS,QUESTIONS)]])
    return '\ufeff'+f.getvalue()

def page(body):
    return """<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Suivi des diagnostics · BTS SIO</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f1f5f8;color:#18344c;font:16px/1.5 system-ui}
header{background:#18344c;color:white;padding:18px 5%;font-weight:700}main{width:94%;max-width:1180px;margin:26px auto}
section{padding:20px;margin-bottom:18px;border:1px solid #dce5ec;border-radius:12px;background:white;overflow:auto}
h1,h2{margin:0 0 12px;font-size:1.35rem}form{display:inline-flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0}
a{color:#145e86}button,input,select,.btn{font:inherit;border:1px solid #91a7b6;border-radius:7px;padding:8px 12px;max-width:100%}
button,.btn{color:white;background:#22546f;text-decoration:none;cursor:pointer;border:none}
code{font-size:1.45rem;color:#12654d;letter-spacing:2px}th,td{text-align:left;padding:9px;border-bottom:1px solid #e4ebf1}th{background:#eff4f7}
table{width:100%;border-collapse:collapse;font-size:.92rem}summary{cursor:pointer}progress{width:90px;accent-color:#237b65}
.bad{color:#9e3f19}.ok{color:#166749}.end{float:right}pre{white-space:pre-wrap}p{margin:8px 0}small{color:#486078}
</style><header>BTS SIO 1 · Espace enseignant</header><main>"""+body+'</main></html>'

def dashboard(c,csrf,rid,now):
    def form(action,fields,label):
        return f'<form method="post"><input type="hidden" name="csrf" value="{csrf}"><input type="hidden" name="op" value="{action}"><input type="hidden" name="room" value="{rid}">{fields}<button>{label}</button></form>'
    rooms=c.execute('SELECT id,label,code,until FROM rooms WHERE version=? ORDER BY id DESC',(VERSION,)).fetchall()
    top='<section><div class="end">'+form('logout','','Déconnexion')+'</div><h1>Diagnostic d’algorithmique</h1>'
    top+='<p><a href="https://siolefebvre.github.io/bts-sio-1_javascript/diagnostic.html" target="_blank" rel="noopener noreferrer">Ouvrir le QCM étudiant</a></p>'
    top+=form('create','<label>Nouvelle séance <input name="label" required maxlength="60" placeholder="SIO 1 · Groupe A"></label>','Ouvrir pour 3 h')
    top+='<p><small>Utilisez un code par groupe. Les noms sont déclaratifs. Les réponses identiques sous le même nom ne sont comptées qu’une fois.</small></p>'
    if not rooms:
        return page(top+'<p>Créez une séance pour obtenir le code à communiquer en classe.</p></section>')
    room=next((x for x in rooms if x[0]==rid),rooms[0])
    rid,title,code,end=room
    top+='<form method="get"><select aria-label="Séance" name="room">'+''.join(f'<option value="{i}" {"selected" if i==rid else ""}>#{i} · {ESC(label)}</option>' for i,label,_,_ in rooms)+'</select><button>Afficher</button></form></section>'
    top+=f'<section><h2>{ESC(title)}</h2>'
    if end>now:
        top+=f'<p>Code de séance <code>{code}</code> · Ouverte jusqu’au {date(end)} (Paris)</p>'+form('close','','Fermer la collecte')
    else:
        top+='<p>Collecte fermée</p>'+form('reopen','','Rouvrir 3 h avec un nouveau code')
    raw=c.execute('SELECT ref,stamp,name,answers FROM scores WHERE room=? ORDER BY stamp DESC,rowid DESC',(rid,)).fetchall()
    allrows=[(r,t,n,json.loads(a),mark(json.loads(a))) for r,t,n,a in raw]
    latest={}
    for row in allrows:
        latest.setdefault(row[2].casefold(),row)
    rows=sorted(latest.values(),key=lambda x:x[2].casefold())
    total=len(rows)
    mean=(sum(sum(x[4].values()) for x in rows)/total if total else 0)
    top+=f' <a class="btn" href="?room={rid}">Actualiser</a> <a class="btn" href="?room={rid}&amp;csv=1">CSV · toutes les tentatives</a>'
    top+=f'<p><strong>Effectif · {total}</strong> · Remises · {len(raw)} · Moyenne {mean:.1f} / 20</p><small>Le tableau et les statistiques utilisent la dernière remise de chaque nom. Ouvrez un nom pour lire ses réponses.</small></section>'
    if total:
        top+='<section><h2>Résultats individuels</h2><table><tr><th>Étudiant</th><th>Total</th>'+''.join(f'<th>{ESC(t)} /{sum(q[0]==t for q in QUESTIONS)}</th>' for t in TOPICS)+'<th>Remise</th></tr>'
        for ref,ts,name,a,s in rows:
            top+='<tr><td><details><summary>'+ESC(name)+'</summary><small>'+ESC(ref)+'</small><ol>'
            for k,q in zip(KEYS,QUESTIONS):
                good=a[k]==q[5]
                top+=f'<li class="{"ok" if good else "bad"}">{ESC(q[1])} · {ESC(choice(q,a[k]))} '+('✓' if good else '→ '+ESC(choice(q,q[5])))+'</li>'
            top+='</ol></details></td><td><b>'+str(sum(s.values()))+'</b></td>'+''.join(f'<td>{x}</td>' for x in s.values())+'<td>'+date(ts)+'</td></tr>'
        top+='</table></section><section><h2>Questions à reprendre</h2><table><tr><th>Question</th><th>Réussite</th><th>Erreurs</th><th>Je ne sais pas</th></tr>'
        stats=[]
        for k,q in zip(KEYS,QUESTIONS):
            ok=sum(row[3][k]==q[5] for row in rows)
            nsp=sum(row[3][k]=='NSP' for row in rows)
            stats.append((ok,k,q,nsp))
        for ok,k,q,nsp in sorted(stats):
            top+=f'<tr><td><details><summary>{ESC(q[0])} · {k} · {ESC(q[1])}</summary><pre>{ESC(q[7])}</pre>Réponse attendue · {ESC(choice(q,q[5]))}</details></td><td><progress max="{total}" value="{ok}"></progress> {ok/total:.0%} ({ok}/{total})</td><td>{total-ok-nsp}</td><td>{nsp}</td></tr>'
        top+='</table></section>'
    top+='<section><details><summary>Supprimer cette séance et ses résultats</summary>'+form('delete','<label>Saisir SUPPRIMER <input name="confirm" required pattern="SUPPRIMER"></label>','Supprimer définitivement')+'</details></section>'
    return page(top)

def limited(c,key,now,limit):
    c.execute('DELETE FROM throttle WHERE until<=?',(now,))
    c.execute('INSERT INTO throttle VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1',(key,now+300))
    return c.execute('SELECT hits FROM throttle WHERE bucket=?',(key,)).fetchone()[0]>limit

def process(e,c,headers):
    now=int(time.time())
    method=e['REQUEST_METHOD']
    # Certains serveurs WSGI conservent le préfixe du site dans PATH_INFO.
    path=e.get('PATH_INFO') or '/'
    if path in ('/api-suivi','/api-suivi/'):
        path='/'
    elif path=='/api-suivi/api':
        path='/api'
    mime=e.get('CONTENT_TYPE','').partition(';')[0]
    def data():
        size=int(e.get('CONTENT_LENGTH') or 0)
        if not 0<size<=8192:
            raise ValueError()
        return e['wsgi.input'].read(size).decode()
    def args(s):
        return {k:v[0] for k,v in parse_qs(s,max_num_fields=12).items()}
    def reply(status,body):
        headers.append(('Content-Type','application/json; charset=utf-8'))
        return status,json.dumps(body,ensure_ascii=False)
    ip=hashlib.sha256(e.get('REMOTE_ADDR','').encode()).hexdigest()
    if path=='/api':
        if e.get('HTTP_ORIGIN')!=ORIGIN:
            return reply(403,dict(error='Origine refusée.'))
        headers.extend([('Access-Control-Allow-Origin',ORIGIN),('Access-Control-Allow-Methods','POST, OPTIONS'),('Access-Control-Allow-Headers','Content-Type'),('Vary','Origin')])
        if method=='OPTIONS':
            return 204,''
        if method!='POST' or mime!='application/json':
            return reply(400,dict(error='Requête incorrecte.'))
        c.execute('BEGIN IMMEDIATE')
        if limited(c,'send'+ip,now,180):
            return reply(429,dict(error='Trop de tentatives. Réessayez dans cinq minutes.'))
        try:
            p=json.loads(data())
        except (ValueError,RecursionError):
            return reply(400,dict(error='Format incorrect.'))
        return reply(*accept(c,p,now))
    if path!='/':
        return 404,'Page introuvable'
    if method not in ('GET','POST'):
        return 405,'Méthode refusée'
    if method=='POST' and (mime!='application/x-www-form-urlencoded' or e.get('HTTP_ORIGIN')!='https://'+e.get('HTTP_HOST','')):
        return 403,'Origine refusée'
    params=args(data() if method=='POST' else e.get('QUERY_STRING',''))
    op=params.get('op','') if method=='POST' else ''
    def redirect(where='?room=0'):
        headers.append(('Location',where))
        return 303,''
    cookie=SimpleCookie(e.get('HTTP_COOKIE',''))
    key='__Host-sio_qcm'
    token=cookie[key].value if key in cookie else ''
    c.execute('DELETE FROM sessions WHERE expires<=?',(now,))
    session=c.execute('SELECT csrf FROM sessions WHERE token=?',(token,)).fetchone()
    if not session:
        login='<section><h1>Connexion enseignant</h1><form method="post"><input type="hidden" name="op" value="login"><label>Mot de passe <input type="password" name="pwd" autocomplete="current-password" required></label><button>Se connecter</button></form></section>'
        if op=='login':
            if limited(c,'login'+ip,now,8):
                return 429,page(login+'Trop d’essais. Attendez cinq minutes.')
            salt,digest=c.execute('SELECT salt,verifier FROM admin WHERE id=1').fetchone()
            if not hmac.compare_digest(derive(params.get('pwd',''),salt),digest):
                return 403,page(login+'Connexion refusée.')
            token=secrets.token_urlsafe(32)
            c.execute('INSERT INTO sessions VALUES (?,?,?)',(token,secrets.token_urlsafe(32),now+7200))
            headers.append(('Set-Cookie',key+'='+token+'; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=7200'))
            return redirect()
        return 200,page(login)
    rid=int(params.get('room','0'))
    if method=='POST':
        if params.get('csrf')!=session[0]:
            return 403,'Session expirée'
        if op=='logout':
            c.execute('DELETE FROM sessions WHERE token=?',(token,))
            headers.append(('Set-Cookie',key+'=; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=0'))
            return redirect()
        code=''.join(secrets.choice('ABCDEFGHJKLMNPQRSTUVWXYZ23456789') for _ in range(8))
        if op=='create':
            label=clean(params.get('label'),60)
            if not label:
                return 400,'Indiquez le nom du groupe.'
            rid=c.execute('INSERT INTO rooms(label,code,until,version) VALUES(?,?,?,?)',(label,code,now+10800,VERSION)).lastrowid
        elif op=='close':
            c.execute('UPDATE rooms SET until=0 WHERE id=?',(rid,))
        elif op=='reopen':
            c.execute('UPDATE rooms SET code=?,until=? WHERE id=?',(code,now+10800,rid))
        elif op=='delete' and params.get('confirm')=='SUPPRIMER':
            c.execute('DELETE FROM rooms WHERE id=?',(rid,))
            return redirect()
        else:
            return 400,'Action inconnue'
        return redirect('?room='+str(rid))
    if params.get('csv')=='1':
        if not c.execute('SELECT 1 FROM rooms WHERE id=? AND version=?',(rid,VERSION)).fetchone():
            return 404,'Séance absente'
        rows=[]
        for ref,ts,name,raw in c.execute('SELECT ref,stamp,name,answers FROM scores WHERE room=? ORDER BY stamp,rowid',(rid,)):
            a=json.loads(raw)
            rows.append((ref,ts,name,a,mark(a)))
        headers.extend([('Content-Type','text/csv; charset=utf-8'),('Content-Disposition',f'attachment; filename="diagnostic-{rid}.csv"')])
        return 200,format_csv(rows)
    return 200,dashboard(c,session[0],rid,now)

def application(environ,start_response):
    from http import HTTPStatus
    headers=[('Cache-Control','no-store'),('X-Content-Type-Options','nosniff'),('Referrer-Policy','same-origin'),('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'")]
    if environ.get('wsgi.url_scheme')!='https' and environ.get('HTTP_X_FORWARDED_PROTO')!='https':
        status,body=403,'HTTPS requis'
    elif not DB.is_file():
        status,body=503,'Initialisation requise'
    else:
        try:
            with closing(sqlite3.connect(DB,timeout=10)) as c:
                c.execute('PRAGMA foreign_keys=ON')
                with c:
                    status,body=process(environ,c,headers)
        except (ValueError, OverflowError):
            status,body=400,'Requête incorrecte'
        except sqlite3.Error:
            status,body=503,'Stockage indisponible'
    if not any(k=='Content-Type' for k,v in headers):
        headers.append(('Content-Type','text/html; charset=utf-8'))
    start_response(str(status)+' '+HTTPStatus(status).phrase,headers)
    return [body.encode()]

if __name__=='__main__':
    import getpass
    os.umask(0o077)
    pwd=getpass.getpass('Nouveau mot de passe enseignant (14 caractères minimum) : ')
    if pwd!=getpass.getpass('Confirmez : '):
        raise SystemExit('Les mots de passe diffèrent.')
    init(pwd)
    print('Accès enseignant prêt. Les anciennes sessions ont été fermées.')
