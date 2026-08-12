import '../styles/pages/Login.css';
import { useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';
import LoginFooter from '../components/LoginFooter';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/auth/loginuser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Login failed');
        return;
      }

      setSuccess('Login successful!');

      const student = data.student || {
        Fullname: '',
        Universityemail: email,
        matricnumber: '',
        faculty: '',
        Department: '',
        Level: '',
      };

      localStorage.setItem('studentData', JSON.stringify(student));
      if (rememberMe) {
        localStorage.setItem('rememberEmail', email);
      }

      // Redirect to dashboard after successful login
      setTimeout(() => {
        window.location.href = '/student/dashboard';
      }, 1500);
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-content">
        <h1 className="login-title">Welcome back</h1>
        <p className="login-subtitle">Access your academic portfolio</p>
      </div>
      <form className="login-form" onSubmit={handleLogin}>
        {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
        {success && <div className="success-message" style={{ color: 'green', marginBottom: '10px' }}>{success}</div>}

        <Input
          label="University Email"
          type="email"
          name="Universityemail"
          placeholder="john.doe@university.edu"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Input
          className="login-password"
          label="Password"
          type="password"
          name="password"
          placeholder="........"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="login-remember">
          <Input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <p>Remember Me</p>
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </Button>
      </form>

      <LoginFooter />
    </main>
  );
}

export default Login;

