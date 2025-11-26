import React from 'react'
import Column from './Column'
import { STATUSES } from '../utils/constants'


export default function Board({ tasks, setTasks, onOpenAdd, onOpenEdit }){
const moveTask = (taskId, statusId) => {
setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: statusId } : t))
}


const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id))
const editTask = (task) => onOpenEdit(task)
const handleAdd = (s) => onOpenAdd(s)


return (
<div className="board">
{STATUSES.map(s=> (
<Column key={s.id} status={s} tasks={tasks.filter(t=>t.status===s.id)} onDropTask={moveTask} onEditTask={editTask} onDeleteTask={deleteTask} onAdd={handleAdd} />
))}
</div>
)
}