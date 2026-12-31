# Pack Script YouTube & Shorts — France (`Factur-X` EN 16931 + Make.com)

> **Statut :** Prêt pour voix off TTS neurale (`fr-FR`) & montage faceless.  
> **Divulgation obligatoire :** `#Publicité` (Conformité Loi Influenceurs / transparence affiliation).

---

## Métadonnées SEO (YouTube)

- **Titre principal (FR) :** Factur-X 2026 : Automatiser le contrôle SIREN & TVA (EN 16931) avec Make.com (Blueprint Gratuit)
- **Titre alternatif :** Fini les factures rejetées ! Extraire et vérifier le XML Factur-X en 2 minutes
- **Texte miniature :** `PDF/A-3 ➔ XML` | `SIREN / TVA OK ?`
- **Mots-clés :** `Factur-X`, `EN 16931`, `facturation électronique France`, `Make.com`, `SIREN`, `TVA intracommunautaire`, `automatisation comptable`, `PDF/A-3`

### Liens & Divulgation (Description + Commentaire épinglé)

```text
#Publicité — Certains liens ci-dessous sont des liens d'affiliation : si vous créez un compte via ces liens, je peux percevoir une commission sans aucun surcoût pour vous.

▶ Créer un compte Make.com (hébergement UE disponible) : https://www.make.com/en/register?pc=iberiatools
▶ Formulaire de signalement / collecte fournisseurs (Tally — lien optionnel à venir)
▶ Télécharger le Blueprint JSON gratuit (GitHub) : https://github.com/IberiaTools/eu-einvoice-make-blueprints
```

### Chapitres (Timestamps)

- `00:00` — Pourquoi vos factures PDF classiques vont bloquer (PDF/A-3 vs XML EN 16931)
- `00:35` — Architecture du scénario Make.com (Email → Extracteur XML → Routeur SIREN/TVA)
- `01:25` — Règles de validation regex SIREN (9 chiffres) et TVA FR
- `02:15` — Archivage Google Drive + Registre Sheets & alertes Slack en cas d'erreur
- `02:45` — Comment importer le blueprint `.json` en 30 secondes

---

## Script Short / Reel (60 secondes — ~145 mots)

**[00:00 - 00:08 | Hook visuel : PDF rejeté sur fond rouge → icône XML verte]**  
« En France, un simple PDF ne suffit plus : sans le fichier XML **EN 16931** embarqué dans un **Factur-X**, votre facture fournisseur peut bloquer toute la chaîne comptable. »

**[00:08 - 00:25 | Visuel : Schéma Make.com modules 1 à 4]**  
« Voici comment vérifier chaque facture reçue automatiquement, sans code. Dès qu'un e-mail arrive avec un PDF/A-3, Make.com extrait le XML `factur-x.xml`, lit le montant TTC, le **SIREN** à neuf chiffres et le numéro de **TVA intracommunautaire**. »

**[00:25 - 00:45 | Visuel : Routeur 2 branches vert / rouge]**  
« Ensuite, le routeur décide en une seconde. Si le SIREN et la TVA FR sont valides : ajout automatique dans le registre Google Sheets et archivage du PDF sur Google Drive. S'il manque un champ : alerte immédiate sur Slack et e-mail prêt pour le fournisseur. »

**[00:45 - 01:00 | CTA + Divulgation]**  
« Le blueprint JSON complet est gratuit sur GitHub, et le lien Make.com est en description (`#Publicité`). Abonne-toi pour les modèles Pologne KSeF et Roumanie e-Factura. »

---

## Script Tutoriel YouTube Faceless (3 minutes — ~430 mots)

### [00:00 - 00:35] Introduction — Le piège du PDF simple face à Factur-X
« Bienvenue sur la chaîne. Avec la généralisation de la facturation électronique en France, recevoir une facture au format PDF standard sans données structurées devient un vrai goulot d'étranglement pour les TPE, PME et cabinets comptables. Le format **Factur-X** repose sur un fichier PDF/A-3 qui contient un fichier XML caché conforme à la norme européenne **EN 16931**. Aujourd'hui, je vous montre comment automatiser la réception, l'extraction XML et le contrôle du **SIREN** et de la **TVA** avec **Make.com**. Le lien pour tester Make et importer notre modèle JSON est en description — précision transparente, il s'agit d'un lien d'affiliation (`#Publicité`). »

### [00:35 - 01:25] Étape 1 : Surveiller la boîte mail et extraire le `factur-x.xml`
« Regardons l'écran du scénario `fr-facturx-pdf-xml-router.json`.  
Le module 1 écoute votre boîte de réception sur les nouveaux e-mails entrants contenant une pièce jointe PDF.  
Le module 2 est un module HTTP POST qui envoie la pièce jointe PDF/A-3 à votre service ou microservice d'extraction Factur-X pour récupérer uniquement le flux XML `CrossIndustryInvoice`.  
Le module 3 utilise l'outil natif **XML > Parse XML** de Make.com pour transformer ce document CII en champs exploitables, sans écrire une seule ligne de script côté Make.  
Enfin, le module 4 `Set Variables` nettoie les espaces et caractères parasites afin d'isoler le numéro de facture, le SIREN émetteur, la TVA intracommunautaire, la date d'émission et le total TTC. »

### [01:25 - 02:15] Étape 2 : Le Routeur de conformité SIREN & TVA FR
« C'est ici que vous gagnez des heures chaque semaine. Le module 5 est un **Router** à deux branches :  
- **Branche haute (Conforme) :** Un filtre vérifie simultanément trois conditions : le SIREN correspond exactement à 9 chiffres (`^\d{9}$`), la TVA correspond au format français (`^FR[A-Z0-9]{2}\d{9}$`), et le numéro de facture existe. Si tout est bon, Make ajoute une ligne dans votre registre Google Sheets et archive le PDF/A-3 dans votre dossier Google Drive avec un nom normalisé.  
- **Branche basse (Anomalie) :** Dès qu'une de ces conditions échoue, Make envoie un message détaillé sur Slack pour prévenir l'équipe comptable, suivi d'un e-mail d'alerte indiquant exactement quel champ manque. Vous pouvez même joindre un formulaire Tally *(lien optionnel à venir)* pour que le fournisseur renvoie sa facture corrigée. »

### [02:15 - 03:00] Étape 3 : Importer le Blueprint en 30 secondes
« Pour l'installer chez vous : ouvrez votre espace Make.com via le lien en description (`#Publicité`), créez un nouveau scénario, cliquez sur les trois points en bas puis **Import Blueprint**, et sélectionnez `fr-facturx-pdf-xml-router.json`. Connectez votre messagerie, votre Google Sheets, votre Google Drive et votre Slack — aucune clé API n'est stockée dans le fichier.  
Le dépôt GitHub complet avec les blueprints France, Pologne et Roumanie est dans le commentaire épinglé. À très vite dans la prochaine vidéo ! »
