
import { Link } from "react-router-dom";

function CourseCard({ course }) {
    return (
        <div className="course-card">

            <div className="course-image">
                <span>LEARN</span>
                <span className="course-icon">📚</span>
            </div>

            <div className="course-content">
                <span className="course-category">PROFESSIONAL COURSE</span>

                <h3>{course.title}</h3>

                <p className="course-description">
                    {course.description}
                </p>

                <div className="course-meta">
                    <span>👨‍🏫 {course.instructor}</span>
                    <span>⏱ {course.durationInHours} hours</span>
                </div>

                <div className="course-footer">
                    <strong>₹{Number(course.price).toLocaleString("en-IN")}</strong>

                    <Link to={`/courses/${course.id}`} className="details-button">
                        View Details →
                    </Link>
                </div>
            </div>

        </div>
    );
}

export default CourseCard;
