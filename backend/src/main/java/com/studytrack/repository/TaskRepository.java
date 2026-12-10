package com.studytrack.repository;

import com.studytrack.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

// JpaRepository<Task, Long> gives ready-made methods:
// findAll(), findById(), save(), deleteById(), existsById() ...
// No SQL or implementation needed - Spring creates it automatically.
public interface TaskRepository extends JpaRepository<Task, Long> {
}
