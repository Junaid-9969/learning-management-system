
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8085/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Course APIs
export const getCourses = (page = 0, size = 6, search = "") => {
    return API.get("/courses", {
        params: { page, size, search: search || undefined }
    });
};

export const getCourseById = (id) => {
    return API.get(`/courses/${id}`);
};

export const createCourse = (courseData) => {
    return API.post("/courses", courseData);
};

// Enrollment APIs
export const enrollStudent = (studentId, courseId) => {
    return API.post("/enrollments", {
        studentId,
        courseId
    });
};

export const getStudentEnrollments = (studentId) => {
    return API.get(`/students/${studentId}/enrollments`);
};

export default API;
