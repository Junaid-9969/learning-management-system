
package com.lms.service;

import com.lms.dto.CourseResponse;
import com.lms.dto.EnrollmentRequest;
import com.lms.dto.EnrollmentResponse;

import com.lms.entity.Course;
import com.lms.entity.Enrollment;

import com.lms.exception.DuplicateEnrollmentException;
import com.lms.exception.ResourceNotFoundException;

import com.lms.repository.CourseRepository;
import com.lms.repository.EnrollmentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final CourseRepository courseRepository;

    public EnrollmentService(
            EnrollmentRepository enrollmentRepository,
            CourseRepository courseRepository
    ) {
        this.enrollmentRepository = enrollmentRepository;
        this.courseRepository = courseRepository;
    }

    // Enroll a student in a course
    public EnrollmentResponse enrollStudent(EnrollmentRequest request) {

        String studentId = request.getStudentId().trim();
        Long courseId = request.getCourseId();

        // Check whether the course exists
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Course not found with ID: " + courseId
                ));

        // Check duplicate enrollment
        boolean alreadyEnrolled =
                enrollmentRepository.existsByStudentIdAndCourse_Id(
                        studentId,
                        courseId
                );

        if (alreadyEnrolled) {
            throw new DuplicateEnrollmentException(
                    "Student " + studentId
                    + " is already enrolled in course " + courseId
            );
        }

        // Create enrollment
        Enrollment enrollment = new Enrollment(studentId, course);

        Enrollment savedEnrollment =
                enrollmentRepository.save(enrollment);

        return mapToResponse(savedEnrollment);
    }

    // Get all enrollments of a student
    @Transactional(readOnly = true)
    public List<EnrollmentResponse> getStudentEnrollments(
            String studentId
    ) {

        if (studentId == null || studentId.isBlank()) {
            throw new IllegalArgumentException(
                    "Student ID cannot be blank"
            );
        }

        List<Enrollment> enrollments =
                enrollmentRepository.findByStudentId(studentId.trim());

        return enrollments.stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Convert Enrollment Entity into Response DTO
    private EnrollmentResponse mapToResponse(Enrollment enrollment) {

        Course course = enrollment.getCourse();

        CourseResponse courseResponse = new CourseResponse(
                course.getId(),
                course.getTitle(),
                course.getDescription(),
                course.getInstructor(),
                course.getDurationInHours(),
                course.getPrice()
        );

        return new EnrollmentResponse(
                enrollment.getId(),
                enrollment.getStudentId(),
                courseResponse,
                enrollment.getEnrolledAt()
        );
    }
}
