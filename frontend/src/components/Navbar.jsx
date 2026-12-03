
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-inner">

                <Link to="/" className="brand">
                    <span className="brand-icon">L</span>
                    LearnHub
                </Link>

                <div className="nav-links">
                    <NavLink to="/" end>
                        Explore Courses
                    </NavLink>

                    <NavLink to="/my-enrollments">
                        My Enrollments
                    </NavLink>
                    <NavLink to="/admin/add-course">Add Course</NavLink>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
