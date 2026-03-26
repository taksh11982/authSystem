
# AuthSystem

A full-stack authentication system built with Spring Boot and React, designed to be reused across different projects.

## Features

- Email and password signup/login
- JWT access token authentication
- Refresh token rotation using HttpOnly cookie
- OAuth2 login with Google and GitHub
- Role-based authorization support
- Swagger API documentation
- React auth state management with Zustand
- Axios interceptor-based auto refresh on 401 responses

## Tech Stack

Backend:
- Java 21
- Spring Boot 3
- Spring Security
- Spring Data JPA (Hibernate)
- MySQL
- JWT (jjwt)
- OAuth2 Client
- Springdoc OpenAPI

Frontend:
- React 19 + TypeScript
- Vite
- Tailwind CSS
- Axios
- Zustand
- React Router

## Project Structure

- authSystemBackend: Spring Boot backend
- authSystemFrontend: React frontend
- README.md: project documentation

## Authentication Flow

### Email/Password Flow

1. User logs in with credentials.
2. Backend validates credentials.
3. Backend returns access token and sets refresh token cookie.
4. Frontend stores access token and user data.
5. On access token expiry, frontend automatically calls refresh API and retries failed requests.

### OAuth2 Flow

1. User clicks Continue with Google or Continue with GitHub.
2. Backend handles provider callback and user creation/update.
3. Backend sets refresh cookie and redirects to frontend success route.
4. Frontend calls refresh API to get a new access token and user data.

## Backend API Endpoints

Auth:
- POST /api/v1/auth/register
- POST /api/v1/auth/login
- POST /api/v1/auth/refresh
- POST /api/v1/auth/logout

Users:
- POST /api/v1/users
- GET /api/v1/users
- GET /api/v1/users/email/{email}
- GET /api/v1/users/{user_id}
- PUT /api/v1/users/{user_id}
- DELETE /api/v1/users/{user_id}

OAuth2:
- GET /oauth2/authorization/google
- GET /oauth2/authorization/github

Swagger:
- /swagger-ui/index.html
- /v3/api-docs

## Environment Variables

### Backend Environment Variables

Create environment variables for backend runtime:

- DB_PASSWORD
- JWT_SECRET (minimum 64 characters)
- GOOGLE_CLIENT_ID
- GOOGLE_CLIENT_SECRET
- GITHUB_CLIENT_ID
- GITHUB_CLIENT_SECRET
- SUCCESS_URL (example: http://localhost:5173/auth/success)
- FAIL_URL (example: http://localhost:5173/auth/failure)

### Frontend Environment Variables

Optional frontend variables:

- VITE_API_BASE_URL (default: http://localhost:8081/api/v1)
- VITE_BASE_URL (default: http://localhost:8081)

## Default Local Configuration

Backend defaults:
- Active profile: dev
- Port: 8081
- MySQL URL: jdbc:mysql://localhost:3307/authsystem

Frontend default:
- Vite dev server: 5173

## Local Setup

### Prerequisites

- Java 21
- Maven (or Maven Wrapper)
- Node.js 20+
- MySQL server (configured for your datasource settings)

### 1. Run Backend

    cd authSystemBackend
    mvnw.cmd spring-boot:run

### 2. Run Frontend

    cd authSystemFrontend
    npm install
    npm run dev

### 3. Open in Browser

- Frontend: http://localhost:5173
- Backend: http://localhost:8081
- Swagger UI: http://localhost:8081/swagger-ui/index.html

## Security Notes

- Refresh token is cookie-based with HttpOnly support.
- Access token is passed in Authorization header.
- Refresh tokens are rotated to reduce replay risk.
- For local HTTP development, secure cookie settings may need adjustment.

## Current Status

- Core auth flow is implemented and working.
- OAuth2 login for Google and GitHub is integrated.
- Frontend and backend are both functional for local development.
- Production and QA property files exist and can be extended for deployment environments.

## License

Add your preferred license here (MIT, Apache-2.0, etc.).
