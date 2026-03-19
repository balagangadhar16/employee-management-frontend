import React, { useEffect, useState } from "react";
import { addEmployee, updateEmployee } from "../services/EmployeeService";

function AddEmployee({ refresh, editEmployee }) {

  const [employee, setEmployee] = useState({
    name: "",
    password: "",
    salary: "",
    gender: "",
    age: ""
  });

  useEffect(() => {
    if(editEmployee){
      setEmployee(editEmployee);
    }
  }, [editEmployee]);

  const handleChange = (e) => {
    setEmployee({...employee, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if(employee.id){
      updateEmployee(employee.id, employee).then(()=>{
        refresh();
      });
    } else {
      addEmployee(employee).then(()=>{
        refresh();
      });
    }

    setEmployee({
      name:"",
      password:"",
      salary:"",
      gender:"",
      age:""
    });
  };

  return (

    <div className="card">

      <h2>{employee.id ? "Update Employee" : "Add Employee"}</h2>

      <form onSubmit={handleSubmit}>

        <input name="name"
        placeholder="Name"
        value={employee.name}
        onChange={handleChange}/>

        <input name="password"
        placeholder="Password"
        value={employee.password}
        onChange={handleChange}/>

        <input name="salary"
        placeholder="Salary"
        value={employee.salary}
        onChange={handleChange}/>

        <input name="gender"
        placeholder="Gender"
        value={employee.gender}
        onChange={handleChange}/>

        <input name="age"
        placeholder="Age"
        value={employee.age}
        onChange={handleChange}/>

        <button className="add-btn">
          {employee.id ? "Update Employee" : "Add Employee"}
        </button>

      </form>

    </div>
  );
}

export default AddEmployee;