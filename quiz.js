'use strict';
(() => {
  // Les bonnes réponses ne servent qu'au mode d'entraînement local.
  // Lorsque l'API Alwaysdata est activée, le serveur calcule lui-même les résultats.
  // Thème, question, choix A à C, clé, explication, pseudo-code éventuel.
  const data = [
    ["Types","En pseudo-code, quel est le type de la valeur 25 ?","Chaîne de caractères","Entier","Booléen","B","25 s’écrit sans guillemets ni partie décimale. Dans ce pseudo-code, c’est un entier.",""],
    ["Types","De quel type est la valeur \"25\" ?","Chaîne de caractères","Entier","Booléen","A","Les guillemets indiquent que les deux chiffres sont du texte.",""],
    ["Types","De quel type sont les valeurs true (vrai) et false (faux) ?","Entier","Chaîne de caractères","Booléen","C","Un booléen ne peut prendre que deux valeurs, vrai ou faux.",""],
    ["Types","Une application calcule la moyenne de plusieurs notes. Quel type permet de conserver une moyenne de 12,5 et de l’utiliser dans un calcul ?","Entier","Chaîne de caractères","Réel","C","Dans ce pseudo-code, le type réel permet de représenter des nombres avec une partie décimale.",""],
    ["Types","Un badge porte le code 0042. Quel type choisir pour conserver les quatre caractères, y compris les deux zéros au début ?","Entier","Réel","Chaîne de caractères","C","La chaîne \"0042\" conserve les quatre caractères. Si l’on stocke seulement l’entier 42, on perd l’information sur les zéros initiaux.",""],
    ["Variables","Comment appelle-t-on l’opération qui consiste à donner une valeur à une variable ?","Une comparaison","Une affectation","Une déclaration de type","B","Une affectation enregistre une valeur dans une variable. Une comparaison produit un résultat vrai ou faux.",""],
    ["Variables","Dans ce pseudo-code, ← se lit « reçoit ». Que vaut stock après ces deux instructions ?","3","12","9","C","On utilise la valeur actuelle de stock, soit 12. On calcule 12 − 3 puis on enregistre 9 dans stock.","stock ← 12\nstock ← stock − 3"],
    ["Variables","Chaque billet coûte 8 €. Que vaut total à la fin de ces instructions ?","24","32","4","A","Le calcul de total utilise la quantité 3. Modifier ensuite la quantité ne relance pas le calcul.","quantite ← 3\ntotal ← 8 × quantite\nquantite ← 4"],
    ["Conditions","À quoi sert la structure SI … ALORS … SINON ?","À répéter une instruction tant qu’un test est vrai","À choisir entre deux actions selon le résultat d’un test","À exécuter les deux actions l’une après l’autre","B","Si le test est vrai, seule la première branche est exécutée. Sinon, seule la seconde est exécutée.",""],
    ["Conditions","La livraison est gratuite à partir de 50 € d’achat, 50 € compris. Quelle condition faut-il tester pour accorder la gratuité ?","montant > 50","montant = 50","montant ≥ 50","C","Le signe ≥ inclut 50 et tous les montants supérieurs.",""],
    ["Conditions","Quel message ce programme affiche-t-il ?","Réservation acceptée","Les deux messages","Réservation refusée","C","La quantité demandée est supérieure au stock. Le test est faux, donc le programme exécute la branche SINON.","stock ← 3\ndemande ← 4\nSI demande ≤ stock ALORS\n  AFFICHER \"Réservation acceptée\"\nSINON\n  AFFICHER \"Réservation refusée\"\nFIN SI"],
    ["Conditions","Pour se connecter, il faut que le compte soit actif et que le mot de passe soit correct. Quelle expression vérifie ces deux exigences ?","compteActif OU motDePasseCorrect","compteActif ET motDePasseCorrect","compteActif ET NON motDePasseCorrect","B","ET impose que les deux conditions soient vraies. Avec OU, une seule suffirait.",""],
    ["Boucles","Combien de fois le programme affiche-t-il « Bienvenue » ? Les deux bornes sont incluses.","3 fois","5 fois","4 fois","C","La variable i prend successivement les valeurs 2, 3, 4 et 5. On affiche le message une fois par valeur.","POUR i DE 2 À 5\n  AFFICHER \"Bienvenue\"\nFIN POUR"],
    ["Boucles","On connaît la première note saisie. Si elle est invalide, il faut en demander une autre, autant de fois que nécessaire. Quelle structure convient le mieux ?","TANT QUE la note est invalide","SI la note est invalide, sans boucle","POUR i DE 1 À 3","A","La boucle TANT QUE s’arrête lorsque sa condition devient fausse. Une note valide met donc fin aux demandes.",""],
    ["Boucles","Que vaut total à la fin de cette boucle ? Les valeurs de 1 à 3 sont incluses.","6","11","7","B","On part de 5 et on ajoute 2 à chaque tour. Les valeurs successives sont 7, 9 puis 11.","total ← 5\nPOUR i DE 1 À 3\n  total ← total + 2\nFIN POUR"],
    ["Boucles","Que se passe-t-il quand on exécute ces instructions ?","Le message ne s’affiche jamais","Le message s’affiche trois fois","Le message se répète indéfiniment","C","La valeur de places reste égale à 3. Le test reste donc vrai à chaque tour.","places ← 3\nTANT QUE places > 0\n  AFFICHER \"Place disponible\"\nFIN TANT QUE"],
    ["Tableaux","La première case du tableau a pour indice 0. Quelle valeur contient notes[1] ?","15","12","9","A","Les indices 0, 1 et 2 correspondent respectivement aux valeurs 12, 15 et 9.","notes ← [12, 15, 9]"],
    ["Tableaux","Les indices commencent à 0. Quelle instruction remplace uniquement le prénom Léo par Lina ?","prenoms[0] ← \"Lina\"","prenoms[1] ← \"Lina\"","prenoms[2] ← \"Lina\"","B","Léo occupe la deuxième case, à l’indice 1. L’affectation modifie uniquement cette case.","prenoms ← [\"Ana\", \"Léo\", \"Sam\"]"],
    ["Fonctions","Dans cette fonction, quel est le rôle de quantite ?","C’est le nom de la fonction","C’est le résultat renvoyé","C’est un paramètre qui reçoit une valeur lors de l’appel","C","Le nom de la fonction est prixTotal. Lors de l’appel prixTotal(3), le paramètre quantite reçoit 3.","FONCTION prixTotal(quantite)\n  RENVOYER 8 × quantite\nFIN FONCTION"],
    ["Fonctions","Qu’affiche ce programme ?","24 puis 26","24 uniquement","26 uniquement","C","La fonction renvoie 24 sans l’afficher. Le programme ajoute 2 à cette valeur et seule l’instruction AFFICHER produit un affichage.","FONCTION prixTotal(quantite)\n  RENVOYER 8 × quantite\nFIN FONCTION\n\nmontant ← prixTotal(3)\nAFFICHER montant + 2"]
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
      heading.textContent=(i+1)+' · '+d[0]+' — '+(answer==='NSP'?'Je ne sais pas':answer===d[5]?'Réponse juste':'À revoir');
      const question=document.createElement('div');
      promptBlock(question,d);
      const feedback=document.createElement('div');
      feedback.className='note';
      feedback.textContent=(answer===d[5]?'':('Votre réponse : '+(answer==='NSP'?'Je ne sais pas':d[2+choices.indexOf(answer)])+'\n'))+
        'Bonne réponse : '+d[2+choices.indexOf(d[5])]+'\n'+d[6];
      feedback.style.whiteSpace='pre-line';
      item.append(heading,question,feedback);
      panel.append(item);
    });
    $('details').replaceChildren(table,panel);
  }
  const $ = id => document.getElementById(id);
  const api = /^https:\/\//.test(window.QCM_API_URL || '') ? window.QCM_API_URL : '';
  const choices = ['A','B','C'];
  const answers = {};
  let current = 0, name = '', busy = false;
  $('mode').textContent = api
    ? 'Mode avec suivi enseignant : vos réponses seront transmises au serveur après confirmation.'
    : 'Mode découverte : aucun nom ni aucune réponse ne sont envoyés. Le suivi enseignant sera activé après configuration du serveur.';
  $('identity').classList.toggle('hidden', !api);
  function show(id) {
    for (const section of ['start','quiz','result']) $(section).classList.toggle('hidden', section !== id);
    window.scrollTo({top:0,behavior:'instant'});
  }
  function render() {
    const d = data[current], id = 'q'+String(current+1).padStart(2,'0');
    $('progress').textContent = 'Question '+(current+1)+' sur '+data.length;
    $('bar').style.width = ((current+1)/data.length*100)+'%';
    $('topic').textContent=d[0];
    promptBlock($('question'),d);
    $('options').replaceChildren();
    [...choices,'NSP'].forEach((value,i) => {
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
      if(name.length<3 || name.length>80){alert('Saisissez votre nom et votre prénom.');return;}
    }
    current=0;render();show('quiz');
  });
  $('prev').addEventListener('click',()=>{if(current>0){current--;render();}});
  $('next').addEventListener('click',async()=>{
    if(current<data.length-1){current++;render();return;}
    if(!api){
      const scores={},max={};
      data.forEach((d,i)=>{const id='q'+String(i+1).padStart(2,'0');max[d[0]]=(max[d[0]]||0)+1;scores[d[0]]=(scores[d[0]]||0)+Number((answers[id]||'NSP')===d[5]);});
      const total=Object.values(scores).reduce((a,b)=>a+b,0);
      $('status').textContent='Résultat indicatif : '+total+' / 20. Ce résultat n’a pas été transmis à votre enseignant.';
      const table=document.createElement('table');table.className='report';
      const h=document.createElement('tr');for(const t of ['Notion','Réponses justes']){const th=document.createElement('th');th.textContent=t;h.append(th);}table.append(h);
      Object.keys(max).forEach(cat=>{const tr=document.createElement('tr');for(const s of [cat,scores[cat]+' / '+max[cat]]){const td=document.createElement('td');td.textContent=s;tr.append(td);}table.append(tr);});
      review(table);show('result');return;
    }
    if(busy || !confirm('Envoyer vos réponses à l’enseignant ?'))return;
    busy=true;$('next').disabled=true;
    try{
      const payload={name,quiz:'algo-v1',website:'',answers:{}};
      data.forEach((d,i)=>{const id='q'+String(i+1).padStart(2,'0');payload.answers[id]=answers[id]||'NSP';});
      const response=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      const result=await response.json();
      if(!response.ok||!result.ok)throw new Error(result.error||'Échec de l’enregistrement');
      $('status').textContent='Merci ! Vos réponses ont été enregistrées. Référence : '+result.reference;
      $('details').textContent='Votre enseignant pourra consulter les résultats par notion.';
      show('result');
    }catch(error){alert('Enregistrement non confirmé : '+error.message+'\nVos réponses sont conservées sur cette page, vous pouvez réessayer.');}
    finally{busy=false;$('next').disabled=false;}
  });
})();