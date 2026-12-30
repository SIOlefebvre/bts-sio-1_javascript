# Mise en service du site JavaScript

Adresse cible : https://siolefebvre.github.io/bts-sio-1_javascript/

## Pages
- index.html : accueil et liens.
- diagnostic.html + quiz.js : diagnostic d'algorithmique, 20 questions.
- nuxy.html : accès à Nuxy et guide officiel.

## Résultats
Par défaut, config.js contient une URL de serveur vide : les élèves font le QCM en mode démonstration **sans saisie de nom, sans envoi et sans conservation des réponses**. Un résultat indicatif s'affiche dans leur navigateur.

Pour activer l'enregistrement :
1. Installer les scripts PHP Alwaysdata du paquet « QCM diagnostic algorithmique BTS SIO » sur un site HTTPS.
2. Conserver le répertoire `private/` et les résultats **hors de la racine publique**.
3. Configurer le mot de passe enseignant par hachage et l'origine `https://siolefebvre.github.io`.
4. Dans `config.js`, renseigner l'URL HTTPS de `api.php` :
   `window.QCM_API_URL = 'https://VOTRE-DOMAINE-ALWAYSDATA/api.php';`
5. Tester avec une identité fictive et vérifier les résultats dans `enseignant.php`.

Attention : le corrigé et l'ordre des questions doivent être identiques sur les deux composants. **Ne jamais versionner des noms, scores, identifiants, mots de passe ou fichiers JSON d'élèves dans ce dépôt public.**

Le diagnostic est une activité pédagogique non notée. Faire valider les modalités de collecte et la durée de conservation avant usage nominatif sur un hébergement personnel.
