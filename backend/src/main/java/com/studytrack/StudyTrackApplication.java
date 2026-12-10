package com.studytrack;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// @SpringBootApplication = starts Spring Boot, auto-configuration and component scanning
@SpringBootApplication
public class StudyTrackApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudyTrackApplication.class, args);
    }
}
