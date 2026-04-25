import { useState } from 'react';
import './Auth.css';

function Auth({ onLogin }) {
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { username, email, password } = formData;

        if (isLoginMode) {
            // Login Logic
            if (!username || !password) {
                setError('Please enter username and password');
                return;
            }

            const storedUsers = JSON.parse(localStorage.getItem('users')) || {};
            if (storedUsers[username] && storedUsers[username].password === password) {
                onLogin(username);
            } else {
                setError('Invalid username or password');
            }
        } else {
            // Registration Logic
            if (!username || !email || !password) {
                setError('Please fill all fields');
                return;
            }

            const storedUsers = JSON.parse(localStorage.getItem('users')) || {};
            if (storedUsers[username]) {
                setError('User already exists. Please login.');
                return;
            }

            storedUsers[username] = { email, password };
            localStorage.setItem('users', JSON.stringify(storedUsers));

            // Auto-login after registration
            onLogin(username);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>{isLoginMode ? 'Welcome Back' : 'Create Account'}</h2>
                    <p>{isLoginMode ? 'Login to access the portal' : 'Register for an account'}</p>
                </div>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Enter your username"
                        />
                    </div>

                    {!isLoginMode && (
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                        />
                    </div>

                    <button type="submit" className="auth-submit-btn">
                        {isLoginMode ? 'Login' : 'Register'}
                    </button>
                </form>

                <div className="auth-switcher">
                    <p>
                        {isLoginMode ? "Don't have an account? " : "Already have an account? "}
                        <button
                            type="button"
                            className="switch-btn"
                            onClick={() => setIsLoginMode(!isLoginMode)}
                        >
                            {isLoginMode ? 'Create one' : 'Login here'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Auth;
