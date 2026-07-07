import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Loader2 } from 'lucide-react';
import AuthLayout from '../../layouts/AuthLayout/AuthLayout';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { authApi, setAuthToken } from '../../api/client';

const GoogleIcon = () => (
  <svg className="google-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      const data = await authApi.signup(email, password);
      setAuthToken(data.access_token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create Your Account</h2>
          <p>Start discovering recipes with AI.</p>
        </div>

        {error && <div className="auth-error" style={{color: 'red', marginBottom: '1rem', textAlign: 'center'}}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <Input 
            id="name"
            type="text"
            label="Full Name"
            icon={User}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={isLoading}
          />
          <Input 
            id="email"
            type="email"
            label="Email Address"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />
          <Input 
            id="password"
            type="password"
            label="Password"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />
          <Input 
            id="confirmPassword"
            type="password"
            label="Confirm Password"
            icon={Lock}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            disabled={isLoading}
          />

          <div className="auth-options" style={{ marginBottom: '1.5rem', marginTop: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem' }}>
              <input type="checkbox" name="terms" required />
              <span>I agree to the Terms and Privacy Policy</span>
            </label>
          </div>

          <Button type="submit" variant="primary" size="lg" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }} disabled={isLoading}>
            {isLoading ? <Loader2 className="animate-spin" style={{ marginRight: '8px' }} /> : null}
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </Button>

          <div className="auth-divider">OR</div>

          <button 
            type="button" 
            className="google-btn" 
            disabled={isLoading}
            onClick={async () => {
              setIsLoading(true);
              try {
                const data = await authApi.mockGoogleLogin();
                setAuthToken(data.access_token);
                navigate('/dashboard');
              } catch (err) {
                setError(err.message);
                setIsLoading(false);
              }
            }}
          >
            <GoogleIcon />
            Continue with Google
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? 
          <Link to="/login" className="auth-link">
            Login
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Signup;
