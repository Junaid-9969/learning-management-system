
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getCourseById, enrollStudent } from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function CourseDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [studentId, setStudentId] = useState("");
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    const loadCourse = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getCourseById(id);
            setCourse(response.data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load course details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCourse();
    }, [id]);

    const handleEnroll = async (e) => {
        e.preventDefault();

        try {
            setEnrolling(true);
            setMessage("");

            await enrollStudent(studentId.trim(), course.id);

            setSuccess(true);
            setMessage("Successfully enrolled! You can view this course in My Enrollments.");

        } catch (err) {
            setSuccess(false);
            setMessage(
                err.response?.data?.message ||
                "Enrollment failed. Please try again."
            );
        } finally {
            setEnrolling(false);
        }
    };

    if (loading) return <Loader />;

    if (error) {
        return <ErrorMessage message={error} onRetry={loadCourse} />;
    }

    if (!course) return null;

    return (
        <div className="page details-page">

            <button
                className="back-button"
                onClick={() => navigate("/")}
            >
                ← Back to Courses
            </button>

            <div className="details-layout">

                <div className="details-main">

                    <span className="course-category">COURSE DETAILS</span>

                    <h1>{course.title}</h1>

                    <p className="details-description">
                        {course.description}
                    </p>

                    <div className="details-info">
                        <div>
                            <span>Instructor</span>
                            <strong>{course.instructor}</strong>
                        </div>

                        <div>
                            <span>Duration</span>
                            <strong>{course.durationInHours} Hours</strong>
                        </div>
                    </div>

                </div>

                <div className="enrollment-panel">

                    <h2>Enroll in this course</h2>

                    <div className="price">
                        ₹{Number(course.price).toLocaleString("en-IN")}
                    </div>

                    <p>Enter your Student ID to continue.</p>

                    <form onSubmit={handleEnroll}>

                        <label>Student ID</label>

                        <input
                            type="text"
                            placeholder="Example: STU101"
                            value={studentId}
                            onChange={(e) => setStudentId(e.target.value)}
                            required
                        />

                        <button
                            type="submit"
                            className="primary-button full-button"
                            disabled={enrolling}
                        >
                            {enrolling ? "Enrolling..." : "Enroll Now"}
                        </button>

                    </form>

                    {message && (
                        <div className={success ? "success-message" : "error-message"}>
                            {message}
                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}

export default CourseDetails;
