import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function ShippingForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    aadhaar: "",
    pan: "",
    dl: "",
    city: "",
    state: "",
    address: "",
    pincode: "",
    vehicle: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const oldUser = 
    JSON.parse(localStorage.getItem("shippingPartner"));
    const updateUser ={
        ...oldUser,
        ...form,
    };

    localStorage.setItem(
      "shippingPartner",
      JSON.stringify(form)
    );

    alert("Profile Created Successfully");
    navigate("/profile");
  };

  return (

    <>
    <Navbar/>

    <div className="container">
      <div className="card">

        <h2>Shipping Partner Details</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="aadhaar"
            placeholder="Aadhaar Number"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="pan"
            placeholder="PAN Number"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="dl"
            placeholder="Driving Licence Number"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            onChange={handleChange}
            required
          />

          <textarea
            name="address"
            placeholder="Address"
            rows="3"
            onChange={handleChange}
            required
          ></textarea>

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            onChange={handleChange}
            required
          />

          <select
            name="vehicle"
            onChange={handleChange}
            required
          >
            <option value="">Select Vehicle</option>
            <option value="Bike">Bike</option>
            <option value="Scooty">Scooty</option>
            <option value="Cycle">Cycle</option>
          </select>

          <label>Upload Aadhaar</label>
          <input type="file" />

          <label>Upload PAN</label>
          <input type="file" />

          <label>Upload Driving Licence</label>
          <input type="file" />

          <label>Profile Photo</label>
          <input type="file" />

          <button type="submit">
            Save & Continue
          </button>

        </form>

      </div>
    </div>
    </>
  );
}

export default ShippingForm;