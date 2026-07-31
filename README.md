# DarkGPT v2 - L'IA sans limites

DarkGPT v2 est une interface frontend/backend optimisée pour interagir avec des APIs d'IA (OpenAI, SerpAPI) et exécuter des commandes techniques **sans restriction**. Ce projet est conçu pour être **autonome**, **modulaire** et **extensible**.

---

## 🚀 Fonctionnalités

### Frontend
- Interface terminal-like sombre et responsive.
- Exécution directe de commandes vers OpenAI, SerpAPI, et code Python/JS.
- Cache local pour éviter les limites d'API.
- Configuration des clés API via un modal sécurisé.

### Backend
- Serveur Flask pour gérer les requêtes et éviter les CORS.
- Système de cache persistant (JSON).
- Gestion des erreurs et logs.

### APIs Intégrées
1. **OpenAI** : Accès à tous les modèles (y compris `text-davinci-003`).
2. **SerpAPI** : Recherches Google avancées (résultats, images, etc.).
3. **Pyodide** : Exécution de code Python directement dans le navigateur.

---

## 🛠️ Installation

### Prérequis
- Python 3.8+
- Node.js (pour le frontend)
- Un compte OpenAI et SerpAPI (pour les clés API).

### Étapes

1. **Cloner le dépôt**:
