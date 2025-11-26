import React, { useState } from 'react'
import Board from './components/Board'
import TaskModal from './components/TaskModal'
import useTasksAPI from './hooks/useTasksAPI'

export default function App() {
  const { tasks, createTask, updateTask, deleteTask } = useTasksAPI()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [defaultStatus, setDefaultStatus] = useState('todo')

  const openAdd = (statusId) => {
    setDefaultStatus(statusId)
    setEditing(null)
    setModalOpen(true)
  }

  const openEdit = (task) => {
    setEditing(task)
    setModalOpen(true)
  }

  const saveTask = ({ title, description, status }) => {
    if (editing) {
      updateTask(editing._id, { ...editing, title, description })
    } else {
      createTask({ title, description, status: status || defaultStatus })
    }
    setModalOpen(false)
    setEditing(null)
  }

  const moveTask = (taskId, statusId) => {
    const task = tasks.find(t => t._id === taskId)
    if (task) updateTask(task._id, { ...task, status: statusId })
  }

  return (
    <div className="app">
      <div className="header">
        <h1>Grantify — Kanban Board</h1>
        <div className="controls">
          <button className="button" onClick={() => openAdd('todo')}>+ New Task</button>
        </div>
      </div>

      <Board
        tasks={tasks}
        moveTask={moveTask}
        onOpenAdd={openAdd}
        onOpenEdit={openEdit}
        onDeleteTask={deleteTask}
      />

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={saveTask}
        initial={editing}
        defaultStatus={defaultStatus}
      />

      <div className="footer">Tasks are stored in the backend database.</div>
    </div>
  )
}
