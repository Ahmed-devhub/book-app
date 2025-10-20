
# Books API - SBA 319: MongoDB Database Application

## Overview
The **Books API** is a CRUD (Create, Read, Update, Delete) web application built using **Node.js**, **Express**, and **MongoDB Atlas**.  
It manages three related collections - **Books**, **Authors**, and **Genres** - with proper validation, indexing, and clean organization.  
This project fulfills all technical objectives of the **SBA 319: MongoDB Database Application** assessment, including CRUD functionality, MongoDB validation, indexing, and Git version control.

---

## Technologies Used
- Node.js  
- Express.js  
- MongoDB Atlas  
- Mongoose  
- Nodemon  
- Dotenv  

---

## Features
- Three data collections: **Books**, **Authors**, **Genres**  
- Full CRUD functionality across all collections  
- MongoDB validation rules for data consistency  
- Indexing on frequently queried fields (e.g., `title`, `name`)  
- RESTful API tested with ReqBin and Postman  
- Organized MVC folder structure (models, controllers, routes)  
- Clean and descriptive responses for each endpoint  

---

## API Endpoints

### Books
| Method | Endpoint | Description |
|--------|-----------|-------------|
| **POST** | `/api/books` | Add a new book |
| **GET** | `/api/books` | Retrieve all books |
| **GET** | `/api/books/:id` | Retrieve a single book by ID |
| **PUT** | `/api/books/:id` | Update a book by ID |
| **DELETE** | `/api/books/:id` | Delete a book by ID |

### Authors
| Method | Endpoint | Description |
|--------|-----------|-------------|
| **POST** | `/api/authors` | Add a new author |
| **GET** | `/api/authors` | Retrieve all authors |
| **GET** | `/api/authors/:id` | Retrieve an author by ID |
| **DELETE** | `/api/authors/:id` | Delete an author by ID |

### Genres
| Method | Endpoint | Description |
|--------|-----------|-------------|
| **POST** | `/api/genres` | Add a new genre |
| **GET** | `/api/genres` | Retrieve all genres |
| **DELETE** | `/api/genres/:id` | Delete a genre by ID |

---

## Example Request (Book Creation)
**Endpoint:**  
`POST http://localhost:3000/api/books`

**Request Body (JSON):**
```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "genre": "Fiction",
  "yearPublished": 1925
}
```

## Response
```json
{
    "message": "Book created successfully!",
    "book": {
      "_id": "671525b82df6d22f4a43f8c0",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "genre": "Fiction",
      "yearPublished": 1925,
      "createdAt": "2025-10-20T16:43:08.775Z",
      "updatedAt": "2025-10-20T16:43:08.775Z",
      "_v": 0
    }
}
```

## Setup & Run
**Clone the repository:**
```bash
git clone https://github.com/<Ahmed-devhub>/books-app.git
cd books-app
```
**Install dependencies**
```bash
npm install
```
**Create a .env file and add:**
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/booksdb
PORT=3000
```
**Start the server**
```bash
npm run dev
```
**Test the API**
- Use ReqBin, Postman, or Thunder Client.
- Base URL: http://localhost:3000/

## Validation & Indexing
**Book Collection**
- title: required, unique, trimmed
- author: required, min 2 characters
- genre: optional string
- yearPublished: positive integer
- timestamps: auto-creates createdAt & updatedAt
- Index created on title field

**Author Collection**
- name: required, min 2 characters, trimmed
- birthYear: optional number
- nationality: optional string
- timestamps: auto-creates createdAt & updatedAt
- Index created on name field

**Genre Collection**
- name: required, trimmed
- description: optional string
- timestamps: auto-creates createdAt & updatedAt
- Index created on name field


## Author

**Ahmed Sharif**

*Software Engineer*