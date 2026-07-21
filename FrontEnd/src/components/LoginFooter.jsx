function LoginFooter() {
  return (
    <footer>
      <div className="login-footer">
        <p>Don't have an account?</p>
       <a className="reg-link" href="/register">Register as a Student</a>
      </div>
      <div className="login-links">
        <a href="/terms">Terms of Service</a>{"."}
        <a href="/privacy">Privacy Policy</a> {"."}
        <a href="/support">Support</a>
      </div>
      <p className="login-end"> © 2026 CampusProfile University Systems.</p>
    </footer>

  );
}
export default LoginFooter;