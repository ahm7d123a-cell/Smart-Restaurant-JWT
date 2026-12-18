# Smart Restaurant JWT

A full-stack restaurant management application with an Angular 14 frontend and a Spring Boot backend secured by signed JWT Bearer tokens. This repository is the independent JWT bonus copy of the Smart Restaurant project.

## Project overview

The backend provides REST APIs for customers, restaurant tables, menu items, orders, and order items. The Angular application provides management pages, forms, role-based navigation, and a dark luxury restaurant design. The backend retains the existing restaurant rules for order totals, item prices, and table occupancy.

## Technologies

- Java 21 and Spring Boot 4.2
- Spring Security OAuth2 Resource Server and Nimbus JOSE JWT
- Maven Wrapper
- MySQL 8
- Angular 14, TypeScript, HTML, and CSS
- Node.js 16.20.2 and npm 8

## Features

- Customer, table, menu, order, and order-item management
- Server-side customer-order pagination
- Table status and menu availability updates
- Backend-calculated invoice totals and menu item prices
- Automatic restaurant table occupancy handling
- JWT login and role-based API authorization
- Responsive Angular pages with locally stored restaurant images

## JWT authentication

The backend exposes `POST http://localhost:8081/auth/login` and accepts JSON with `username` and `password`. A successful response contains `accessToken`, `tokenType`, `username`, and `role`.

Tokens are signed with HS256, contain the username as the subject and a `role` claim, and expire after one hour. The backend validates Bearer tokens through Spring Security. HTTP Basic authentication is disabled. The Angular application keeps the token and role in memory only, sends Bearer tokens to protected APIs on port 8081, and clears them on logout or a protected API 401 response. Refreshing the page clears the in-memory login.

## ADMIN and USER permissions

| Role | Permissions |
| --- | --- |
| ADMIN | Customers, restaurant tables, full menu item management, orders, and order items |
| USER | Read-only menu items, orders, and order items |

The backend enforces these permissions; hiding links or controls in Angular is not a substitute for API authorization.

## Database setup

1. Install and start MySQL 8.
2. Create the application database:

   ```sql
   CREATE DATABASE smart_kitchen;
   ```

3. Set the database connection values in the current PowerShell session before starting the backend:

   ```powershell
   $env:DB_URL = 'jdbc:mysql://localhost:3306/smart_kitchen'
   $env:DB_USERNAME = '<your MySQL username>'
   $env:DB_PASSWORD = '<your MySQL password>'
   ```

The schema is managed by the existing Hibernate `update` setting. The project does not include database dumps or production credentials.

## Configure credentials and JWT signing key

Set account passwords as environment variables. Usernames default to `admin` and `user` and can also be overridden with environment variables:

```powershell
$env:ADMIN_USERNAME = 'admin'
$env:ADMIN_PASSWORD = '<choose an ADMIN password>'
$env:USER_USERNAME = 'user'
$env:USER_PASSWORD = '<choose a USER password>'
```

Create a new random 32-byte signing key, encoded as Base64, for this PowerShell session. The command does not print the key:

```powershell
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$bytes = New-Object byte[] 32
$rng.GetBytes($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)
$rng.Dispose()
```

Keep these values in your environment or a secrets manager. Do not place them in source files, commit them, or share them. The backend requires `JWT_SECRET`, `ADMIN_PASSWORD`, and `USER_PASSWORD` at startup.

## Install and run

Open two PowerShell windows. Set the database, account, and JWT environment variables in the backend window first.

### Backend

```powershell
cd D:\Smart-Restaurant-JWT\backend
.\mvnw.cmd spring-boot:run
```

The backend listens on port 8081. Its CORS configuration allows the Angular development origin `http://localhost:4200`.

### Frontend

Use Node.js 16.20.2. On the original development machine, the portable runtime is under `D:\Tools\node-v16.20.2-win-x64` and can be enabled for the current PowerShell session without changing the system PATH:

```powershell
$env:Path = 'D:\Tools\node-v16.20.2-win-x64;' + $env:Path
node --version
cd D:\Smart-Restaurant-JWT\frontend
npm ci
npm start -- --port 4200
```

Open `http://localhost:4200` after Angular reports a successful compilation. `npm ci` installs the exact versions recorded in `package-lock.json`.

## Proof of Concept

See [Smart Restaurant JWT Proof of Concept](./Smart_Restaurant_JWT_POC.pdf) for the authentication flow, claims, permissions, and verification results.