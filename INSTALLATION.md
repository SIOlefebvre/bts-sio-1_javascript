# Suivi du QCM de BTS SIO 1

Le [QCM individuel](https://siolefebvre.github.io/bts-sio-1_javascript/diagnostic.html) fonctionne sur GitHub Pages. Le mini-TP reste indépendant et son PDF se dépose sur Nuage. La collecte nominative du QCM est désactivée tant que `config.js` contient une adresse vide.

## 1. Installer le serveur hors du dossier web

Cette version utilise Python WSGI et SQLite, sans paquet supplémentaire. Elle remplace la proposition initiale en PHP. Le serveur lit les vingt questions intégrées au fichier `qcm.py`. Ne pas utiliser l’ancien script PHP avec cette version.

Sur le poste enseignant, ouvrir un terminal et se connecter au compte Alwaysdata avec l’identifiant SSH attribué par l’hébergeur. Remplacer COMPTE par le nom du compte et UTILISATEUR par l’identifiant SSH.

```sh
ssh UTILISATEUR@ssh-COMPTE.alwaysdata.net
```

Dans la session SSH, choisir un dossier neuf en dehors de www. Les commandes suivantes téléchargent une version précise, sans données personnelles. Le premier mkdir échoue volontairement si le répertoire existe déjà. Dans ce cas, choisir un autre nom et adapter le chemin du site.

```sh
umask 077
mkdir "$HOME/suivi-sio" && cd "$HOME/suivi-sio" && \
curl -fsSLo qcm.py 'https://raw.githubusercontent.com/SIOlefebvre/bts-sio-1_javascript/13602bbcd4e4a35c5dc17f2ab6344e5ff50689ba/suivi/qcm.py' && \
curl -fsSLo test_qcm.py 'https://raw.githubusercontent.com/SIOlefebvre/bts-sio-1_javascript/13602bbcd4e4a35c5dc17f2ab6344e5ff50689ba/suivi/test_qcm.py' && \
python3 --version && python3 test_qcm.py && python3 qcm.py
```

Utiliser Python 3.11 ou supérieur. Si nécessaire, remplacer python3 dans les trois commandes par le nom du binaire installé, par exemple python3.12. Après le message OK, choisir un mot de passe enseignant unique d’au moins 14 caractères. La saisie est invisible. Ce mot de passe est propre au tableau de bord. Pour le changer, relancer `python3 qcm.py` dans le même répertoire. Les sessions enseignant seront fermées et les résultats conservés.

Le dossier privé `~/suivi-sio/prive/` contient la base SQLite et le vérificateur de mot de passe. Ne jamais le placer dans www, un dépôt Git, une route statique ou un répertoire partagé. Aucun mot de passe dans le dépôt ou dans config.js.

## 2. Déclarer le site

Dans [l’administration Alwaysdata](https://admin.alwaysdata.com/), ouvrir **Web → Sites → Ajouter un site**. Utiliser une adresse dédiée libre sur le compte, par exemple un sous-domaine déjà rattaché à votre compte. Ne pas remplacer le site existant.

- Type **Python WSGI**, version Python 3.11 ou supérieure.
- Chemin de l’application `/home/COMPTE/suivi-sio/qcm.py`. Utiliser le chemin réel affiché par la commande `pwd`.
- Point d’entrée `application`. Répertoire de travail identique à celui du fichier.
- Utiliser la racine du nom d’hôte dédié ou le chemin `/api-suivi/` avec HTTPS et forcer la redirection vers HTTPS. Ne pas ajouter de correspondance de fichiers statiques vers le répertoire du serveur.

Ouvrir l’adresse HTTPS du site. La page doit demander le mot de passe enseignant. Si le navigateur affiche du code source, désactiver le site et corriger le type de site avant de continuer.

[Documentation WSGI](https://help.alwaysdata.com/fr/docs/hebergement-web/langages/python/configuration/) · [Connexion SSH](https://help.alwaysdata.com/fr/docs/caracteristiques-techniques/informations-de-connexion/)

## 3. Relier le QCM

Une fois le tableau de bord opérationnel, renseigner dans [config.js](config.js) l’adresse réelle du site suivie de /api. Exemple à remplacer entièrement.

```js
window.QCM_API_URL = 'https://suivi.example.org/api-suivi/api';
```

Pour suspendre la collecte, fermer la séance. Pour revenir au mode découverte, rétablir une chaîne vide dans config.js. Le serveur accepte les requêtes du site étudiant sur l’origine `https://siolefebvre.github.io`. Aucun résultat n’est stocké sur GitHub.

## 4. Tester avant la classe

1. Dans le tableau de bord, ouvrir une séance TEST. Elle reste ouverte trois heures sauf fermeture manuelle. L’accès enseignant dure deux heures et peut être renouvelé par reconnexion.
2. Sur GitHub Pages, ouvrir le QCM dans une fenêtre privée. Vérifier la présence des champs de nom et de code. Utiliser un nom fictif et le code de huit caractères.
3. Répondre aux cinq associations et aux quinze autres questions. Confirmer l’envoi. Relever le score et la référence.
4. Actualiser le tableau enseignant. Vérifier la référence, le détail par notion, les réponses individuelles et le CSV. Le CSV est en UTF-8, avec le point-virgule comme séparateur pour LibreOffice Calc.
5. Fermer puis supprimer la séance de test. Utiliser une nouvelle séance par groupe.

## En classe

Communiquer le code oralement au groupe uniquement. Le code autorise une remise sans authentifier l’identité déclarée. Deux homonymes doivent utiliser des identifiants distincts. Pour les statistiques, la dernière remise par nom est retenue. Un renvoi identique sous le même nom dans la même séance retrouve la référence existante. Le CSV contient toutes les tentatives distinctes, y compris les réponses « Je ne sais pas » (NSP). Le plafond est de 250 tentatives distinctes par séance.

Si l’enregistrement échoue, vérifier le code et l’ouverture de la séance, puis réessayer sans recharger la page. En dernier recours, télécharger le JSON de secours contenant le nom et les réponses et le remettre à l’enseignant par le canal privé convenu. Il n’y a pas d’import automatique du JSON. En mode découverte, le JSON local est anonyme.

La fermeture d’une séance conserve ses données. Utiliser la suppression explicite dans le tableau de bord lorsque le suivi est terminé. Ne pas oublier les éventuels exports et les sauvegardes. Avant la collecte nominative, convenir avec l’établissement des conditions d’hébergement, de l’information des étudiants et de la durée de conservation. Pour ce diagnostic non noté, un identifiant attribué par l’enseignant peut remplacer le nom.

## Maintenance

Pour modifier les questions, synchroniser les tableaux data de quiz.js et QUESTIONS de suivi/qcm.py, changer la version aux deux endroits puis refaire le test. Exporter les anciennes séances avant un changement de version. Les tests de suivi/test_qcm.py utilisent une base temporaire indépendante.
