
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar.jsx";

// Dummy components for testing
const Home = () => <div><h2>Home Page</h2></div>;
const Login = () => <div><h2>Login Page</h2></div>;
const Signup = () => <div><h2>Sign Up Page</h2></div>;

function App() {
  return (
    <BrowserRouter>
      <Navbar /> 
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;