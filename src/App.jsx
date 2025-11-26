import React, { useState } from 'react'
import Board from './components/Board'
import TaskModal from './components/TaskModal'
import useLocalStorage from './hooks/useLocalStorage'
import { v4 as uuidv4 } from 'uuid'

export default function App(){
  const [tasks, setTasks] = useLocalStorage('kanban.tasks', [
    { id: 'sample-1', title: 'Welcome!', description: 'Try adding, editing, dragging tasks.', status: 'todo' }
  ])

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [defaultStatus, setDefaultStatus] = useState('todo')

  const openAdd = (statusId) => { setDefaultStatus(statusId); setEditing(null); setModalOpen(true) }
  const openEdit = (task) => { setEditing(task); setModalOpen(true) }

  const saveTask = ({ title, description, status }) => {
    if (editing) {
      setTasks(prev => prev.map(t => t.id === editing.id ? { ...t, title, description } : t))
    } else {
      const newTask = { id: uuidv4(), title, description, status: status || defaultStatus }
      setTasks(prev => [newTask, ...prev])
    }
    setModalOpen(false)
    setEditing(null)
  }

  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id))

  return (
    <div className="app">
      <div className="header">
        <h1>Grantify — Kanban Board</h1>
        <div className="controls">
          <button className="button" onClick={()=>openAdd('todo')}>+ New Task</button>
        </div>
      </div>

      <Board tasks={tasks} setTasks={setTasks} onOpenAdd={openAdd} onOpenEdit={openEdit} />

      <TaskModal open={modalOpen} onClose={()=>setModalOpen(false)} onSave={saveTask} initial={editing} defaultStatus={defaultStatus} />

      <div className="footer">Tasks are stored in your browser's localStorage.</div>
    </div>
  )
}
