# ChatApp - Application de Chat en Temps Réel

Une application de messagerie instantanée moderne avec authentification sécurisée et communication en temps réel.

## 📝 Description

ChatApp est une plateforme de messagerie qui permet aux utilisateurs de communiquer instantanément. L'application offre une sécurité avancée avec JWT et des messages en temps réel via WebSocket.

## ✨ Fonctionnalités

- Inscription et connexion sécurisées
- Messages texte en temps réel
- Messages vocaux (enregistrement et lecture)
- Liste des utilisateurs connectés
- Historique des 100 derniers messages
- Interface moderne et intuitive
- Notifications de connexion/déconnexion

## 🛠 Technologies Utilisées

### Backend
- Spring Boot 3.2.0
- Spring Security 6.2.0
- WebSocket (STOMP)
- JWT
- MySQL
- JPA/Hibernate

### Frontend
- React.js
- SockJS/STOMP Client
- Lucide React

## 🚀 Installation

### Prérequis
- Java 17+
- Node.js 16+
- MySQL 8.0+
- Maven

### Backend

1. Cloner le projet
```bash
git clone https://github.com/shiizua/ChatApp.git
cd ChatApp/chatapp
```

2. Configurer la base de données dans `application.properties`
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/chatapp
spring.datasource.username=votre_username
spring.datasource.password=votre_password
```

3. Lancer l'application
```bash
mvn spring-boot:run
```

### Frontend

1. Aller dans le dossier frontend
```bash
cd chat-frontend
```

2. Installer les dépendances
```bash
npm install
```

3. Démarrer l'application
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

## 🔒 Sécurité

L'application utilise JWT avec deux tokens :
- **Access Token** : valide 15 minutes
- **Refresh Token** : valide 7 jours

Les tokens sont stockés dans des cookies HTTP-only pour plus de sécurité.
