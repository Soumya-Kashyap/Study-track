-- StudyTrack database schema + sample data
-- Run in MySQL:  /usr/local/mysql/bin/mysql -u root -p < database/schema.sql

-- 1. CREATE DATABASE
CREATE DATABASE IF NOT EXISTS studytrack_db;
USE studytrack_db;

-- 2. CREATE TABLE
--    PRIMARY KEY + AUTO_INCREMENT: id is unique and generated automatically
--    NOT NULL: a task must have a title
CREATE TABLE IF NOT EXISTS tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subject VARCHAR(100),
    priority VARCHAR(20),
    due_date DATE,
    completed BOOLEAN DEFAULT FALSE
);

-- 3. SAMPLE DATA (INSERT)
--    "WHERE NOT EXISTS" prevents duplicates if this script is run again.
INSERT INTO tasks (title, subject, priority, completed)
SELECT 'Complete Java OOP Concepts', 'Java', 'High', FALSE
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Complete Java OOP Concepts');

INSERT INTO tasks (title, subject, priority, completed)
SELECT 'Practice 5 DSA Problems', 'DSA', 'Medium', FALSE
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Practice 5 DSA Problems');

INSERT INTO tasks (title, subject, priority, completed)
SELECT 'Revise SQL Joins', 'SQL', 'Low', TRUE
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Revise SQL Joins');

-- 4. Handy queries to try (SELECT, WHERE, COUNT, UPDATE, DELETE)
-- SELECT * FROM tasks;
-- SELECT * FROM tasks WHERE completed = FALSE;
-- SELECT COUNT(*) FROM tasks;
-- SELECT COUNT(*) FROM tasks WHERE completed = TRUE;
-- UPDATE tasks SET completed = TRUE WHERE id = 1;
-- DELETE FROM tasks WHERE id = 1;
