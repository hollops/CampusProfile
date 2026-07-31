import '../styles/pages/EditProfile.css';
import Navbar1 from "../components/Navbar1";
import Image from "../components/image";
import input from "../components/input";
import select from "../components/select";
import Button from "../components/Button";
function EditProfile() {
  return (
    <main>
      <Navbar1 />
      <Button className="back-button" onClick={() => window.history.back()}>
        Back to Dashboard
      </Button>
      <div>
        <h1>Edit Profile</h1>
        <p>Manage your academic identity and account security.</p>
      </div>
      <div className="edit-profile-container">
         <Image
            src="https://cdn.pixabay.com/photo/2018/04/18/18/56/user-3331257_1280.png"
            alt="Profile"
            className="profile-picture"
          />
      </div>
      






    </main>
  );
}

export default EditProfile;

