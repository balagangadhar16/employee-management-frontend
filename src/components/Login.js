import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login({ onLogin }) {

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const login = () => {

    axios.post("http://localhost:8080/auth/login",{
        username,
        password
    })
    .then(res=>{
        onLogin(res.data);
    })
    .catch(()=>{
        setError("Invalid username or password");
    });

  }

  return (

    <div className="login-page">

      <div className="login-card">

        <h2>Employee Management</h2>
        <p>Login to continue</p>

        {error && <p className="error">{error}</p>}

        <input
          placeholder="Username"
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={login}>
          Login
        </button>

      </div>

    </div>

  )
}

export default Login;