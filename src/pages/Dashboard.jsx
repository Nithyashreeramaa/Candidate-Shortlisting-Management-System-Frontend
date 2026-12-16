
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

const API_URL = "https://candidate-shortlisting-management-system.onrender.com";

function Dashboard({ role }) {
    const navigate = useNavigate();

    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    // Fetch candidates
    const fetchCandidates = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                `${API_URL}/api/candidates`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCandidates(response.data.data || []);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load candidates."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        fetchCandidates();
    }, []);

    // Update candidate status (Recruiter only)
    const updateStatus = async (id, status) => {
        try {
            const response = await axios.patch(
                `${API_URL}/api/candidates/${id}/status`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCandidates((previousCandidates) =>
                previousCandidates.map((candidate) =>
                    candidate._id === id
                        ? response.data.data
                        : candidate
                )
            );

            alert("Candidate status updated successfully!");

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Failed to update candidate status."
            );
        }
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="dashboard-container">

            <header className="dashboard-header">
                <div>
                    <h1>Candidate Shortlisting Management System</h1>
                    <p>
                        {role === "RECRUITER"
                            ? "Recruiter Dashboard"
                            : "HR Dashboard"}
                    </p>
                </div>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </header>

            <main className="dashboard-content">

                <div className="candidate-heading">
                    <div>
                        <h2>Candidate Applications</h2>
                        <p>
                            Total Candidates: {candidates.length}
                        </p>
                    </div>

                    {role === "RECRUITER" && (
                        <button
                            className="add-button"
                            onClick={() => navigate("/add-candidate")}
                        >
                            + Add Candidate
                        </button>
                    )}
                </div>

                {loading && (
                    <p className="message">Loading candidates...</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {!loading && !error && candidates.length === 0 && (
                    <p className="message">No candidates found.</p>
                )}

                {!loading && !error && candidates.length > 0 && (
                    <div className="candidate-grid">

                        {candidates.map((candidate) => (

                            <div
                                className="candidate-card"
                                key={candidate._id}
                            >
                                <h3>{candidate.name}</h3>

                                <p>
                                    <strong>Email:</strong> {candidate.email}
                                </p>

                                <p>
                                    <strong>Phone:</strong> {candidate.phone}
                                </p>

                                <p>
                                    <strong>Skills:</strong>{" "}
                                    {candidate.skills.join(", ")}
                                </p>

                                <p>
                                    <strong>Experience:</strong>{" "}
                                    {candidate.experience} years
                                </p>

                                <p>
                                    <strong>Applied For:</strong>{" "}
                                    {candidate.appliedFor}
                                </p>

                                <p>
                                    <strong>Status:</strong>{" "}
                                    <span className={`status ${candidate.status.toLowerCase()}`}>
                                        {candidate.status}
                                    </span>
                                </p>

                                {role === "RECRUITER" &&
                                    candidate.status === "APPLIED" && (
                                        <div className="status-buttons">

                                            <button
                                                className="shortlist-button"
                                                onClick={() =>
                                                    updateStatus(
                                                        candidate._id,
                                                        "SHORTLISTED"
                                                    )
                                                }
                                            >
                                                Shortlist
                                            </button>

                                            <button
                                                className="reject-button"
                                                onClick={() =>
                                                    updateStatus(
                                                        candidate._id,
                                                        "REJECTED"
                                                    )
                                                }
                                            >
                                                Reject
                                            </button>

                                        </div>
                                    )}

                            </div>

                        ))}

                    </div>
                )}

            </main>

        </div>
    );
}

export default Dashboard;
