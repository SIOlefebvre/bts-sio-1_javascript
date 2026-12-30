'use strict';
(() => {
  // Les bonnes réponses ne servent qu'au mode d'entraînement local.
  // Lorsque l'API Alwaysdata est activée, le serveur calcule lui-même les résultats.
  const data = [
    ['Types','Dans un algorithme, quelle catégorie correspond à la valeur 25 ?', 'Booléen','Nombre','Texte','B'],
    ['Types','Quelle catégorie correspond à la valeur "25" (avec les guillemets) ?', 'Texte','Booléen','Nombre','A'],
    ['Types','Quelle catégorie correspond à la valeur VRAI ?', 'Texte','Nombre','Booléen','C'],
    ['Types','Parmi ces valeurs, laquelle représente un nombre décimal ?', 'FAUX','"3.5"','3.5','C'],
    ['Types','Quel est le type de la valeur "Grenoble" ?', 'Entier','Booléen','Chaîne de caractères','C'],
    ['Variables','On exécute : age ← 17 puis age ← 18. Quelle est la valeur finale de age ?', '17','18','35','B'],
    ['Variables','On exécute : prix ← 8 ; quantite ← 3 ; total ← prix × quantite. Quelle est la valeur de total ?', '83','11','24','C'],
    ['Variables','On exécute : compteur ← 4 ; compteur ← compteur + 1. Que vaut compteur ?', '5','1','4','A'],
    ['Conditions','SI age ≥ 18 ALORS afficher "majeur" SINON afficher "mineur". Que voit-on si age vaut 16 ?', 'majeur','mineur','aucun affichage','B'],
    ['Conditions','SI stock > 0 ALORS afficher "disponible" SINON afficher "épuisé". Que voit-on si stock vaut 0 ?', '0 disponible','disponible','épuisé','C'],
    ['Conditions','SI note ≥ 10 ALORS afficher "admis" SINON afficher "ajourné". Que voit-on si note vaut 10 ?', 'ajourné','aucun affichage','admis','C'],
    ['Conditions','Quelle condition signifie « l’âge est inférieur à 18 » ?', 'age > 18','age < 18','age = 18','B'],
    ['Boucles','POUR i DE 1 À 3 (bornes comprises), afficher i. Combien d’affichages ?', '4','2','3','C'],
    ['Boucles','POUR i DE 1 À 4 (bornes comprises), afficher i. Quelle est la dernière valeur affichée ?', '4','5','3','A'],
    ['Boucles','total ← 0 ; POUR i DE 1 À 3 : total ← total + i. Quelle est la valeur finale de total ?', '3','6','7','B'],
    ['Boucles','TANT QUE stock > 0 : stock ← stock - 1. Si stock vaut 2 au départ, combien de passages dans la boucle ?', '3','1','2','C'],
    ['Tableaux','On considère notes = [12, 15, 9] et une numérotation des cases à partir de 0. Quelle valeur contient notes[1] ?', '15','9','12','A'],
    ['Tableaux','On considère prenoms = ["Ana", "Léo", "Sam"]. Combien d’éléments contient ce tableau ?', '2','3','4','B'],
    ['Fonctions','Une fonction double(n) renvoie n × 2. Que renvoie double(4) ?', '2','4','8','C'],
    ['Fonctions','Une fonction addition(a, b) renvoie a + b. Que renvoie addition(3, 5) ?', '15','2','8','C']
  ];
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
    $('question').textContent=d[1];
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
      $('details').replaceChildren(table);show('result');return;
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