import React, { useState } from 'react'
import TaskCard from './TaskCard'


export default function Column({ status, tasks, onDropTask, onEditTask, onDeleteTask, onAdd }){
const [dragOver, setDragOver] = useState(false)


const handleDragOver = (e) => { e.preventDefault(); setDragOver(true) }
const handleDragLeave = () => setDragOver(false)
const handleDrop = (e) => {
e.preventDefault(); setDragOver(false)
const id = e.dataTransfer.getData('text/plain')
if (id) onDropTask(id, status.id)
}


return (
<div className={`column ${dragOver ? 'drag-over' : ''}`} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}>
<div className="col-header">
<div className="col-title">{status.title}</div>
<div>
<button className="small-btn" onClick={()=>onAdd(status.id)}>+ Add</button>
</div>
</div>


<div className="tasks">
{tasks.map(t=> <TaskCard key={t.id} task={t} onEdit={onEditTask} onDelete={onDeleteTask} />)}
</div>
</div>
)
}