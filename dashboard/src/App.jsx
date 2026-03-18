import { useState, useEffect } from 'react'
import io from 'socket.io-client'
import axios from 'axios'
import EmployeeList from './components/EmployeeList.jsx'
import TaskForm from './components/TaskForm.jsx'
import './App.css'

const socket = io('http://localhost:5000')

function App() {
  const [availableEmployees, setAvailableEmployees] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState(null)

  useEffect(() => {
    // Fetch initial
    axios.get('http://localhost:5000/api/employees').then(res => {
      setAvailableEmployees(res.data)
    })

    // Socket listeners
    socket.on('employeesUpdate', (employees) => {
      setAvailableEmployees(employees)
    })

    socket.on('taskResponse', (task) => {
      alert(`Task ${task.id} ${task.status === 'approved' ? 'Approved' : 'Rejected'}`)
    })

    return () => {
      socket.off('employeesUpdate')
      socket.off('taskResponse')
    }
  }, [])

  return (
    <div className="App">
      <h1>Keka Task Allocation Dashboard</h1>
      <p>Available Employees (Real-time from Keka Check-ins)</p>
      <EmployeeList 
        employees={availableEmployees} 
        onSelect={setSelectedEmployee}
      />
      {selectedEmployee && (
        <TaskForm 
          employee={selectedEmployee}
          onTaskAllocated={() => setAvailableEmployees([])} // Refresh
        />
      )}
    </div>
  )
}

export default App
