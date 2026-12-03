
import { useState } from "react";

import { getStudentEnrollments } from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function MyEnrollments() {

    const [studentId, setStudentId] = useState("");
    const [enrollments, setEnrollments] = useState([]);

    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState("");

    const loadEnrollments = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");
            setSearched(false);

            const response = await getStudentEnrollments(studentId.trim());

            setEnrollments(response.data);
            setSearched(true);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to retrieve enrollments."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page">

            <section className="enrollment-header">
                <span className="hero-label">YOUR LEARNING SPACE</span>
                <h1>My Enrollments</h1>
                <p>Keep track of the courses you've joined.</p>
            </section>

            <form className="student-search" onSubmit={loadEnrollments}>

                <input
                    type="text"
                    placeholder="Enter your Student ID"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    required
                />

                <button type="submit" className="primary-button">
                    Find My Courses
                </button>

            </form>

            {loading && <Loader />}

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={loadEnrollments}
                />
            )}

            {!loading && searched && !error && enrollments.length === 0 && (
                <div className="empty-state">
                    <h3>No enrollments found</h3>
                    <p>You haven't enrolled in any courses yet.</p>
                </div>
            )}

            {!loading && enrollments.length > 0 && (
                <section className="enrollment-results">

                    <h2>Your Learning Progress</h2>

                    <div className="course-grid">
                        {enrollments.map((enrollment) => {
                            const course = enrollment.course;

                            return (
                                <div className="course-card" key={enrollment.id}>

                                    <div className="course-image">
                                        <span>ENROLLED</span>
                                        <span className="course-icon">🎓</span>
                                    </div>

                                    <div className="course-content">

                                        <h3>{course.title}</h3>

                                        <p className="course-description">
                                            {course.description}
                                        </p>

                                        <div className="course-meta">
                                            <span>{course.instructor}</span>
                                            <span>{course.durationInHours} hours</span>
                                        </div>

                                        <div className="enrollment-date">
                                            Enrolled: {new Date(
                                                enrollment.enrolledAt
                                            ).toLocaleDateString("en-IN")}
                                        </div>

                                        <strong>
                                            ₹{Number(course.price).toLocaleString("en-IN")}
                                        </strong>

                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </section>
            )}

        </div>
    );
}

export default MyEnrollments;
