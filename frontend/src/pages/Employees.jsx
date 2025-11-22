// src/pages/Employees.jsx (Conceptual)
import React, { useState, useEffect } from 'react';
import api from '../services/api';
// ... other imports

const EmployeesList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await api.get('/employees');
        setEmployees(response.data);
      } catch (error) {
        console.error('Error fetching employees:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  if (loading) return <p>Loading employees...</p>;

  return (
    <div>
      <h3>Employee List</h3>
      <button>Add New Employee</button>
      <ul>
        {employees.map(emp => (
          <li key={emp.id}>{emp.first_name} {emp.last_name} ({emp.email})</li>
        ))}
      </ul>
    </div>
  );
};
export default EmployeesList;