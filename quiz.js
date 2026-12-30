'use strict';
(() => {
  // Lorsque l'API Alwaysdata est activée, le serveur calcule lui-même les résultats.
  // Thème, question, choix A à C, clé, explication, instructions éventuelles, quatrième choix éventuel.
  const data = [
    ["Types","25","Chaîne de caractères (string / str)","Entier (integer / int)","Booléen (boolean / bool)","B","25 est un nombre entier écrit sans guillemets.","","Réel (real / float)"],
    ["Types","\"25\"","Chaîne de caractères (string / str)","Entier (integer / int)","Réel (real / float)","A","Les guillemets indiquent que les deux chiffres sont du texte.","","Booléen (boolean / bool)"],
    ["Types","true (vrai) ou false (faux)","Entier (integer / int)","Chaîne de caractères (string / str)","Booléen (boolean / bool)","C","Un booléen ne peut prendre que deux valeurs, vrai ou faux.","","Réel (real / float)"],
    ["Types","12,5","Entier (integer / int)","Chaîne de caractères (string / str)","Réel (real / float)","C","12,5 a une partie décimale non nulle. On utilise ici le type réel (real / float). En JavaScript, 12.5 et 25 sont tous les deux de type number.","","Booléen (boolean / bool)"],
    ["Types","\"0042\"","Entier (integer / int)","Réel (real / float)","Chaîne de caractères (string / str)","C","Les guillemets permettent de conserver le code du badge tel quel, avec les deux zéros au début.","","Booléen (boolean / bool)"],
    ["Variables","Comment appelle-t-on l’opération qui consiste à donner une valeur à une variable ?","Une comparaison","Une affectation","Une déclaration de type","B","Une affectation enregistre une valeur dans une variable. Une comparaison produit un résultat vrai ou faux.",""],
    ["Variables","Le signe = se lit ici « reçoit ». On calcule d’abord ce qui est à droite du signe, puis on range le résultat dans la variable à gauche.\nQue vaut stock après ces deux instructions ?","3","12","9","C","On utilise la valeur actuelle de stock, soit 12. On calcule 12 − 3 puis on enregistre 9 dans stock.","stock = 12\nstock = stock - 3"],
    ["Variables","Chaque billet coûte 8 €. Le symbole * indique une multiplication. Que vaut total à la fin de ces instructions ?","24","32","4","A","Le calcul de total utilise la quantité 3. Modifier ensuite la quantité ne relance pas le calcul.","quantite = 3\ntotal = 8 * quantite\nquantite = 4"],
    ["Conditions","Un opérateur de comparaison permet de comparer deux valeurs. Que signifie le test age < 18 ?","L’âge est inférieur ou égal à 18 ans","L’âge est strictement inférieur à 18 ans","L’âge est supérieur à 18 ans","B","Avec <, 18 est exclu. Avec <=, 18 est inclus. Par exemple, pour une personne de 18 ans, age < 18 est faux et age <= 18 est vrai.",""],
    ["Conditions","Une instruction if (« si ») vérifie une condition. Si elle est vraie, le programme exécute l’action prévue. Sinon, il passe au else (« sinon »).\n\nLa livraison coûte 5 €. Elle est gratuite à partir de 50 € d’achat, 50 € compris. Quelle condition faut-il mettre à la place des points d’interrogation ?","montant > 50","montant <= 50","montant >= 50","C","Le signe >= signifie « supérieur ou égal à ». Pour 50 €, le test est vrai. Avec >, un achat de 50 € ne donnerait pas droit à la livraison gratuite.","SI ??? ALORS\n  livraison = 0\nSINON\n  livraison = 5\nFIN SI"],
    ["Conditions","Dans cet exemple, SI correspond à if et SINON à else. Quel message le programme affiche-t-il ?","Réservation acceptée","Les deux messages","Réservation refusée","C","La quantité demandée est supérieure au stock. Le test est faux, donc le programme exécute la branche SINON.","stock = 3\ndemande = 4\nSI demande <= stock ALORS\n  AFFICHER \"Réservation acceptée\"\nSINON\n  AFFICHER \"Réservation refusée\"\nFIN SI"],
    ["Conditions","La connexion est autorisée seulement si le compte est actif et si le mot de passe est correct. Quelle condition applique cette règle ?","Le compte est actif OU le mot de passe est correct","Le compte est actif ET le mot de passe est correct","Le compte est actif, quel que soit le mot de passe","B","ET impose que les deux conditions soient vraies. Avec OU, une seule suffirait.",""],
    ["Boucles","La boucle for (« pour ») répète les instructions pour chaque valeur de i. Ici, i commence à 2 et augmente de 1 à chaque tour, jusqu’à 5 inclus.\nCombien de fois le programme affiche-t-il « Bienvenue » ?","3 fois","5 fois","4 fois","C","La variable i prend successivement les valeurs 2, 3, 4 et 5. On affiche le message une fois par valeur.","POUR i DE 2 À 5\n  AFFICHER \"Bienvenue\"\nFIN POUR"],
    ["Boucles","Une note doit être comprise entre 0 et 20. Si la note saisie est invalide, le programme doit la redemander autant de fois que nécessaire. Quelle structure convient le mieux ?","Une boucle while (« tant que ») qui redemande la note tant qu’elle est invalide","Un test if (« si ») qui redemande la note une seule fois si elle est invalide","Une boucle for (« pour ») qui redemande la note exactement trois fois","A","La boucle TANT QUE s’arrête lorsque sa condition devient fausse. Une note valide met donc fin aux demandes.",""],
    ["Boucles","Que vaut total à la fin de cette boucle for (« pour ») ? Les valeurs de 1 à 3 sont incluses.","6","11","7","B","On part de 5 et on ajoute 2 à chaque tour. Les valeurs successives sont 7, 9 puis 11.","total = 5\nPOUR i DE 1 À 3\n  total = total + 2\nFIN POUR"],
    ["Boucles","Une boucle while (« tant que ») vérifie sa condition avant chaque tour. Si la condition est vraie, elle exécute les instructions de la boucle, puis revient au test.\nQue se passe-t-il ici ?","Le message ne s’affiche jamais","Le message s’affiche trois fois","Le message se répète indéfiniment","C","La valeur de places reste égale à 3. Le test reste donc vrai à chaque tour.","places = 3\nTANT QUE places > 0\n  AFFICHER \"Place disponible\"\nFIN TANT QUE"],
    ["Tableaux","Le nombre entre crochets indique la position d’une valeur dans le tableau. On l’appelle l’indice. La première case a pour indice 0. Ici, notes[0] vaut donc 12.\nQuelle valeur contient notes[1] ?","15","12","9","A","Les indices 0, 1 et 2 correspondent respectivement aux valeurs 12, 15 et 9.","notes = [12, 15, 9]"],
    ["Tableaux","Les indices commencent à 0. Quelle instruction remplace uniquement le prénom Léo par Lina ?","prenoms[0] = \"Lina\"","prenoms[1] = \"Lina\"","prenoms[2] = \"Lina\"","B","Léo occupe la deuxième case, à l’indice 1. L’affectation modifie uniquement cette case.","prenoms = [\"Ana\", \"Léo\", \"Sam\"]"],
    ["Fonctions","Dans cette fonction, quel est le rôle de quantite ?","C’est le nom de la fonction","C’est le résultat renvoyé","C’est un paramètre qui reçoit une valeur lors de l’appel de la fonction","C","Le nom de la fonction est prixTotal. Lors de l’appel prixTotal(3), le paramètre quantite reçoit 3.","FONCTION prixTotal(quantite)\n  RENVOYER 8 * quantite\nFIN FONCTION"],
    ["Fonctions","Qu’affiche ce programme ?","24 puis 26","24 uniquement","26 uniquement","C","La fonction renvoie 24 sans l’afficher. Le programme ajoute 2 à cette valeur et seule l’instruction AFFICHER produit un affichage.","FONCTION prixTotal(quantite)\n  RENVOYER 8 * quantite\nFIN FONCTION\n\nmontant = prixTotal(3)\nAFFICHER montant + 2"]
  ];
  function promptBlock(parent,d){
    parent.textContent=d[1];
    if(d[7]){
      const code=document.createElement('pre');
      code.textContent=d[7];
      code.style.cssText='font-size:0.94rem;overflow-wrap:anywhere;font-weight:500';
      parent.append(code);
    }
  }
function downloadReport(report){
  const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;
  link.download=report.diagnostic+'.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
  function review(table){
    const panel=document.createElement('details');
    panel.style.marginTop='1rem';
    const title=document.createElement('summary');
    title.textContent='Voir mes réponses et les explications';
    title.style.cursor='pointer';
    panel.append(title);
    data.forEach((d,i)=>{
      const answer=answers['q'+String(i+1).padStart(2,'0')]||'NSP';
      const item=document.createElement('details');
      item.style.margin='0.8rem 0';
      const heading=document.createElement('summary');
      heading.style.cursor='pointer';
      heading.textContent=(i<5?'1 · '+d[1]:(i-3)+' · '+d[0])+' — '+(answer==='NSP'?'Je ne sais pas':answer===d[5]?'Réponse juste':'À revoir');
      const question=document.createElement('div');
      if(i>=5){question.style.whiteSpace='pre-line';promptBlock(question,d);}
      const feedback=document.createElement('div');
      feedback.className='note';
      feedback.textContent=(answer===d[5]?'':('Votre réponse : '+(answer==='NSP'?'Je ne sais pas':answer==='D'?d[8]:d[2+choices.indexOf(answer)])+'\n'))+
        'Bonne réponse : '+d[2+choices.indexOf(d[5])]+'\n'+d[6];
      feedback.style.whiteSpace='pre-line';
      item.append(heading,question,feedback);
      panel.append(item);
    });
    $('details').replaceChildren(table,panel);
  }
  const $ = id => document.getElementById(id);
  const api = /^https:\/\//.test(window.QCM_API_URL || '') ? window.QCM_API_URL : '';
  const version='algo-2026-01';
  const choices = ['A','B','C'];
  const answers = {};
  let current = 0, name = '', busy = false;
  $('mode').textContent = api
    ? 'Suivi individuel · Indiquez votre nom, votre prénom et le code communiqué en classe. À la fin, vous confirmerez l’envoi de votre identité et de vos réponses à votre enseignant pour préparer la suite du cours.'
    : 'Mode découverte : aucun nom ni aucune réponse ne sont envoyés. Vous pourrez télécharger votre bilan à la fin.';
  $('identity').classList.toggle('hidden', !api);
  const code=document.createElement('input');
  code.className='field';code.maxLength=8;code.autocomplete='off';
  code.placeholder='Code à 8 caractères';
  const codeLabel=document.createElement('label');
  codeLabel.append('Code de séance ',code);
  $('identity').append(codeLabel);
  const retry=document.createElement('div');
  retry.className='note';retry.hidden=true;
  retry.setAttribute('role','alert');
  $('quiz').append(retry);
  const readCode=()=>code.value.trim().toUpperCase();
  function show(id) {
    for (const section of ['start','quiz','result']) $(section).classList.toggle('hidden', section !== id);
    window.scrollTo({top:0,behavior:'instant'});
  }
  const types=['Entier (integer / int)','Réel (real / float)','Chaîne de caractères (string / str)','Booléen (boolean / bool)'];
  function matchTypes(){
    $('question').textContent='Associez chaque valeur à son type en algorithmique. Un type peut servir plusieurs fois. Les termes entre parenthèses varient selon les langages.';
    data.slice(0,5).forEach((row,i)=>{
      const id='q0'+(i+1);
      const label=document.createElement('label');
      label.className='choice';
      label.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap';
      const value=document.createElement('code');
      value.style.cssText='font-size:1.05rem;font-weight:700;color:#18344c;flex:1 1 270px';
      value.textContent=row[1];
      const select=document.createElement('select');
      select.style.cssText='font:inherit;padding:6px;border:1px solid #879bab;border-radius:6px;color:#18344c;background:white;width:20rem;max-width:100%';
      select.setAttribute('aria-label','Type de '+row[1]);
      select.add(new Option('Choisir un type…',''));
      for(const type of types){
        const index=row.slice(2,5).indexOf(type);
        select.add(new Option(type,index<0?'D':choices[index]));
      }
      select.add(new Option('Je ne sais pas','NSP'));
      select.value=answers[id]||'';
      select.addEventListener('change',()=>{
        answers[id]=select.value;
        $('next').disabled=!data.slice(0,5).every((_,j)=>answers['q0'+(j+1)]);
      });
      label.append(value,select);
      $('options').append(label);
    });
    $('next').disabled=!data.slice(0,5).every((_,j)=>answers['q0'+(j+1)]);
  }
  function render() {
    const d = data[current], id = 'q'+String(current+1).padStart(2,'0');
    $('progress').textContent = 'Étape '+(current===0?1:current-3)+' sur '+(data.length-4);
    $('bar').style.width = ((current===0?1:current-3)/(data.length-4)*100)+'%';
    $('topic').textContent=d[0];
    promptBlock($('question'),d);
    $('options').replaceChildren();
    $('next').disabled=false;
    if(current===0)matchTypes();
    else [...choices,'NSP'].forEach((value,i) => {
      const lab=document.createElement('label');
      lab.className='choice';
      const inp=document.createElement('input');
      inp.type='radio'; inp.name='answer'; inp.value=value; inp.checked=(answers[id]||'NSP')===value;
      inp.addEventListener('change',()=>{answers[id]=value;});
      lab.append(inp,document.createTextNode(i===3?'Je ne sais pas':d[i+2]));
      $('options').append(lab);
    });
    $('prev').disabled=current===0;
    $('next').textContent=current===data.length-1 ? (api?'Envoyer mes réponses':'Voir mon bilan'):'Question suivante';
  }
  $('begin').addEventListener('click',()=>{
    if(api){
      name=$('student').value.trim().replace(/\s+/g,' ');
      if(!/^[A-Z2-9]{8}$/.test(readCode())){alert('Saisissez le code à 8 caractères donné en classe.');code.focus();return;}
      if(name.length<3 || name.length>80){alert('Saisissez votre nom et votre prénom.');return;}
    }
    current=0;render();show('quiz');
  });
  $('prev').addEventListener('click',()=>{if(current>0){current=current===5?0:current-1;render();}});
  $('next').addEventListener('click',async()=>{
    if(current<data.length-1){current=current===0?5:current+1;render();return;}
    if(!api){displayReport();return;}
    await submitAnswers();
  });
  function displayReport(receipt){
      const scores={},max={};
      data.forEach((d,i)=>{const id='q'+String(i+1).padStart(2,'0');max[d[0]]=(max[d[0]]||0)+1;scores[d[0]]=(scores[d[0]]||0)+Number((answers[id]||'NSP')===d[5]);});
      const total=Object.values(scores).reduce((a,b)=>a+b,0);
      $('status').textContent=receipt?'Enregistrement confirmé · '+receipt.total+' / 20 · Référence '+receipt.reference:'Résultat indicatif : '+total+' / 20. Ce résultat n’a pas été transmis à votre enseignant.';
      const table=document.createElement('table');table.className='report';
      const h=document.createElement('tr');for(const t of ['Notion','Réponses justes']){const th=document.createElement('th');th.textContent=t;h.append(th);}table.append(h);
      Object.keys(max).forEach(cat=>{const tr=document.createElement('tr');for(const s of [cat,scores[cat]+' / '+max[cat]]){const td=document.createElement('td');td.textContent=s;tr.append(td);}table.append(tr);});
      if(receipt){
        $('details').replaceChildren(table);
        show('result');return;
      }
      review(table);
      const save=document.createElement('button');
      save.textContent='Télécharger mon bilan JSON';
      save.style.marginTop='1rem';
      save.onclick=()=>downloadReport({diagnostic:'diagnostic-1',total,max:20,scores,bareme:max,reponses:data.map((d,i)=>{
        const value=answers['q'+String(i+1).padStart(2,'0')]||'NSP';
        return {notion:d[0],question:d[1],valeur:value==='NSP'?null:value==='D'?d[8]:d[2+choices.indexOf(value)],juste:value===d[5]};
      })});
      const hint=document.createElement('p');
      hint.className='muted';
      hint.textContent='Pour conserver ce premier bilan avant de poursuivre, téléchargez-le ici. Le fichier ne contient pas votre nom. Si votre enseignant vous le demande, renommez-le avec votre nom.';
      $('details').append(hint,save);
      show('result');return;
  }
  async function submitAnswers(){
    if(busy||!confirm('Envoyer votre nom et vos réponses à votre enseignant ?'))return;
    busy=true;
    $('next').disabled=$('prev').disabled=true;
    retry.hidden=true;
    const inputs=[...$('options').querySelectorAll('input')];
    inputs.forEach(input=>input.disabled=true);
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),15000);
    try{
      const payload={name,code:readCode(),quiz:version,answers:{}};
      data.forEach((d,i)=>{const id='q'+String(i+1).padStart(2,'0');payload.answers[id]=answers[id]||'NSP';});
      const response=await fetch(api,{method:'POST',credentials:'omit',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal});
      const result=await response.json();
      if(!response.ok||result.ok!==true||!result.reference||!Number.isInteger(result.total)){
        failure(result.error||'Le serveur n’a pas confirmé le dépôt.');return;
      }
      displayReport(result);
    }catch{
      failure('Serveur inaccessible ou réponse interrompue.');
    }finally{
      clearTimeout(timer);
      busy=false;$('next').disabled=$('prev').disabled=false;
      inputs.forEach(input=>input.disabled=false);
    }
  }
  function failure(message){
    const tip=document.createElement('p');
    tip.textContent='Enregistrement non confirmé. '+message+' Vos réponses restent dans cette page. Corrigez le code si nécessaire puis cliquez sur « Envoyer mes réponses ».';
    const backup=document.createElement('button');
    backup.textContent='Télécharger mes réponses de secours (JSON)';
    backup.onclick=()=>downloadReport({diagnostic:'qcm-secours',quiz:version,nom:name,reponses:Object.fromEntries(data.map((_,i)=>{
      const key='q'+String(i+1).padStart(2,'0');return [key,answers[key]||'NSP'];
    }))});
    retry.replaceChildren(tip,codeLabel,document.createElement('p'),backup);
    retry.hidden=false;
  }
})();