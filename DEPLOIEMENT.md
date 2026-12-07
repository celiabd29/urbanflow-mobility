# Mettre UrbanFlow en ligne gratuitement sur Vercel

Deux projets Vercel tirés du même dépôt (l'API et l'interface), plus une base Neon créée depuis Vercel.
Prérequis : les changements de la branche `deploy/vercel` sont fusionnés dans `main` sur GitHub.

Les clés et mots de passe se saisissent uniquement sur Vercel, jamais dans le code.

## 1. Le projet API

1. **Create New** puis **Project**, importer `urbanflow-mobility`.
2. **Project Name** : `urbanflow-api`. **Root Directory** : `backend`.
3. **Environment Variables** :

| Variable | Valeur |
|---|---|
| `SECRET_KEY` | une longue chaîne aléatoire (commande ci-dessous) |
| `ORS_API_KEY`, `VELIB_PRIM_API_KEY`, `JCDECAUX_API_KEY`, `OWMAP_API_KEY` | tes clés (anciennes variables Railway) |
| `DEMO_ACCOUNT_EMAIL`, `DEMO_ACCOUNT_PASSWORD` | le compte de démonstration |

```bash
python3 -c "import secrets; print(secrets.token_urlsafe(50))"
```

4. **Deploy**. L'API ne fonctionne pas encore : il lui manque la base.

## 2. La base

1. Dans le projet `urbanflow-api` : onglet **Storage**, ajouter **Neon**, offre gratuite, région Francfort.
2. La connecter au projet **sans préfixe personnalisé** : Vercel ajoute `DATABASE_URL`.
3. Onglet **Deployments** : **Redeploy** le dernier déploiement. Les tables et le compte de démonstration sont créés.
4. Noter l'adresse publique du projet (`https://....vercel.app`).

## 3. Le projet interface

1. **Create New** puis **Project**, importer à nouveau `urbanflow-mobility`.
2. **Root Directory** : `frontend` (Vite est détecté).
3. **Environment Variables** : `VITE_API_URL` = l'adresse de l'API suivie de `/api`
   (exemple : `https://urbanflow-api.vercel.app/api`).
4. **Deploy**, puis noter l'adresse de l'interface.

## 4. Relier les deux

Dans le projet `urbanflow-api`, ajouter `FRONTEND_URL` = l'adresse de l'interface
(exemple : `https://urbanflow-mobility.vercel.app`), puis **Redeploy**.

## 5. Vérifier

Ouvrir l'interface, se connecter avec le compte de démonstration, calculer un itinéraire.

En cas de problème :
- erreur 400 sur l'API : vérifier que « Enable access to System Environment Variables » est coché
  (Settings, Environment Variables) ;
- erreur CORS dans la console : `FRONTEND_URL` doit être exactement l'adresse de l'interface.

## Optionnel : récupérer les données Railway

À faire entre la création de la base et le redéploiement (étape 2), tant que Railway les conserve.
Pour Neon, utiliser la valeur de `DATABASE_URL_UNPOOLED`.

```bash
pg_dump "ADRESSE_RAILWAY" -Fc -f urbanflow.dump
```

```bash
pg_restore --no-owner --no-privileges -d "ADRESSE_NEON" urbanflow.dump
```
