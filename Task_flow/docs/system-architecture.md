# TaskFlow – System Architecture

## 1. Architecture Overview

TaskFlow follows a three-tier architecture.

- **Presentation Layer:** React frontend.
- **Application Layer:** Node.js and Express backend.
- **Data Layer:** PostgreSQL database.

## 2. Request Flow

React → Express API → Authentication Middleware → Controller → Service → Repository → PostgreSQL.

## 3. Backend Architecture

- Config: Database configuration.
- Routes: API endpoint definitions.
- Controllers: Request and response handling.
- Services: Business logic.
- Repositories: Database operations.
- Middleware: Authentication and validation.

## 4. Database Entities

### Users
- id (Primary Key)
- name
- email (Unique)
- password_hash
- created_at

### Tasks
- id (Primary Key)
- user_id (Foreign Key)
- title
- description
- priority
- status
- created_at
- updated_at

## 5. Database Relationship

One user can have many tasks. Each task belongs to exactly one user.

Relationship: One-to-Many (Users → Tasks).

## 6. Technologies

- Frontend: React
- Backend: Node.js and Express
- Database: PostgreSQL
- Version Control: Git and GitHub