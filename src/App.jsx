import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";
import Dashboard from "./components/Dashboard";
import ShippingForm from "./components/ShippingForm";
import Welcome from "./components/Welcome";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/dashboard"element={<Dashboard/>}/>
      <Route path="/shipping"element={<ShippingForm /> }/>
      <Route path="/"element={<Welcome/>}/>
    </Routes>
  );
}

export default App;