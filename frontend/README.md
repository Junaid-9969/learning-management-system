# Learning Management System (LMS)

A full-stack Learning Management System built with **Spring Boot** and **React**. The application allows users to explore and search courses, view course details, enroll in courses, and manage course listings through a website-based course creation form.

## 1. Technology Stack

### Backend
- Java: 24
- Spring Boot: 4.2.0
- Spring Data JPA
- Spring Web
- Maven (Maven Wrapper included)
- H2 Database (file-based)
- Springdoc OpenAPI / Swagger UI
- Bean Validation

### Frontend
- React (see `frontend/package.json` for the exact version)
- Vite (see `frontend/package.json` for the exact version)
- JavaScript
- React Router DOM
- Axios
- CSS

### Development Tools
- Visual Studio Code
- Git and GitHub
- Node.js: 24.15.0
- npm: 12.2.1

## 2. Project Structure

```text
learning-management-system/
│
├── backend/
│   ├── .mvn/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

## 3. Features

### Course Management
- Create new courses through the website.
- View the available courses.
- Search courses by title.
- View individual course details.
- Paginated course listing.

### Student Enrollment
- Enroll in available courses using a Student ID.
- Prevent duplicate enrollments.
- View all courses associated with a Student ID.
- Display appropriate success and error messages.

### Backend
- RESTful API architecture.
- Layered application structure: Controller, Service, Repository, Entity, and DTO.
- Input validation.
- Centralized exception handling.
- Clear HTTP error responses for invalid requests, missing resources, and duplicate enrollments.
- Swagger UI for API documentation and testing.

### Frontend
- React functional components and Hooks.
- React Router for page navigation.
- Axios for backend API communication.
- Loading, error, success, and empty states.
- Responsive user interface.

## 4. Prerequisites

Install the following before running the project:

| Software | Version |
|---|---|
| Java JDK | 24 |
| Node.js | 24.15.0 |
| npm | 12.2.1 |
| Git | Installed |
| IDE | Visual Studio Code (recommended) |

Maven does not need to be installed globally because the project includes the Maven Wrapper.

## 5. Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/YOUR-USERNAME/learning-management-system.git
```

Move into the project directory:

```bash
cd learning-management-system
```

Replace `YOUR-USERNAME` with the GitHub account that owns the repository.

## 6. Run the Backend Locally

Open a terminal in the backend directory:

```bash
cd backend
```

### Windows

```cmd
mvnw.cmd clean install
mvnw.cmd spring-boot:run
```

### macOS / Linux

```bash
chmod +x mvnw
./mvnw clean install
./mvnw spring-boot:run
```

The Spring Boot application should start at:

```text
http://localhost:8085
```

The backend uses an H2 file-based database. Its configuration is available in:

```text
backend/src/main/resources/application.properties
```

The database is created locally when the application starts and is not included in the Git repository.

### Swagger API Documentation

After starting the backend, open:

```text
http://localhost:8085/swagger-ui/index.html
```

Swagger can be used to view and test the available REST API endpoints.

### H2 Database Console

If enabled in the application configuration, open:

```text
http://localhost:8085/h2-console
```

Use the JDBC URL configured in `application.properties`, along with the configured username and password.

## 7. Run the Frontend Locally

Open a second terminal in the project directory:

```bash
cd frontend
```

Install the project dependencies:

```bash
npm ci
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173
```

Make sure the backend is running before using the frontend features.

The frontend API base URL is configured in:

```text
frontend/src/services/api.js
```

By default, it should point to:

```text
http://localhost:8085/api
```

If the backend is configured to use a different port, update the API base URL accordingly. The backend CORS configuration must also allow the frontend's origin.

## 8. REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/courses` | Create a course |
| GET | `/api/courses` | Retrieve paginated courses |
| GET | `/api/courses/{id}` | Retrieve course details |
| POST | `/api/enrollments` | Enroll a student |
| GET | `/api/students/{studentId}/enrollments` | Retrieve student enrollments |

### Course Search and Pagination

The course listing endpoint supports pagination and title search.

Example:

```text
GET /api/courses?page=0&size=6&search=Java
```

## 9. Database

The project uses the H2 database with file-based persistence.

- Database configuration: `backend/src/main/resources/application.properties`
- Database files are generated locally.
- Local database files are excluded from Git using `.gitignore`.
- Each developer gets their own local database when running the application.

## 10. Running Both Applications

For normal development, run both applications in separate terminals:

**Terminal 1 – Backend**

```bash
cd backend
mvnw.cmd spring-boot:run
```

**Terminal 2 – Frontend**

```bash
cd frontend
npm ci
npm run dev
```

Then open the frontend in your browser.

## 11. Future Improvements

Potential extensions include:
- Admin authentication and role-based authorization.
- Course editing and deletion.
- Student account management.
- Course categories and filtering.
- Unenrollment functionality.
- Automated backend and frontend tests.

## 12. Author

Developed as a full-stack Learning Management System project using Spring Boot and React.

---

