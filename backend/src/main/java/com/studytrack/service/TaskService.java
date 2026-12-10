package com.studytrack.service;

import com.studytrack.model.Task;
import com.studytrack.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

// @Service = business logic layer
@Service
public class TaskService {

    private final TaskRepository taskRepository;

    // Dependency injection: Spring gives us the repository object
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // SELECT * FROM tasks
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    // INSERT INTO tasks ...
    public Task addTask(Task task) {
        task.setId(null);          // make sure a NEW row is created
        task.setCompleted(false);  // new tasks always start as pending
        return taskRepository.save(task);
    }

    // UPDATE tasks SET completed = ? WHERE id = ?
    // Returns empty if the task does not exist
    public Optional<Task> updateTaskStatus(Long id, boolean completed) {
        Optional<Task> found = taskRepository.findById(id);
        if (found.isPresent()) {
            Task task = found.get();
            task.setCompleted(completed);
            taskRepository.save(task);
        }
        return found;
    }

    // DELETE FROM tasks WHERE id = ?
    // Returns false if the task does not exist
    public boolean deleteTask(Long id) {
        if (!taskRepository.existsById(id)) {
            return false;
        }
        taskRepository.deleteById(id);
        return true;
    }
}
