
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCourse } from "../services/api";

function AddCourse() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    instructor: "",
    durationInHours: "",
    price: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      Number(formData.durationInHours) <= 0 ||
      Number(formData.price) < 0
    ) {
      setError("Duration must be greater than 0 and price cannot be negative.");
      return;
    }

    try {
      setLoading(true);

      const courseData = {
        ...formData,
        durationInHours: Number(formData.durationInHours),
        price: Number(formData.price),
      };

      await createCourse(courseData);

      setSuccess("Course added successfully!");

      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (err) {
      const message = err.response?.data?.message;

      setError(
        message || "Unable to add course. Please check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-course-page">
      <div className="add-course-container">
        <h1>Add New Course</h1>
        <p>Enter the course details to publish it on LearnHub.</p>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit} className="add-course-form">
          <label>Course Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter course title"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter course description"
            rows="4"
            required
          />

          <label>Instructor</label>
          <input
            type="text"
            name="instructor"
            value={formData.instructor}
            onChange={handleChange}
            placeholder="Enter instructor name"
            required
          />

          <label>Duration (Hours)</label>
          <input
            type="number"
            name="durationInHours"
            value={formData.durationInHours}
            onChange={handleChange}
            placeholder="Enter duration"
            min="1"
            required
          />

          <label>Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Enter course price"
            min="0"
            step="0.01"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Adding Course..." : "Add Course"}
          </button>

          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddCourse;
