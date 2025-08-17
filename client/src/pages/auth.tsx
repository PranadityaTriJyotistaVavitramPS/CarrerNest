import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/auth.css'; 
import SignUpForm from '../components/signupForm';
import { useAuth } from '../context/authContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();
  const { setToken } = useAuth()

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/v1/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('token', data.token);
        setToken(data.token)
        navigate('/')
        alert('Login successful');
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('An error occurred during login');
    }
  };


  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <div className="auth-header">
          <Link to="/" className="auth-logo-link">
            <img 
              src="/images/Logo-CareerNest.svg" 
              alt="CareerNest Logo" 
              className="auth-logo"
            />
          </Link>
          <h2 className="auth-title">
            {isLogin ? 'Welcome Back' : 'Join CareerNest'}
          </h2>
          <p className="auth-subtext">
            {isLogin 
              ? 'Sign in to your account to continue your career journey' 
              : 'Create your account and start your career journey today'
            }
          </p>
        </div>

        <div className="auth-form-box">
          {isLogin ? (
            <form className="auth-form" onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email"
                className="auth-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="auth-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {errorMsg && <p className="auth-error">{errorMsg}</p>}
              <button type="submit" className="auth-button">Sign In</button>
            </form>
          ) : (
            <SignUpForm setIsLogin={setIsLogin} />
          )}

          <div className="auth-toggle">
            <p>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrorMsg('');
                }}
                className="auth-toggle-btn"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>

        <div className="auth-back-home">
          <Link to="/" className="auth-back-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Auth;
