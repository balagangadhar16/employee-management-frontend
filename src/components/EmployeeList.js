import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../services/EmployeeService";

function EmployeeList({ refresh, refreshData, setEditEmployee }) {

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const loadEmployees = () => {
    getEmployees().then((response) => {
      setEmployees(response.data);
    });
  };

  useEffect(() => {
    loadEmployees();
  }, [refresh]);

  const removeEmployee = (id) => {
    deleteEmployee(id).then(() => {
      refreshData();
    });
  };

  return (

    <div className="card">

      <h2>Employee List</h2>

      {/* Search Bar */}

      <div className="search-box">
        <input
          type="text"
          placeholder="Search employee by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Employee Table */}

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Salary</th>
            <th>Gender</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {employees
            .filter((emp) =>
              emp.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((emp) => (

              <tr key={emp.id}>

                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.salary}</td>
                <td>{emp.gender}</td>
                <td>{emp.age}</td>

                <td>

                  <button
                    className="update-btn"
                    onClick={() => setEditEmployee(emp)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => removeEmployee(emp.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

        </tbody>

      </table>

    </div>
  );
}

export default EmployeeList;