
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import CourseList from "./pages/CourseList";
import CourseDetails from "./pages/CourseDetails";
import MyEnrollments from "./pages/MyEnrollments";
import AddCourse from "./pages/AddCourse";

function App() {
    return (
        <>
            <Navbar />

            <main className="main-container">
                <Routes>
                    <Route path="/" element={<CourseList />} />

                    <Route
                        path="/courses/:id"
                        element={<CourseDetails />}
                    />

                    <Route
                        path="/my-enrollments"
                        element={<MyEnrollments />}
                    />
                    <Route path="/admin/add-course" element={<AddCourse />} />

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
        </>
    );
}

export default App;
