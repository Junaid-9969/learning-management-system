
import { useEffect, useState } from "react";

import { getCourses } from "../services/api";
import CourseCard from "../components/CourseCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function CourseList() {

    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadCourses = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getCourses(page, 6, search);

            setCourses(response.data.content);
            setTotalPages(response.data.totalPages);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load courses. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCourses();
    }, [page, search]);

    return (
        <div className="page">

            <section className="hero">
                <span className="hero-label">YOUR LEARNING JOURNEY STARTS HERE</span>

                <h1>Discover courses that <span>move you forward.</span></h1>

                <p>
                    Explore practical courses, learn new skills and
                    take the next step in your career.
                </p>
            </section>

            <section className="course-section">

                <div className="section-heading">
                    <div>
                        <h2>Explore Courses</h2>
                        <p>Find the right course for your goals.</p>
                    </div>
                </div>

                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search courses by title..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(0);
                        }}
                    />
                    <span>⌕</span>
                </div>

                {loading ? (
                    <Loader />
                ) : error ? (
                    <ErrorMessage
                        message={error}
                        onRetry={loadCourses}
                    />
                ) : courses.length === 0 ? (
                    <div className="empty-state">
                        <h3>No courses found</h3>
                        <p>Try another search or check back later.</p>
                    </div>
                ) : (
                    <>
                        <div className="course-grid">
                            {courses.map((course) => (
                                <CourseCard
                                    key={course.id}
                                    course={course}
                                />
                            ))}
                        </div>

                        <div className="pagination">

                            <button
                                disabled={page === 0}
                                onClick={() => setPage(page - 1)}
                            >
                                Previous
                            </button>

                            <span>
                                Page {page + 1} of {totalPages}
                            </span>

                            <button
                                disabled={page + 1 >= totalPages}
                                onClick={() => setPage(page + 1)}
                            >
                                Next
                            </button>

                        </div>
                    </>
                )}

            </section>

        </div>
    );
}

export default CourseList;
