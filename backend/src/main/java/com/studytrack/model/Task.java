package com.studytrack.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;

// @Entity = this class is mapped to a database table
@Entity
// @Table = the table name in MySQL
@Table(name = "tasks")
public class Task {

    // @Id = primary key
    // @GeneratedValue(IDENTITY) = MySQL AUTO_INCREMENT generates the id
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // nullable = false -> NOT NULL in SQL
    @Column(nullable = false)
    private String title;

    @Column(length = 100)
    private String subject;

    @Column(length = 20)
    private String priority;

    // Optional: can be null. Column name becomes due_date
    private LocalDate dueDate;

    private boolean completed;

    // Empty constructor is required by JPA
    public Task() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }
}
