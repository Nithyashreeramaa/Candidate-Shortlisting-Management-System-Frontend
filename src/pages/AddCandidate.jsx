
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "https://candidate-shortlisting-management-system.onrender.com";

function AddCandidate() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        skills: "",
        experience: "",
        appliedFor: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const token = localStorage.getItem("token");

            await axios.post(
                `${API_URL}/api/candidates`,
                {
                    ...formData,
                    skills: formData.skills.split(",").map(skill => skill.trim()),
                    experience: Number(formData.experience)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Candidate added successfully!");
            navigate('/recruiter/dashboard');

        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to add candidate."
            );
        }
    };

    return (
        <div className="add-candidate">
            <h2>Add Candidate</h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />

                <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />

                <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />

                <input name="skills" placeholder="Skills (Python, Java, MongoDB)" value={formData.skills} onChange={handleChange} required />

                <input name="experience" type="number" min="0" placeholder="Experience (years)" value={formData.experience} onChange={handleChange} required />

                <input name="appliedFor" placeholder="Job Role" value={formData.appliedFor} onChange={handleChange} required />

                <button type="submit">Add Candidate</button>
            </form>
        </div>
    );
}

export default AddCandidate;
