import React, { useState } from 'react'
import axios from 'axios'

const TaskForm = ({ employee, onTaskAllocated }) => {
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post('http://localhost:5000/api/tasks', {
        employeeId: employee.id,
        taskDescription: description
      })
      alert('Task allocated! Employee notified.')
      onTaskAllocated()
      setDescription('')
    } catch (err) {
      alert('Error allocating task')
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Allocate Task to {employee.name}</h3>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Task description..."
        rows="4"
        required
      />
      <br />
      <button type="submit" disabled={loading}>
        {loading ? 'Allocating...' : 'Allocate Task'}
      </button>
    </form>
  )
}

export default TaskForm
