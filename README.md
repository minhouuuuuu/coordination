# FoodLink - Suivi de commande

Projet M2 Full Stack - question 5 de l'évaluation.

Le principe : un client saisit son numéro de commande et voit l'état de sa commande ainsi que le détail des articles.

## Stack

- Backend : Spring Boot (port 8080)
- Frontend : React + Vite (port 5173)

## Lancer le projet

Il faut démarrer les deux en parallèle.

**Backend**

```bash
cd backend
mvn spring-boot:run
```

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

Ensuite ouvrir http://localhost:5173 dans le navigateur.

## Tester

Les commandes disponibles en base sont les IDs `1`, `2` et `3`. L'ID `999` renvoie une 404 pour tester le cas d'erreur.

## Prérequis

- Java 17
- Maven
- Node.js 18+
