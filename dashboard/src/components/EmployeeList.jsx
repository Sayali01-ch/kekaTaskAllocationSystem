import React from 'react'

const EmployeeList = ({ employees, onSelect }) => (
  <table>
    <thead>
      <tr>
        <th>Select</th>
        <th>Name</th>
        <th>Last Check-in</th>
      </tr>
    </thead>
    <tbody>
      {employees.map(emp => (
        <tr key={emp.id} className="available">
          <td><button onClick={() => onSelect(emp)}>Select</button></td>
          <td>{emp.name}</td>
          <td>{new Date(emp.lastCheckin).toLocaleString()}</td>
        </tr>
      ))}
    </tbody>
  </table>
)

export default EmployeeList
