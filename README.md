
# Internship Board – REST API

## Project Description
A REST API for managing internship records using Node.js, Express.js and SQLite.

## Technologies Used
- Node.js
- Express.js
- SQLite
- better-sqlite3
- JavaScript

## Features
- Get all internships
- Get internship by ID
- Create new internship
- Update internship
- Delete internship
- Input validation
- Pagination
- Persistent database storage

## Installation

1. Clone or download this repository.
2. Open the project folder.
3. Install dependencies:

npm install

4. Start the server:

node server.js

5. Open:

http://localhost:5000/api/internships

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/internships | Get all internships |
| GET | /api/internships/:id | Get internship by ID |
| POST | /api/internships | Create internship |
| PUT | /api/internships/:id | Update internship |
| DELETE | /api/internships/:id | Delete internship |

## Pagination Example

GET /api/internships?page=1&limit=2

## Sample POST Request

{
  "title": "Web Developer Intern",
  "company": "Google",
  "location": "Bangalore",
  "description": "Learn web development"
}

## Database

Database file: internship.db

Table: internships

Fields:
- id
- title
- company
- location
- description
- created_at

## Validation

Title and company are required.
Invalid input returns HTTP 400.

## Success Response

{
  "success": true,
  "data": []
}

## Error Response

{
  "success": false,
  "error": "Internship not found"
}

## Author
Internship Board Project – Full Stack Development
