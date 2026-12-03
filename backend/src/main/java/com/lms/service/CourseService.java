
package com.lms.service;

import com.lms.dto.CourseRequest;
import com.lms.dto.CourseResponse;
import com.lms.entity.Course;
import com.lms.exception.ResourceNotFoundException;
import com.lms.repository.CourseRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    // Create a new course
    public CourseResponse createCourse(CourseRequest request) {

        Course course = new Course(
                request.getTitle(),
                request.getDescription(),
                request.getInstructor(),
                request.getDurationInHours(),
                request.getPrice()
        );

        Course savedCourse = courseRepository.save(course);

        return mapToResponse(savedCourse);
    }

    // Get all courses with pagination and optional search
    @Transactional(readOnly = true)
    public Page<CourseResponse> getAllCourses(
            int page,
            int size,
            String search
    ) {

        if (page < 0) {
            throw new IllegalArgumentException(
                    "Page number cannot be negative"
            );
        }

        if (size < 1 || size > 100) {
            throw new IllegalArgumentException(
                    "Page size must be between 1 and 100"
            );
        }

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by(Sort.Direction.DESC, "id")
        );

        Page<Course> courses;

        if (search != null && !search.isBlank()) {
            courses = courseRepository
                    .findByTitleContainingIgnoreCase(search.trim(), pageable);
        } else {
            courses = courseRepository.findAll(pageable);
        }

        return courses.map(this::mapToResponse);
    }

    // Get course by ID
    @Transactional(readOnly = true)
    public CourseResponse getCourseById(Long id) {

        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Course not found with ID: " + id
                ));

        return mapToResponse(course);
    }

    // Convert Entity into DTO
    private CourseResponse mapToResponse(Course course) {

        return new CourseResponse(
                course.getId(),
                course.getTitle(),
                course.getDescription(),
                course.getInstructor(),
                course.getDurationInHours(),
                course.getPrice()
        );
    }
}
