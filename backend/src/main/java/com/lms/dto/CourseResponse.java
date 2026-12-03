
package com.lms.dto;

import java.math.BigDecimal;

public class CourseResponse {

    private Long id;
    private String title;
    private String description;
    private String instructor;
    private Integer durationInHours;
    private BigDecimal price;

    public CourseResponse() {
    }

    public CourseResponse(Long id, String title, String description,
                          String instructor, Integer durationInHours,
                          BigDecimal price) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.instructor = instructor;
        this.durationInHours = durationInHours;
        this.price = price;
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getInstructor() {
        return instructor;
    }

    public void setInstructor(String instructor) {
        this.instructor = instructor;
    }

    public Integer getDurationInHours() {
        return durationInHours;
    }

    public void setDurationInHours(Integer durationInHours) {
        this.durationInHours = durationInHours;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }
}
