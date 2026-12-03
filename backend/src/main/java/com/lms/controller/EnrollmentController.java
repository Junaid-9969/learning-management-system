
package com.lms.controller;

import com.lms.dto.EnrollmentRequest;
import com.lms.dto.EnrollmentResponse;
import com.lms.service.EnrollmentService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    public EnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    // POST: Enroll student in a course
    @PostMapping("/enrollments")
    @ResponseStatus(HttpStatus.CREATED)
    public EnrollmentResponse enrollStudent(
            @Valid @RequestBody EnrollmentRequest request
    ) {
        return enrollmentService.enrollStudent(request);
    }

    // GET: Get all enrollments of a student
    @GetMapping("/students/{studentId}/enrollments")
    public List<EnrollmentResponse> getStudentEnrollments(
            @PathVariable String studentId
    ) {
        return enrollmentService.getStudentEnrollments(studentId);
    }
}
