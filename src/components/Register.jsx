import { useState } from "react";
import { generatePath, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    dob: "",
    password: "",
    confirmPassword: "",
    gender: "",

    house: "",
    street: "",
    city: "",
    state: "",
    pincode: "",

    aadhaar: "",
    pan: "",
    dl: "",

    vehicle: "",
    vehicleNumber: "",

    accountHolder: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
  });
  const [otp,setOtp] = useState("");
  const[generatedOtp,setGeneratedOtp] = 
  useState("");
  const[verified,setVerified] =
  useState(false);


const handleVerifyOtp =() => {
  if(otp === generatedOtp) {
    setVerified(true);
    alert("OTP Verified Successfully");

  }else{
    alert("Invalid OTP")
  }
};
const handleSendOtp = () =>{
  const demoOtp = "894919"
  setGeneratedOtp (demoOtp);

  alert ("Demo OTP:" + demoOtp)
};





  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "shippingPartner",
      JSON.stringify(form)
    );

    alert("Registration Successful");
    navigate("/dashboard");
  };

  return (
    <>
      <Navbar />

      <div className="register-page">
        <div className="register-container">

          <h1>Partner Registration</h1>

          <p>
            Complete all steps to start delivering with UdrCrafts.
          </p>

          <div className="progress-bar">

            <div className="step active">
              <span>1</span>
              <p>Personal</p>
            </div>

            <div className="step">
              <span>2</span>
              <p>Address</p>
            </div>

            <div className="step">
              <span>3</span>
              <p>Identity</p>
            </div>

            <div className="step">
              <span>4</span>
              <p>Vehicle</p>
            </div>

            <div className="step">
              <span>5</span>
              <p>Bank</p>
            </div>

          </div>

          <form onSubmit={handleSubmit}>

            <h2>Personal Details</h2>

            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Enter Full Name"
              required
            />

            <label>Mobile Number</label>

            <div className="mobile-box">
              <input
                type="text"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                placeholder="Enter Mobile Number"
                required
              />

              <button type="button" className="otp-btn"  onClick ={handleSendOtp}>
                Send OTP
              </button>
              <input type="text" placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}/>
              <button type="button" onClick = {handleVerifyOtp}>Verify OTP</button>
            </div>

            <label>Email</label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter Email"
              required
            />

            <label>Date of Birth</label>

            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
            />

            <label>Password</label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter Password"
            />

            <label>Confirm Password</label>

            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
            />

            <label>Gender</label>

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <hr />


            <h2>Address Details</h2>

            <label>House / Flat No.</label>
            <input
              type="text"
              name="house"
              value={form.house}
              onChange={handleChange}
              placeholder="House / Flat No."
            />

            <label>Street / Area</label>
            <input
              type="text"
              name="street"
              value={form.street}
              onChange={handleChange}
              placeholder="Street / Area"
            />

            <label>City</label>
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Enter City"
            />

            <label>State</label>
            <input
              type="text"
              name="state"
              value={form.state}
              onChange={handleChange}
              placeholder="Enter State"
            />

            <label>Pincode</label>
            <input
              type="text"
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              placeholder="Enter Pincode"
            />

            <hr />

            <h2>Identity Verification</h2>

            <label>Aadhaar Number</label>
            <input
              type="text"
              name="aadhaar"
              value={form.aadhaar}
              onChange={handleChange}
              placeholder="Enter Aadhaar Number"
            />

            <label>PAN Number</label>
            <input
              type="text"
              name="pan"
              value={form.pan}
              onChange={handleChange}
              placeholder="Enter PAN Number"
            />

            <label>Driving Licence Number</label>
            <input
              type="text"
              name="dl"
              value={form.dl}
              onChange={handleChange}
              placeholder="Enter Driving Licence Number"
            />

            <label>Upload Aadhaar</label>
            <input type="file" />

            <label>Upload PAN</label>
            <input type="file" />

            <label>Upload Driving Licence</label>
            <input type="file" />

            <hr />

            <h2>Vehicle Details</h2>

<label>Vehicle Type</label>
<select
  name="vehicle"
  value={form.vehicle}
  onChange={handleChange}
>
  <option value="">Select Vehicle</option>
  <option value="Bike">Bike</option>
  <option value="Scooter">Scooter</option>
  <option value="Cycle">Cycle</option>
  <option value="Car">Car</option>
</select>

<label>Vehicle Number</label>
<input
  type="text"
  name="vehicleNumber"
  value={form.vehicleNumber}
  onChange={handleChange}
  placeholder="Enter Vehicle Number"
/>

<hr />

<h2>Bank Details</h2>

<label>Account Holder Name</label>
<input
  type="text"
  name="accountHolder"
  value={form.accountHolder}
  onChange={handleChange}
  placeholder="Enter Account Holder Name"
/>

<label>Bank Name</label>
<input
  type="text"
  name="bankName"
  value={form.bankName}
  onChange={handleChange}
  placeholder="Enter Bank Name"
/>

<label>Account Number</label>
<input
  type="text"
  name="accountNumber"
  value={form.accountNumber}
  onChange={handleChange}
  placeholder="Enter Account Number"
/>

<label>IFSC Code</label>
<input
  type="text"
  name="ifsc"
  value={form.ifsc}
  onChange={handleChange}
  placeholder="Enter IFSC Code"
/>

<label>Upload Passbook / Cancelled Cheque</label>
<input type="file" />

<div className="form-buttons">

  <button
    type="reset"
    className="back-btn"
  >
    Reset
  </button>

  <button
    type="submit"
    className="continue-btn"
  >
    Register Partner
  </button>

</div>

          </form>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Register;