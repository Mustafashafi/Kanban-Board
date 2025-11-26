import React from 'react'

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div
      className="task"
      draggable
      onDragStart={(e) => e.dataTransfer.setData('text/plain', task._id)}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
        <div>
          <div style={{ fontWeight: 600 }}>{task.title}</div>
          {task.description && (
            <div style={{ color: '#6b7280', marginTop: 6, fontSize: 14 }}>
              {task.description}
            </div>
          )}
        </div>
      </div>

      <div
        className="actions"
        style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}
      >
        <button className="small-btn" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="small-btn" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  )
}
