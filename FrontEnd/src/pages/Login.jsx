import '../styles/pages/Login.css';
import Input from '../components/Input';
import Button from '../components/Button';
import LoginFooter from '../components/LoginFooter';
function Login() {
  return (
    <main className="login-page">
      <div className="login-content">
        <h1 className="login-title">Welcome back</h1>
        <p className="login-subtitle">Access your academic portfolio</p>
      </div>
      <div className="login-form">
        <Input
          label="University Email"
          type="email"
          name="Universityemail"
          placeholder="john.doe@university.edu"
        />

        <Input className="login-password"
          label="Password"
          type="password"
          name="password"
          placeholder="........"
        />

        <div className="login-remember">
          <Input type="checkbox" />
          <p>Remember Me</p>
        </div>

        <Button>Login</Button>
      </div>

      <LoginFooter />
    </main>
  );
}

export default Login;

