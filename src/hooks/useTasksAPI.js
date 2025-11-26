import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/tasks'

export default function useTasksAPI() {
  const [tasks, setTasks] = useState([])

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL)
      setTasks(res.data)
    } catch (err) {
      console.error('Error fetching tasks:', err)
    }
  }

  const createTask = async (task) => {
    try {
      const res = await axios.post(API_URL, task)
      setTasks(prev => [res.data, ...prev])
    } catch (err) {
      console.error('Error creating task:', err)
    }
  }

  const updateTask = async (id, updates) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, updates)
      setTasks(prev => prev.map(t => t._id === id ? res.data : t))
    } catch (err) {
      console.error('Error updating task:', err)
    }
  }

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      setTasks(prev => prev.filter(t => t._id !== id))
    } catch (err) {
      console.error('Error deleting task:', err)
    }
  }

  useEffect(() => { fetchTasks() }, [])

  return { tasks, createTask, updateTask, deleteTask, fetchTasks }
}
