# SmartCam Security

## 1. Présentation du projet

**SmartCam Security** est une application web de surveillance vidéo permettant de gérer et de superviser des caméras de sécurité à partir d'une interface centralisée.

L'application est développée avec React et Vite. Elle propose une interface moderne, intuitive et responsive pour faciliter la gestion des équipements de surveillance.

La première version du projet se concentre sur la gestion des caméras, le tableau de bord, les enregistrements et les paramètres de l'application.

## 2. Objectifs du projet

- Développer une interface web de surveillance.
- Centraliser la gestion des caméras.
- Afficher l'état de connexion des caméras.
- Préparer la visualisation des flux vidéo.
- Organiser les enregistrements vidéo.
- Préparer l'intégration de fonctionnalités intelligentes.
- Proposer une interface adaptée aux ordinateurs et aux appareils mobiles.

## 3. Technologies utilisées

| Technologie | Rôle |
|---|---|
| React.js | Développement de l'interface |
| Vite | Outil de développement |
| JavaScript | Logique de l'application |
| CSS3 | Design et responsive |
| Lucide React | Icônes |
| HTML5 | Structure de l'application |

## 4. Architecture du projet

```text
smartcam-security/
│
├── public/
│   └── camera-placeholder.svg
│
├── src/
│   │
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Header.jsx
│   │   └── CameraPlayer.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Cameras.jsx
│   │   ├── Recordings.jsx
│   │   └── Settings.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── package.json
├── package-lock.json
├── index.html
└── README.md
```

## 5. Fonctionnalités développées

### 5.1 Dashboard

Le tableau de bord constitue la page principale de l'application.

Il permet de présenter :
- Le nombre de caméras enregistrées.
- L'état des caméras.
- Les informations générales de surveillance.
- Un accès rapide aux fonctionnalités.

### 5.2 Gestion des caméras

Cette section permet de :
- Consulter la liste des caméras.
- Ajouter une caméra.
- Enregistrer le nom et le modèle de la caméra.
- Consulter son état de connexion.
- Supprimer une caméra.

### 5.3 Recordings

Cette section est destinée à la gestion des enregistrements vidéo.

Elle constitue l'espace prévu pour consulter et organiser les vidéos de surveillance.

### 5.4 Settings

Cette section permet de regrouper les paramètres généraux de l'application.

### 5.5 Interface responsive

L'application dispose d'une interface adaptable :
- Ordinateur.
- Tablette.
- Smartphone.

## 6. État de connexion de la caméra

La caméra utilisée dans le projet est :

**Modèle :** PTZB196112VCOUT

**Type de connexion :** Unknown

La communication réelle avec la caméra n'est pas encore intégrée dans cette première version.

L'interface affiche donc un état de démonstration et ne garantit pas la disponibilité du flux vidéo.

## 7. Installation du projet

### Prérequis

- Node.js
- npm
- Visual Studio Code
- Navigateur web moderne

### Étape 1 : Ouvrir le projet

```bash
cd smartcam-security
```

### Étape 2 : Installer les dépendances

```bash
npm install
```

### Étape 3 : Démarrer l'application

```bash
npm run dev
```

### Étape 4 : Accéder à l'application

Ouvrir dans le navigateur :

```text
http://localhost:5173
```

### Étape 5 : Construire la version de production

```bash
npm run build
```

## 8. Commandes disponibles

| Commande | Description |
|---|---|
| npm install | Installation des dépendances |
| npm run dev | Démarrage du serveur de développement |
| npm run build | Compilation du projet |
| npm run preview | Prévisualisation de la version compilée |

## 9. Évolutions futures

Les prochaines versions de SmartCam Security auront pour objectif d'intégrer :

- Connexion réelle aux caméras IP.
- Visualisation vidéo en direct.
- Gestion des flux RTSP et ONVIF selon la compatibilité des équipements.
- Intégration d'une intelligence artificielle.
- Détection automatique des personnes.
- Création de fiches descriptives de détection.
- Capture automatique des images.
- Historique des événements.
- Système de notifications.
- Gestion des alertes de sécurité.

## 10. Conclusion

SmartCam Security constitue une première étape dans le développement d'une plateforme intelligente de vidéosurveillance.

Cette première version met en place l'interface web et l'organisation des différentes fonctionnalités. Elle servira de base pour les prochaines étapes, notamment l'intégration du backend, la connexion réelle aux caméras et le développement du moteur d'intelligence artificielle.

---

**Projet : SmartCam Security**

**Version : 1.0.0**

**Type : Application Web de vidéosurveillance**
