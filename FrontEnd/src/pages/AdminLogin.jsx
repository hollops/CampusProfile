import Input from '../components/Input';
import Button from '../components/Button';
import '../styles/pages/AdminLogin.css';
function AdminLogin() {
  return (
    <main className="admin-login">
      <h1>Admin Login</h1>
      <form>
        <Input
          label=" Email"
          type="email"
          name="Universityemail"
          placeholder="john.doe@university.edu"
        />

        <Input
          className="login-password"
          label="Password"
          type="password"
          name="password"
          placeholder="........"
        />
        <Button type="submit">Login</Button>

      </form>
    </main>
  );
}

export default AdminLogin;
