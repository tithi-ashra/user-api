# User Management API

## Description
This is a simple REST API for managing users using Node.js and Express.

## Features
- CRUD operations (GET, POST, PUT, DELETE)
- Input validation
- Middleware (logging and authentication)

## Endpoints

### GET /users
Get all users

### POST /users
Create a new user

### PUT /users/:id
Update user

### DELETE /users/:id
Delete user

## Middleware
- Logging middleware logs all requests
- Authentication middleware checks for header:
  Authorization: secret

## Copilot Usage
GitHub Copilot was used to assist with debugging, code suggestions, and improving API implementation.

## How to Run
1. Install dependencies:
   npm install
2. Run server:
   node server.js
