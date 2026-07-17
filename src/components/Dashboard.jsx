import{useNavigate} from "react-router-dom";
import Navbar from "./Navbar";

import Footer from "./Footer";

function Dashboard() {
  const partner = JSON.parse(localStorage.getItem("shippingPartner"));
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <h1>Partner Dashboard</h1>

        <p>
          Welcome back, <b>{partner?.fullName || "Delivery Partner"}</b> 👋
        </p>

        <div className="dashboard-cards">

          <div className="card">
            <h3>Total Deliveries</h3>
            <h2>128</h2>
          </div>

          <div className="card">
            <h3>Today's Orders</h3>
            <h2>12</h2>
          </div>

          <div className="card">
            <h3>Weekly Earnings</h3>
            <h2>₹8,450</h2>
          </div>

          <div className="card">
            <h3>Status</h3>
            <h2 className="active">🟢 Active</h2>
          </div>

        </div>

        <div className="profile-card">

          <h2>Partner Profile</h2>

          <p><b>Name:</b> {partner?.fullName}</p>
          <p><b>Mobile:</b> {partner?.mobile}</p>
          <p><b>Email:</b> {partner?.email}</p>
          <p><b>Vehicle:</b> {partner?.vehicle}</p>
          <p><b>Vehicle No:</b> {partner?.vehicleNumber}</p>

          <p><b>Address:</b> {partner?.house}, {partner?.street}</p>
          <p><b>City:</b> {partner?.city}</p>
          <p><b>State:</b> {partner?.state}</p>
          <p><b>Pincode:</b> {partner?.pincode}</p>

        </div>

        <div className="orders-card">

          <h2>Recent Deliveries</h2>

          <table className="orders-table">

            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>#1001</td>
                <td>Rahul Sharma</td>
                <td>Delivered</td>
              </tr>

              <tr>
                <td>#1002</td>
                <td>Amit Verma</td>
                <td>Delivered</td>
              </tr>

              <tr>
                <td>#1003</td>
                <td>Priya Singh</td>
                <td>On the Way</td>
              </tr>

            </tbody>

          </table>

        </div>

        <div className="dashboard-buttons">

          <button className="hero-btn" onClick={()=> navigate("/profile")}>
            View Profile
          </button>

          <button
            className="back-btn"
            onClick={() => {
              localStorage.removeItem("shippingPartner");
              window.location.href = "/";
            }}
          >
            Logout
          </button>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Dashboard;