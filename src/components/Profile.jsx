import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("shippingPartner"));

  const handleLogout = () => {
    navigate("/");
  };

  if (!user) {
    return (
      <div className="container">
        <div className="card">
          <h2>No Profile Found</h2>
          <button onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Shipping Partner Profile</h1>

        <p><strong>Name:</strong> {user.fullName}</p>
        <p><strong>Mobile:</strong> {user.mobile}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Aadhaar:</strong> {user.aadhaar}</p>
        <p><strong>PAN:</strong> {user.pan}</p>
        <p><strong>Driving Licence:</strong> {user.dl}</p>
        <p><strong>City:</strong> {user.city}</p>
        <p><strong>State:</strong> {user.state}</p>
        <p><strong>Address:</strong> {user.address}</p>
        <p><strong>Pincode:</strong> {user.pincode}</p>
        <p><strong>Vehicle:</strong> {user.vehicle}</p>

        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>

        <br />
        <br />

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;