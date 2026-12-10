# StudyTrack – Interview Guide

All answers are based on the actual StudyTrack code. Keep answers short and speak in your own words.

---

## A. 60-second project explanation

"StudyTrack is a student task manager I built to practise full-stack development. A student can add study tasks like 'Revise SQL joins' with a subject, priority and due date, mark them completed or pending, delete them, search by title, filter by status, and see statistics such as the completion rate.

The frontend is HTML, CSS and vanilla JavaScript. The backend is Java with Spring Boot, using a controller, a service and a Spring Data JPA repository. Data is stored permanently in a MySQL database in a `tasks` table.

When the user clicks a button, JavaScript uses `fetch()` to call a REST API such as `GET /api/tasks`. The controller passes the request to the service, the service uses the repository, JPA talks to MySQL, and the result returns to the browser as JSON, where JavaScript displays it."

---

## B. Why each technology?

- **HTML** – defines the structure of the page (form, buttons, task list).
- **CSS** – styles it: colors, Grid for the statistics, Flexbox for cards, media queries for mobile.
- **JavaScript** – makes the page dynamic: calls the API, updates the DOM, filters and searches without reloading.
- **Java** – a widely used, object-oriented, strongly typed language; good for backend applications.
- **Spring Boot** – sets up a web server and configuration automatically, so I can focus on logic instead of setup.
- **REST APIs** – a standard way for the frontend and backend to communicate using HTTP methods (GET, POST, PUT, DELETE) and JSON.
- **MySQL** – a popular relational database that stores data permanently in tables.
- **Spring Data JPA** – lets me save and load Java objects without writing SQL for basic operations.

---

## C. HTML questions

1. **What is HTML?** HyperText Markup Language, used to structure web pages.
2. **What is a tag vs an element?** A tag is like `<p>`; an element is the opening tag, content and closing tag together.
3. **What is `<!DOCTYPE html>`?** It tells the browser the page is HTML5.
4. **What does the `<meta name="viewport">` tag do?** It makes the page scale correctly on mobile screens. StudyTrack uses it.
5. **Difference between `<div>` and `<span>`?** `div` is block-level (starts on a new line); `span` is inline.
6. **What is a form and which elements did you use?** A `<form>` collects user input. I used `<input>`, `<select>` with `<option>`, and `<button>`.
7. **What does the `required` attribute do?** The browser will not submit the form if the field is empty. The title input uses it.
8. **What is semantic HTML?** Tags that describe meaning, like `<header>`, `<main>`, `<section>`, `<article>`. I used these.
9. **What is the `id` attribute?** A unique name for an element, used by JavaScript (`document.getElementById`) and CSS.
10. **How do you link CSS and JavaScript?** `<link rel="stylesheet" href="style.css">` and `<script src="script.js"></script>`.

---

## D. CSS questions

1. **What is CSS?** Cascading Style Sheets, used to style HTML.
2. **Three ways to add CSS?** Inline, internal (`<style>`), external (`.css` file). I used an external file.
3. **Class vs id selector?** `.class` can be used on many elements; `#id` targets one element.
4. **What is the box model?** Content, padding, border, margin. I used `box-sizing: border-box` so padding does not increase the width.
5. **What is Flexbox?** A one-dimensional layout system. I used it for the header, task cards and buttons.
6. **What is CSS Grid?** A two-dimensional layout system. I used it for the four statistics cards and the form.
7. **What is a media query?** CSS that applies only at certain screen sizes, e.g. `@media (max-width: 768px)`, used to make the layout responsive.
8. **What are CSS variables?** Reusable values like `--primary: #4f46e5;` used with `var(--primary)`.
9. **How did you style completed tasks?** `.task-card.completed .task-title` has `text-decoration: line-through` and a muted color.
10. **Difference between `padding` and `margin`?** Padding is space inside the border; margin is space outside.

---

## E. JavaScript questions

1. **`var`, `let`, `const`?** `const` cannot be reassigned, `let` can, `var` is older and function-scoped. I use `const` and `let`. Example: `const API_URL`, `let currentFilter`.
2. **What is a function?** A reusable block of code, e.g. `loadTasks()`, `displayTasks()`.
3. **What is an array?** An ordered list. `allTasks` is an array of task objects.
4. **What is an object?** Key-value data, e.g. `{ title: "...", subject: "Java", priority: "High" }`.
5. **Which array methods did you use?** `filter()` (filtering, search, counting completed), `forEach()` (showing each task).
6. **What is the DOM?** The browser's tree representation of the page that JavaScript can change.
7. **How do you select and change elements?** `document.getElementById(...)`, `createElement`, `appendChild`, `textContent`.
8. **Why `textContent` and not `innerHTML` for task titles?** `textContent` treats text as plain text, so a title like `<script>` cannot run code. That is safer (prevents XSS).
9. **What are events?** Actions like click or submit. I use `addEventListener("submit", addTask)` and `"input"` for search.
10. **What does `event.preventDefault()` do?** Stops the form's default page reload so I can send the data with `fetch()`.
11. **What is `fetch()`?** A built-in function to make HTTP requests. It returns a Promise.
12. **What is a Promise?** An object representing a result that will arrive later (success or failure).
13. **What is async/await?** A cleaner way to work with Promises. `await` waits for the result inside an `async` function. I use it in `loadTasks()`.
14. **What is JSON?** A text format for data. `JSON.stringify(obj)` converts an object to JSON text; `response.json()` parses JSON into an object.
15. **How do you handle errors?** `try/catch` around `fetch`; on failure I show "Cannot reach the backend…".
16. **`==` vs `===`?** `===` compares value and type; it is safer.

---

## F. Java questions

1. **What is OOP?** Programming with objects. Four pillars: encapsulation, inheritance, polymorphism, abstraction.
2. **Class vs object?** A class is a blueprint (`Task`); an object is an instance of it (one specific task).
3. **What is encapsulation?** Keeping fields `private` and giving access through getters/setters. `Task` does this.
4. **What is inheritance?** A class acquires properties of another using `extends`. Example: `TaskRepository extends JpaRepository`. (Interfaces extending interfaces.)
5. **What is polymorphism?** One thing, many forms: method overloading (compile time) and overriding (runtime).
6. **What is abstraction?** Hiding details and showing only what is needed, using abstract classes and interfaces. I call `taskRepository.save()` without knowing how it works.
7. **What is a constructor?** A special method that runs when an object is created. `Task` has an empty constructor required by JPA; `TaskService` receives the repository in its constructor.
8. **What is an interface?** A contract of methods a class must implement. `TaskRepository` is an interface.
9. **Abstract class vs interface?** An abstract class can have state and constructors; a class can implement many interfaces but extend only one class.
10. **What is exception handling?** `try/catch/finally` and `throw` handle runtime errors without crashing the program.
11. **What is the Collections framework?** Ready-made data structures like `List`, `Set`, `Map`. `getAllTasks()` returns a `List<Task>`.
12. **What is `ArrayList`?** A resizable array implementing `List`. Fast access by index.
13. **Why is `String` immutable?** Its value cannot change after creation; changes create a new object. This gives safety and allows pooling.
14. **`==` vs `.equals()`?** `==` compares references; `.equals()` compares content.
15. **What is `Optional`?** A container that may or may not hold a value, avoiding null checks. `findById()` returns `Optional<Task>`, which I use to detect a missing task.
16. **JDK vs JRE vs JVM?** JDK = tools to develop; JRE = runtime; JVM = machine that runs bytecode.

---

## G. Spring Boot questions

1. **What is Spring Boot?** A framework built on Spring that provides auto-configuration, an embedded server (Tomcat) and starter dependencies, so apps run with little setup.
2. **What is a REST API?** An interface that uses HTTP methods on URLs and usually exchanges JSON.
3. **What is `@RestController`?** Marks a class whose methods return data (JSON) directly instead of web pages.
4. **`@GetMapping`?** Maps HTTP GET requests to a method. Used for `GET /api/tasks`.
5. **`@PostMapping`?** Maps POST requests. Used for adding a task.
6. **`@PutMapping`?** Maps PUT requests. Used for `PUT /api/tasks/{id}` to update completion status.
7. **`@DeleteMapping`?** Maps DELETE requests. Used to delete a task.
8. **What is dependency injection?** Spring creates objects and gives them to classes that need them. `TaskController` receives `TaskService` through its constructor; I never write `new TaskService()`.
9. **What is JPA?** Java Persistence API, a standard for mapping Java classes to database tables (ORM). Hibernate is the implementation used.
10. **What is `JpaRepository`?** An interface providing ready-made CRUD methods: `findAll`, `findById`, `save`, `deleteById`, `existsById`.
11. **What do `@PathVariable` and `@RequestBody` do?** `@PathVariable` reads `{id}` from the URL; `@RequestBody` converts the JSON body into a Java object.
12. **What is `@Entity`?** Marks a class as a database table mapping. `@Id` is the primary key, `@GeneratedValue` auto-generates it.
13. **What is `@Service`?** Marks the business-logic class so Spring manages it.
14. **What is `@SpringBootApplication`?** Combines configuration, auto-configuration and component scanning; the class with `main()` starts the app.

---

## H. SQL and MySQL questions

1. **What is SQL?** Structured Query Language, used to work with relational databases.
2. **What is MySQL?** An open-source relational database management system.
3. **What is a database?** An organized collection of data. Mine is `studytrack_db`.
4. **What is a table?** Data stored in rows and columns. Mine is `tasks`.
5. **What is a primary key?** A column that uniquely identifies each row and cannot be NULL. `id` in `tasks`.
6. **What is a foreign key?** A column that references the primary key of another table to link them. StudyTrack has only one table, so it does not use one.
7. **INSERT?** Adds a row: `INSERT INTO tasks (title, subject, priority) VALUES ('Learn JOIN','SQL','High');`
8. **SELECT?** Reads data: `SELECT * FROM tasks;`
9. **UPDATE?** Changes data: `UPDATE tasks SET completed = TRUE WHERE id = 1;`
10. **DELETE?** Removes rows: `DELETE FROM tasks WHERE id = 1;`
11. **WHERE?** Filters rows by a condition. Without it, UPDATE/DELETE affect every row.
12. **ORDER BY?** Sorts results: `SELECT * FROM tasks ORDER BY due_date;`
13. **GROUP BY?** Groups rows to use with aggregate functions: `SELECT subject, COUNT(*) FROM tasks GROUP BY subject;`
14. **COUNT()?** Counts rows: `SELECT COUNT(*) FROM tasks WHERE completed = TRUE;`
15. **DELETE vs DROP vs TRUNCATE?** DELETE removes selected rows (can use WHERE). TRUNCATE removes all rows quickly but keeps the table. DROP removes the whole table.
16. **What does AUTO_INCREMENT do?** MySQL generates the next id automatically.
17. **What does NOT NULL do?** The column must have a value. `title` is NOT NULL.

---

## I. Project-specific questions

1. **Explain the architecture.** Browser (HTML/CSS/JS) → `TaskController` (REST) → `TaskService` (logic) → `TaskRepository` (JPA) → MySQL. Each layer has one job.
2. **What happens when a user adds a task?** `addTask()` reads the form, checks the title is not empty, builds an object, and sends `POST /api/tasks` with JSON. The controller checks the title again, the service saves it as pending, JPA runs an INSERT, the controller returns 201 and the saved task. JavaScript then reloads the list with `loadTasks()` and updates the statistics.
3. **How does JavaScript communicate with Java?** Using `fetch()` to call REST endpoints over HTTP, sending and receiving JSON.
4. **What happens when a REST API is called?** The request reaches Tomcat, Spring matches the URL and method to a controller method, converts JSON to a Java object, runs the code, and converts the returned object back to JSON with a status code.
5. **How does Spring Boot save data in MySQL?** `application.properties` holds the connection details. `repository.save(task)` makes Hibernate generate an INSERT or UPDATE statement and run it through the MySQL driver.
6. **What is the role of the repository?** It is the layer that talks to the database. Extending `JpaRepository` gives CRUD methods without writing SQL.
7. **What is the role of the service?** It holds the logic, e.g. new tasks always start as not completed and updating/deleting a missing task returns "not found".
8. **What happens when a task is completed?** The button calls `toggleTaskStatus(id, true)`, which sends `PUT /api/tasks/{id}` with `{"completed": true}`. The service finds the task, sets `completed`, and saves it (an UPDATE). Then the list reloads.
9. **How does Undo work?** Same PUT request with `completed: false`.
10. **How does deletion work?** `deleteTask(id)` asks for confirmation, sends `DELETE /api/tasks/{id}`, the service checks the task exists and calls `deleteById`, the controller returns 204, and the list reloads.
11. **How do you calculate completion rate?** `Math.round((completed / total) * 100)`, using `filter()` to count completed tasks. If there are no tasks, the rate is 0 to avoid dividing by zero.
12. **How do filters and search work?** They run in JavaScript on a copy of the data. `filter()` returns new arrays, so the original `allTasks` array is never changed.
13. **Why did you choose MySQL?** It is a popular relational database, free, easy to set up, uses standard SQL, and stores data permanently, which suits structured data like tasks.
14. **Why Spring Data JPA instead of writing SQL?** Less repetitive code for basic CRUD and fewer mistakes. I still know the SQL that is generated (visible in the console).
15. **How do you handle invalid input?** The browser enforces `required`, JavaScript checks for an empty title, and the backend rejects an empty title with 400 Bad Request. Titles are displayed using `textContent`.
16. **How do you handle a task that does not exist?** Updating or deleting an unknown id returns 404 "Task not found".
17. **Why `@CrossOrigin`?** The page is opened from a file or another origin than `localhost:8080`; browsers block such requests unless the server allows it (CORS).
18. **Why `ddl-auto=update`?** Hibernate creates or adjusts the `tasks` table from the `Task` entity if needed. `schema.sql` documents the same table in plain SQL.
19. **How do you avoid duplicate sample data?** The INSERT statements in `schema.sql` use `WHERE NOT EXISTS`, so running the script again adds nothing.
20. **What challenges did you face?** (Say what is true for you. Possible honest examples: connecting Spring Boot to MySQL with the right username/password, understanding CORS, and keeping search/filter from changing the original task list.)
21. **What would you improve in the future?** Add edit task, validation annotations, tests, user login, and sorting by due date. (These are not implemented now.)
22. **What is not implemented?** Editing task text, user accounts, and automated tests.
