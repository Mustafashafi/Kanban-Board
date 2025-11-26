import React from 'react'
import Column from './Column'
import { STATUSES } from '../utils/constants'

export default function Board({ tasks, moveTask, onOpenAdd, onOpenEdit, onDeleteTask }) {
  return (
    <div className="board">
      {STATUSES.map(s => (
        <Column
          key={s.id}
          status={s}
          tasks={tasks.filter(t => t.status === s.id)}
          onDropTask={moveTask}
          onEditTask={onOpenEdit}
          onDeleteTask={onDeleteTask}
          onAdd={onOpenAdd}
        />
      ))}
    </div>
  )
}
