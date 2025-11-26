import React from 'react'
import TaskCard from './TaskCard'

export default function Column({ status, tasks, onDropTask, onEditTask, onDeleteTask, onAdd }) {
  return (
    <div className="column">
      <div className="col-header">
        <div className="col-title">{status.title}</div>
        <div>
          <button className="small-btn" onClick={() => onAdd(status.id)}>+ Add</button>
        </div>
      </div>

      <div
        className="tasks"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          const id = e.dataTransfer.getData('text/plain')
          onDropTask(id, status.id)
        }}
      >
        {tasks.map(t => (
          <TaskCard
            key={t._id}
            task={t}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
          />
        ))}
      </div>
    </div>
  )
}
