import React, { useState } from "react";
import Login from "./components/Login";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

function App() {

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [refresh, setRefresh] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);

  const refreshData = () => {
    setRefresh(!refresh);
  };

  const handleLogin = (jwt) => {
    localStorage.setItem("token", jwt);
    setToken(jwt);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  if(!token){
    return <Login onLogin={handleLogin} />;
  }

  return (

    <div>

      <header className="navbar">
        <h2>Employee Management Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="main-container">

        <AddEmployee
          refresh={refreshData}
          editEmployee={editEmployee}
        />

        <EmployeeList
          refresh={refresh}
          refreshData={refreshData}
          setEditEmployee={setEditEmployee}
        />

      </div>

    </div>

  );
}

export default App;