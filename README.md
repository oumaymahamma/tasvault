# 🌱 TaskVault

Une application fullstack de gestion de tâches personnelles construite avec Next.js, TypeScript, MongoDB et NextAuth.js.

## ✨ Fonctionnalités

- 🔐 **Authentification sécurisée** - Inscription, connexion, déconnexion
- 📝 **Gestion de tâches** - Ajouter, afficher, marquer comme terminé, supprimer
- 👤 **Tâches personnelles** - Chaque utilisateur voit uniquement ses propres tâches
- 📊 **Dashboard** - Interface claire avec statistiques
- 🎨 **Design responsive** - Compatible desktop et mobile
- ✅ **Validation** - Formulaires contrôlés avec React Hook Form + Zod

## 🛠️ Stack technique

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, NextAuth.js
- **Base de données**: MongoDB Atlas avec Mongoose
- **Validation**: React Hook Form + Zod
- **Authentification**: NextAuth.js (credentials)

## 🚀 Installation

### Prérequis

- Node.js 18+ 
- npm ou yarn
- Compte MongoDB Atlas

### Étapes d'installation

1. **Cloner le projet**
   ```bash
   git clone <url-du-repo>
   cd taskvault
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configuration de l'environnement**
   
   Créer un fichier `.env.local` à la racine du projet :
   ```env
   # MongoDB
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskvault?retryWrites=true&w=majority
   
   # NextAuth
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here-change-in-production
   
   # Auth
   AUTH_SECRET=your-auth-secret-here-change-in-production
   ```

4. **Configurer MongoDB Atlas**
   - Créer un cluster sur [MongoDB Atlas](https://cloud.mongodb.com/)
   - Créer une base de données nommée `taskvault`
   - Récupérer l'URI de connexion et la mettre dans `MONGODB_URI`

5. **Générer les secrets**
   ```bash
   # Générer NEXTAUTH_SECRET
   openssl rand -base64 32
   
   # Générer AUTH_SECRET
   openssl rand -base64 32
   ```

6. **Lancer l'application**
   ```bash
   npm run dev
   ```

   L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📁 Structure du projet

```
taskvault/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts    # Configuration NextAuth
│   │   │   └── register/route.ts         # Route d'inscription
│   │   └── tasks/route.ts                # API CRUD des tâches
│   ├── dashboard/page.tsx                # Page dashboard (protégée)
│   ├── login/page.tsx                    # Page de connexion
│   ├── register/page.tsx                 # Page d'inscription
│   ├── layout.tsx                        # Layout principal
│   └── page.tsx                          # Page d'accueil
├── components/
│   ├── Providers.tsx                     # Provider NextAuth
│   ├── TaskForm.tsx                      # Formulaire d'ajout de tâche
│   └── TaskList.tsx                      # Liste des tâches
├── lib/
│   ├── auth.ts                           # Utilitaires d'authentification
│   └── db.ts                             # Connexion MongoDB
├── models/
│   ├── User.ts                           # Modèle utilisateur
│   └── Task.ts                           # Modèle tâche
├── middleware.ts                         # Protection des routes
└── .env.local                            # Variables d'environnement
```

## 🔧 Scripts disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Démarrer en production
npm start

# Linting
npm run lint
```

## 🌐 Déploiement

### Vercel (recommandé)

1. Connecter le repo GitHub à Vercel
2. Configurer les variables d'environnement dans Vercel
3. Déployer automatiquement

### Variables d'environnement pour la production

```env
MONGODB_URI=mongodb+srv://...
NEXTAUTH_URL=https://votre-domaine.vercel.app
NEXTAUTH_SECRET=votre-secret-production
AUTH_SECRET=votre-auth-secret-production
```

## 📝 Utilisation

1. **Créer un compte** - Aller sur `/register`
2. **Se connecter** - Aller sur `/login`
3. **Gérer les tâches** - Utiliser le dashboard pour :
   - Ajouter de nouvelles tâches
   - Marquer les tâches comme terminées
   - Supprimer les tâches
   - Voir les statistiques

## 🔒 Sécurité

- Mots de passe hachés avec bcryptjs
- Sessions JWT sécurisées
- Routes protégées par middleware
- Validation côté client et serveur
- Variables d'environnement pour les secrets

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🆘 Support

Si vous rencontrez des problèmes :

1. Vérifiez que MongoDB Atlas est correctement configuré
2. Vérifiez que toutes les variables d'environnement sont définies
3. Consultez les logs de la console pour les erreurs
4. Ouvrez une issue sur GitHub

---

Développé avec ❤️ par l'équipe TaskVault
