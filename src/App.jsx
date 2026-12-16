
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddCandidate from './pages/AddCandidate';

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Default page */}
                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                {/* Authentication */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Recruiter Dashboard */}
                <Route
                    path="/recruiter/dashboard"
                    element={<Dashboard role="RECRUITER" />}
                />

                {/* HR Dashboard */}
                <Route
                    path="/hr/dashboard"
                    element={<Dashboard role="HR" />}
                />

                {/* Add Candidate */}
                <Route
                    path="/add-candidate"
                    element={<AddCandidate />}
                />

                {/* Invalid routes */}
                <Route
                    path="*"
                    element={<Navigate to="/login" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
