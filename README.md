# StudyTrack – Student Task Manager

A small full-stack web app that helps students plan and track their daily study tasks.

> **Honest status:** all files were written and the JavaScript syntax was checked, but the Spring Boot backend and MySQL connection have **not been compiled or run** by the author of these files (their build environment could not download Maven dependencies). Follow the steps below and fix any message you see; the code is small and kept simple on purpose.

## 1. Main features

- Add a task (title, subject, priority, optional due date)
- View all tasks
- Mark a task completed / change it back to pending
- Delete a task (with confirmation)
- Filter: All / Pending / Completed
- Search by title
- Statistics: Total, Completed, Pending, Completion Rate
- All tasks are stored permanently in MySQL

## 2. Technologies

| Part     | Technology |
|----------|------------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend  | Java 17 (runs fine on newer JDKs such as 25), Spring Boot 3.3, Spring Web, Spring Data JPA, Maven |
| Database | MySQL |

## 3. Architecture

```
Frontend (HTML + CSS + JavaScript)
        |  fetch() HTTP requests (JSON)
Spring Boot REST Controller      (TaskController)
        |
Service Layer                    (TaskService)
        |
Spring Data JPA Repository       (TaskRepository)
        |
MySQL Database                   (studytrack_db.tasks)
```

## 4. Folder structure

```
studytrack/
├── frontend/       index.html, style.css, script.js
├── backend/        pom.xml and src/main/java/com/studytrack/...
│                   (StudyTrackApplication, controller, service, repository, model)
├── database/       schema.sql
├── README.md
└── INTERVIEW_GUIDE.md
```

## 5. Setup on macOS (Terminal)

You already have: JDK (`javac 25.0.1`) and MySQL 8.4 at `/usr/local/mysql`.
No installation is needed. Maven is downloaded as a plain folder (not installed).

### Step 1 – Start MySQL

Check whether it is running:

```bash
pgrep -l mysqld
```

If nothing is printed, start it from **System Settings → MySQL → Start**, or:

```bash
sudo /usr/local/mysql/support-files/mysql.server start
```

### Step 2 – Create the database and sample data

From the `studytrack` folder:

```bash
/usr/local/mysql/bin/mysql -u root -p < database/schema.sql
```

Enter your MySQL root password. This creates `studytrack_db`, the `tasks` table and three sample tasks (running it again will not duplicate them).

Check it worked:

```bash
/usr/local/mysql/bin/mysql -u root -p -e "SELECT * FROM studytrack_db.tasks;"
```

### Step 3 – Put your password in the backend

Open `backend/src/main/resources/application.properties` and replace `YOUR_MYSQL_PASSWORD` with your MySQL root password.

### Step 4 – Download Maven (one time, no install)

```bash
cd ~
curl -O https://archive.apache.org/dist/maven/maven-3/3.9.9/binaries/apache-maven-3.9.9-bin.tar.gz
tar xzf apache-maven-3.9.9-bin.tar.gz
```

This just creates a folder `~/apache-maven-3.9.9`. Delete it any time to remove it.

### Step 5 – Run the backend

```bash
cd /path/to/studytrack/backend
~/apache-maven-3.9.9/bin/mvn spring-boot:run
```

The first run downloads libraries and takes a few minutes. When you see `Started StudyTrackApplication`, the backend is running on port 8080.
Test it in another Terminal tab:

```bash
curl http://localhost:8080/api/tasks
```

Stop the backend with `Ctrl + C`.

### Step 6 – Open the frontend

```bash
open /path/to/studytrack/frontend/index.html
```

(Or in VS Code, right-click `index.html` and open it in your browser.) The backend must be running, otherwise the page shows a friendly error message.

### Running from VS Code

Install the **Extension Pack for Java** (one extension). Open the `backend` folder, open `StudyTrackApplication.java` and click **Run**. The Maven download from Step 4 is still needed for dependencies unless the extension finds Maven itself.

## 6. API documentation

Base URL: `http://localhost:8080/api/tasks`

| Method | URL | Body | Success | Errors |
|--------|-----|------|---------|--------|
| GET | `/api/tasks` | – | 200 + list of tasks | – |
| POST | `/api/tasks` | `{"title":"Learn JOIN","subject":"SQL","priority":"High","dueDate":"2026-12-31"}` | 201 + saved task | 400 if title is empty |
| PUT | `/api/tasks/{id}` | `{"completed":true}` | 200 + updated task | 404 if id not found |
| DELETE | `/api/tasks/{id}` | – | 204 | 404 if id not found |

Example commands:

```bash
curl -X POST http://localhost:8080/api/tasks -H "Content-Type: application/json" -d '{"title":"Learn JOIN","subject":"SQL","priority":"High"}'
curl -X PUT http://localhost:8080/api/tasks/1 -H "Content-Type: application/json" -d '{"completed":true}'
curl -X DELETE http://localhost:8080/api/tasks/1
```

## 7. SQL concepts demonstrated

| SQL concept | Where it appears |
|-------------|------------------|
| CREATE DATABASE | `schema.sql` creates `studytrack_db` |
| CREATE TABLE | `schema.sql` creates `tasks` |
| PRIMARY KEY | `id` uniquely identifies each task |
| AUTO_INCREMENT | MySQL generates a new `id` for each task |
| NOT NULL | `title` is required |
| INSERT | Adding a task (POST) and the sample data |
| SELECT | Loading all tasks (GET) – `SELECT * FROM tasks` |
| UPDATE | Complete/Undo (PUT) – `UPDATE tasks SET completed = ? WHERE id = ?` |
| DELETE | Delete button – `DELETE FROM tasks WHERE id = ?` |
| WHERE | Used in UPDATE/DELETE by `id`, and in the sample-data duplicate check |
| COUNT() | The statistics cards show counts. The app calculates them in JavaScript; the equivalent SQL is `SELECT COUNT(*) FROM tasks WHERE completed = TRUE;` (see the comments at the bottom of `schema.sql`) |

Spring Data JPA writes the INSERT/SELECT/UPDATE/DELETE statements for you. With `spring.jpa.show-sql=true` you can see them in the backend console.

## 8. Troubleshooting

- **Access denied for user 'root'** → wrong password in `application.properties`.
- **Communications link failure** → MySQL is not running (Step 1).
- **Page says "Cannot reach the backend"** → backend is not running or is not on port 8080.
- **Port 8080 already in use** → change `server.port` in `application.properties` and `API_URL` in `frontend/script.js`.
