import { Link } from "react-router-dom";
import Button from "./Button";

function Navbar({}) {
  return (
    <nav className="navbar">
      <span className="brand">CampusProfile</span>
      
      <Link to="/register" className="nav-link-button">
        <Button className="nav-button">Get Started</Button>
      </Link>
    </nav>
  );
}

export default Navbar;
