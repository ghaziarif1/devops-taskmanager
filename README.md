# 🚀 DevOps Task Manager

<p align="center">
  <strong>Projet semestriel — Master DevOps & Cloud Computing</strong><br>
  ISET Tozeur | Année universitaire 2026–2027
</p>

<p align="center">
  <strong>Réalisé par Ghazi Arif</strong> — Travail individuel
</p>

<p align="center">
  <a href="https://github.com/ghaziarif1/devops-taskmanager/actions/workflows/auth-service-ci.yml">
    <img src="https://github.com/ghaziarif1/devops-taskmanager/actions/workflows/auth-service-ci.yml/badge.svg" alt="Auth Service CI">
  </a>
  <a href="https://github.com/ghaziarif1/devops-taskmanager/actions/workflows/task-service-ci.yml">
    <img src="https://github.com/ghaziarif1/devops-taskmanager/actions/workflows/task-service-ci.yml/badge.svg" alt="Task Service CI">
  </a>
  <a href="https://github.com/ghaziarif1/devops-taskmanager/actions/workflows/notification-service-ci.yml">
    <img src="https://github.com/ghaziarif1/devops-taskmanager/actions/workflows/notification-service-ci.yml/badge.svg" alt="Notification Service CI">
  </a>
  <img src="https://img.shields.io/badge/Architecture-Microservices-blueviolet?style=flat" alt="Microservices">
  <img src="https://img.shields.io/badge/DevOps-Automation-2496ED?style=flat&logo=docker&logoColor=white" alt="DevOps">
  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT License">
  </a>
</p>

---

## 📌 Présentation du projet

**DevOps Task Manager** est une application web de gestion de tâches et de projets reposant sur une architecture **Microservices**.

Ce projet semestriel, réalisé dans le cadre du Master DevOps & Cloud Computing à l'ISET Tozeur, a pour objectif de mettre en pratique les principes et les outils modernes de l'ingénierie DevOps.

Au-delà des fonctionnalités applicatives, le projet met l'accent sur la mise en place d'une **chaîne DevOps complète, automatisée et sécurisée**, couvrant l'ensemble du cycle de vie logiciel :

- Gestion de projet selon la méthodologie Agile Scrum.
- Gestion du code source et collaboration avec Git et GitHub.
- Intégration continue (CI) avec GitHub Actions.
- Tests automatisés et contrôle de la qualité du code.
- Conteneurisation des applications avec Docker.
- Analyse des vulnérabilités avec Trivy.
- Orchestration des conteneurs avec Kubernetes.
- Déploiement continu selon l'approche GitOps avec ArgoCD.
- Supervision et monitoring avec Prometheus et Grafana.

## 🏗️ Architecture Microservices

L'application repose sur trois microservices indépendants. Chaque service possède une responsabilité métier spécifique et utilise sa propre base de données.

| Microservice | Port | Responsabilités | Base de données |
|---|:---:|---|---|
| 🔐 **Auth Service** | `3001` | Authentification JWT et gestion des utilisateurs | PostgreSQL (`auth_db`) |
| 📋 **Task Service** | `3002` | Gestion des tâches, projets et assignations | PostgreSQL (`task_db`) |
| 🔔 **Notification Service** | `3003` | Gestion des notifications et des événements | MongoDB (`notification_db`) |

### Architecture globale

```mermaid
flowchart LR
    Client["🌐 Client Web"]

    Client --> Gateway["Ingress / API Gateway"]

    Gateway --> Auth["🔐 Auth Service<br/>Port 3001"]
    Gateway --> Task["📋 Task Service<br/>Port 3002"]
    Gateway --> Notification["🔔 Notification Service<br/>Port 3003"]

    Auth --> AuthDB[("PostgreSQL<br/>auth_db")]
    Task --> TaskDB[("PostgreSQL<br/>task_db")]

    Task -.->|"Events"| Notification
    Notification --> MongoDB[("MongoDB<br/>notification_db")]

    style Client fill:#2563eb,color:#fff
    style Gateway fill:#7c3aed,color:#fff
    style Auth fill:#0891b2,color:#fff
    style Task fill:#0891b2,color:#fff
    style Notification fill:#0891b2,color:#fff
```

### Principes architecturaux

- **Indépendance :** chaque microservice peut être développé, testé et déployé indépendamment.
- **Séparation des responsabilités :** chaque service possède son propre domaine fonctionnel.
- **Isolation des données :** chaque microservice dispose de sa propre base de données.
- **Communication :** les services communiquent à travers des interfaces et des événements.
- **Scalabilité :** possibilité de faire évoluer indépendamment les différents composants.

---

## 🛠️ Stack technique et outils DevOps

Le projet s'appuie sur un ensemble d'outils couvrant les différentes étapes du cycle DevOps.

| Domaine | Technologies et outils |
|---|---|
| Gestion de projet | Jira, Agile Scrum |
| Gestion du code source | Git, GitHub |
| Intégration continue | GitHub Actions |
| Backend | Node.js, Express.js |
| Bases de données | PostgreSQL, MongoDB |
| Conteneurisation | Docker, Docker Compose |
| Sécurité | Trivy |
| Orchestration | Kubernetes |
| GitOps | ArgoCD |
| Monitoring | Prometheus, Grafana |
| Documentation | Markdown, Mermaid |

### Technologies principales

<p>
  <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" alt="Git">
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white" alt="GitHub Actions">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white" alt="Kubernetes">
</p>
<p>
  <img src="https://img.shields.io/badge/ArgoCD-EF7B4D?style=for-the-badge&logo=argo&logoColor=white" alt="ArgoCD">
  <img src="https://img.shields.io/badge/Trivy-1904DA?style=for-the-badge&logo=aqua&logoColor=white" alt="Trivy">
  <img src="https://img.shields.io/badge/Prometheus-E6522C?style=for-the-badge&logo=prometheus&logoColor=white" alt="Prometheus">
  <img src="https://img.shields.io/badge/Grafana-F46800?style=for-the-badge&logo=grafana&logoColor=white" alt="Grafana">
</p>
<p>
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
</p>
<p>
  <img src="https://img.shields.io/badge/Jira-0052CC?style=for-the-badge&logo=jira&logoColor=white" alt="Jira">
</p>

---

## 📁 Structure du dépôt

```text
devops-taskmanager/
│
├── .github/
│   └── workflows/
│       ├── auth-service-ci.yml
│       ├── task-service-ci.yml
│       └── notification-service-ci.yml
│
├── services/
│   ├── auth-service/
│   ├── task-service/
│   └── notification-service/
│
├── k8s/
│   ├── deployments/
│   ├── services/
│   ├── ingress/
│   └── config/
│
├── argocd/
│   └── applications/
│
├── monitoring/
│   ├── prometheus/
│   └── grafana/
│
├── docs/
│   ├── architecture.md
│   ├── pipeline.md
│   └── daily-log.md
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

> **Remarque :** cette arborescence présente l'organisation cible du projet. Les dossiers et fichiers doivent correspondre à la structure réellement présente dans le dépôt.

---

## ⚙️ Installation et démarrage local

### 1. Prérequis

Avant de lancer le projet, assurez-vous de disposer des outils suivants :

| Outil | Utilisation |
|---|---|
| Git | Gestion du code source |
| Docker | Conteneurisation |
| Docker Compose | Orchestration locale |
| Node.js et npm | Développement et tests des microservices |

Liens utiles :

- [Installer Git](https://git-scm.com/downloads)
- [Installer Docker](https://docs.docker.com/get-docker/)
- [Documentation Docker Compose](https://docs.docker.com/compose/)

### 2. Cloner le dépôt

```bash
git clone https://github.com/ghaziarif1/devops-taskmanager.git
```

```bash
cd devops-taskmanager
```

### 3. Configurer les variables d'environnement

Configurer les variables nécessaires à chaque microservice selon les fichiers `.env.example` disponibles.

Exemples de variables à prévoir :

```env
# Auth Service
PORT=3001
DATABASE_URL=postgresql://user:password@auth-db:5432/auth_db
JWT_SECRET=your_secret_key

# Task Service
PORT=3002
DATABASE_URL=postgresql://user:password@task-db:5432/task_db

# Notification Service
PORT=3003
MONGODB_URI=mongodb://notification-db:27017/notification_db
```

> ⚠️ Les valeurs ci-dessus sont des exemples de configuration. Utilisez les noms de variables et les paramètres réellement définis dans le code source. Ne publiez jamais de secrets ou de mots de passe réels sur GitHub.

### 4. Lancer l'application

Depuis la racine du projet :

```bash
docker compose up --build -d
```

### 5. Vérifier les conteneurs

```bash
docker compose ps
```

Consulter les logs :

```bash
docker compose logs -f
```

### 6. Accéder aux microservices

| Service | URL locale |
|---|---|
| Auth Service | http://localhost:3001 |
| Task Service | http://localhost:3002 |
| Notification Service | http://localhost:3003 |

Les endpoints disponibles dépendent des routes effectivement implémentées dans chaque microservice.

### 7. Arrêter l'application

```bash
docker compose down
```

Pour supprimer également les volumes persistants :

```bash
docker compose down -v
```

> ⚠️ Cette dernière commande supprime les données stockées dans les volumes Docker.

---

## 🔄 Pipeline DevOps — CI/CD

L'un des objectifs majeurs du projet est l'automatisation du cycle de développement et de déploiement.

### Workflow global

```mermaid
flowchart TD
    A["📝 Jira<br/>Agile Scrum"] --> B["💻 Développement<br/>Git & GitHub"]
    B --> C["🔀 Pull Request"]
    C --> D["⚙️ GitHub Actions"]
    D --> E["🧪 Tests automatisés"]
    E --> F["🐳 Docker Build"]
    F --> G["🔒 Scan Trivy"]
    G --> H["📦 Docker Registry"]
    H --> I["☸️ Kubernetes"]
    I --> J["🚀 ArgoCD GitOps"]
    J --> K["📊 Prometheus & Grafana"]

    style A fill:#0052CC,color:#fff
    style D fill:#2088FF,color:#fff
    style G fill:#1904DA,color:#fff
    style I fill:#326CE5,color:#fff
    style J fill:#EF7B4D,color:#fff
    style K fill:#E6522C,color:#fff
```

### Étapes du processus

| Étape | Outil | Description |
|---|---|---|
| 01 — Planification | Jira | Gestion des User Stories, du Product Backlog et des Sprints. |
| 02 — Développement | Git / GitHub | Gestion du code source et des branches `feature/*`. |
| 03 — Code Review | GitHub Pull Requests | Vérification et validation des modifications. |
| 04 — CI | GitHub Actions | Exécution automatique des pipelines pour chaque microservice. |
| 05 — Tests | npm / Jest | Exécution des tests automatisés. |
| 06 — Build | Docker | Construction des images Docker. |
| 07 — Sécurité | Trivy | Analyse des vulnérabilités des images et dépendances. |
| 08 — Registry | Docker Hub | Publication des images validées. |
| 09 — Déploiement | Kubernetes | Orchestration et exécution des microservices. |
| 10 — GitOps | ArgoCD | Synchronisation de l'état du cluster avec le dépôt Git. |
| 11 — Monitoring | Prometheus / Grafana | Collecte, visualisation et suivi des métriques. |

### GitHub Actions

Le projet dispose de trois workflows CI indépendants :

- **Auth Service CI** : pipeline d'intégration continue du service d'authentification.
- **Task Service CI** : pipeline d'intégration continue du service de gestion des tâches.
- **Notification Service CI** : pipeline d'intégration continue du service de notifications.

Chaque workflow permet d'automatiser les contrôles associés à son microservice.

[Consulter les workflows GitHub Actions](https://github.com/ghaziarif1/devops-taskmanager/actions)

---

## 🔐 Sécurité DevSecOps

La sécurité est intégrée directement dans le cycle de développement.

Les principaux mécanismes prévus sont :

- Analyse des images Docker avec **Trivy**.
- Détection des vulnérabilités des dépendances.
- Gestion sécurisée des variables d'environnement.
- Utilisation des secrets GitHub Actions.
- Vérification de la qualité du code.
- Contrôle des images avant leur publication.
- Isolation des services et des bases de données.

L'objectif est d'intégrer les pratiques de sécurité le plus tôt possible dans le processus de développement (*Shift Left Security*).

---

## ☸️ Orchestration et GitOps

Le déploiement de l'application repose sur Kubernetes et ArgoCD.

### Kubernetes

Kubernetes assure :

- Le déploiement des microservices.
- La gestion des Pods et des Services.
- La configuration des variables d'environnement.
- La gestion des ressources applicatives.
- La possibilité de mettre en place le scaling horizontal.
- L'exposition des services via Ingress.

### ArgoCD

ArgoCD applique l'approche GitOps en utilisant le dépôt Git comme source de vérité pour l'état souhaité de l'infrastructure applicative.

Les modifications des manifests Kubernetes peuvent ainsi être synchronisées avec le cluster.

---

## 📊 Monitoring et observabilité

La supervision repose sur deux outils complémentaires :

| Outil | Fonctionnalité |
|---|---|
| Prometheus | Collecte et stockage des métriques. |
| Grafana | Visualisation des métriques et création de dashboards. |

Cette combinaison permet notamment de suivre :

- L'état des microservices.
- La disponibilité des applications.
- L'utilisation des ressources.
- Les performances des composants.
- Les éventuelles anomalies.

---

## 📚 Documentation technique

La documentation complémentaire du projet est organisée dans le dossier [`docs/`](docs/).

| Document | Description |
|---|---|
| [Architecture détaillée](docs/architecture.md) | Présentation de l'architecture et des composants. |
| [Pipeline CI/CD](docs/pipeline.md) | Explication des workflows et des étapes d'automatisation. |
| [Journal de bord](docs/daily-log.md) | Suivi de l'avancement et des travaux réalisés. |

---

## 🎯 Objectifs pédagogiques

Ce projet permet de développer et de consolider les compétences suivantes :

- Conception et développement d'une architecture Microservices.
- Mise en œuvre des pratiques Agile et Scrum.
- Automatisation des pipelines CI/CD.
- Conteneurisation et orchestration des applications.
- Intégration des pratiques DevSecOps.
- Mise en œuvre d'une stratégie de déploiement GitOps.
- Supervision et observabilité des infrastructures.
- Documentation et gestion d'un projet informatique.

---

## 👨‍💻 Auteur

<p align="center">
  <strong>Ghazi Arif</strong><br>
  Étudiant en Master DevOps & Cloud Computing<br>
  Institut Supérieur des Études Technologiques de Tozeur (ISET Tozeur)
</p>

<p align="center">
  <a href="https://github.com/ghaziarif1">
    <img src="https://img.shields.io/badge/GitHub-ghaziarif1-181717?style=for-the-badge&logo=github" alt="GitHub">
  </a>
  <a href="mailto:ghaziarif2003@gmail.com">
    <img src="https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email">
  </a>
</p>

---

<p align="center">
  <strong>🚀 DevOps Task Manager</strong><br>
  <i>Projet semestriel — Master DevOps & Cloud Computing</i><br>
  Année universitaire 2026–2027<br><br>
  <i>Automate. Secure. Deploy. Monitor.</i>
</p>