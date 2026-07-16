# My Auth Backend

This project is a simple authentication backend built with Node.js and Express. It provides user sign-up and login functionality, along with JWT-based authentication.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd my-auth-backend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your environment variables. Example:
   ```
   PORT=5000
   MONGODB_URI=<your-mongodb-uri>
   JWT_SECRET=<your-jwt-secret>
   ```

## Usage

To start the server, run:
```
npm start
```
The server will run on the specified port (default is 5000).

## API Endpoints

### Sign Up

- **Endpoint:** `POST /api/auth/signup`
- **Request Body:**
  ```json
  {
    "username": "string",
    "email": "string",
    "password": "string"
  }
  ```
- **Response:**
  - Success: `201 Created`
  - Error: `400 Bad Request`

### Login

- **Endpoint:** `POST /api/auth/login`
- **Request Body:**
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Response:**
  - Success: `200 OK` with JWT token
  - Error: `401 Unauthorized`

## License

This project is licensed under the MIT License.