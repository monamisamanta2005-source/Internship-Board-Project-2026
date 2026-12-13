# API Examples – Internship Board

## Base URL
http://localhost:5000

## 1. Get All Internships
GET `/api/internships`

## 2. Get Internship by ID
GET `/api/internships/1`

## 3. Create Internship
POST `/api/internships`

Request Body:
```json
{
  "title": "Web Developer Intern",
  "company": "Google",
  "location": "Bangalore",
  "description": "Learn web development"
}
```

## 4. Update Internship
PUT `/api/internships/1`

Request Body:
```json
{
  "title": "Java Developer Intern",
  "company": "TCS",
  "location": "Kolkata",
  "description": "Learn Java programming"
}
```

## 5. Delete Internship
DELETE `/api/internships/1`

## 6. Pagination
GET `/api/internships?page=1&limit=2`

## Validation
Title and company are required fields.
Invalid input returns HTTP 400.
