import React, { useState, useEffect } from 'react'

export default function TaskModal({ open, onClose, onSave, initial, defaultStatus }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (open) {
      setTitle(initial?.title || '')
      setDescription(initial?.description || '')
    }
  }, [open, initial])

  if (!open) return null

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginTop: 0 }}>
          {initial ? 'Edit Task' : 'Add Task'}
        </h3>

        <div className="field">
          <label>Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
          />
        </div>

        <div className="field">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description (optional)"
          />
        </div>

        <div className="modal-actions">
          <button className="button" onClick={onClose}>
            Cancel
          </button>
          <button
            className="button"
            onClick={() => {
              if (!title.trim()) {
                alert('Title required')
                return
              }
              onSave({
                title: title.trim(),
                description: description.trim(),
                status: initial?.status || defaultStatus,
              })
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
