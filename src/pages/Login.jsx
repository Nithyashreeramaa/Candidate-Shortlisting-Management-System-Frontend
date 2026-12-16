
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Login.css';

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/auth/login', {
                email: email.trim(),
                password
            });

            const token = response.data.token;
            const user = response.data.user;

            if (!token || !user || !user.role) {
                setError('Invalid login response from server.');
                return;
            }

            const role = user.role.toUpperCase();

            if (role !== 'RECRUITER' && role !== 'HR') {
                setError('Invalid user role.');
                return;
            }

            // Clear any previous login session
            localStorage.removeItem('token');
            localStorage.removeItem('user');

            // Save the current user's details
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            // Redirect according to the actual backend role
            if (role === 'RECRUITER') {
                navigate('/recruiter/dashboard', { replace: true });
            } else {
                navigate('/hr/dashboard', { replace: true });
            }

        } catch (err) {
            setError(
                err.response?.data?.message || 'Login failed.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Login</h2>
                <p>Welcome back!</p>

                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <p>
                    Don't have an account? <Link to="/register">Register</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
