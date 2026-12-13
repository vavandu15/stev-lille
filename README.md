# STEV Lille — site RP

Site de présentation fictif / non officiel pour un projet de roleplay. Il ne représente pas la Ville de Lille.

## Contenu fourni
- Accueil vert et blanc, hiérarchie, missions, actualités, galerie et recrutement.
- Formulaire Google de candidature déjà relié.
- Page de connexion par e-mail + mot de passe via Supabase Auth.
- Route `/admin` protégée par vérification de session.
- Schéma SQL initial avec règles RLS pour les tables `posts` et `staff`.

## Lancer le site en local
1. Installe Node.js (version LTS).
2. Décompresse le projet puis ouvre un terminal dans son dossier.
3. Lance `npm install`.
4. Copie `.env.example` vers `.env.local`.
5. Crée un projet sur Supabase et renseigne l'URL et la clé anon dans `.env.local`.
6. Dans Supabase > SQL Editor, exécute `supabase/schema.sql`.
7. Dans Supabase Auth, crée toi-même le compte administrateur. Désactive les inscriptions publiques.
8. Lance `npm run dev`, puis ouvre `http://localhost:3000`.

## Connexion
La page `/connexion` utilise e-mail + mot de passe Supabase. Ne mets jamais le mot de passe dans le code ou dans un fichier partagé. N'envoie pas tes identifiants dans un chat. Utilise un mot de passe unique.

## Publication
Pour publier, importe le dossier dans un hébergeur compatible Next.js (par exemple Vercel), ajoute les deux variables d'environnement Supabase, puis configure le DNS du sous-domaine `stev-lille.galax-RP.fr` vers l'hébergeur.

## À terminer avant ouverture publique
- Le tableau de bord est un squelette sécurisé de connexion, pas encore un éditeur complet : brancher les formulaires CRUD aux tables `posts` et `staff`.
- Ajouter les photos réelles dans le stockage Supabase et remplacer les visuels temporaires.
- Ajouter des pages de gestion de la galerie et des actualités.
- Vérifier les règles d'accès et les réglages Auth avant déploiement.
- Remplacer les contenus provisoires par les informations validées du serveur RP.

## Personnalisation des photos
Les portraits et images de la page d'accueil sont actuellement des emplacements graphiques. Les images pourront être ajoutées dans Supabase Storage puis liées aux fiches du personnel et aux publications.
