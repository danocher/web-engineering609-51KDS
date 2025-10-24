import { Circle, CircleCheck, Edit, Trash } from "lucide-react"
import EditTask from "./editTask"

export default function TaskList() {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
    function deleteTask(index: number) {
        const newTasks = tasks.filter((task: {title: string, description: string, status: string}, i: number) => i !== index)
        localStorage.setItem('tasks', JSON.stringify(newTasks))
        window.location.reload()
    }
    
    function changeStatus(index: number) {
        const newTasks = tasks.map((task: {title: string, description: string, status: string}, i: number) => i === index ? {...task, status: 'done'} : task)
        localStorage.setItem('tasks', JSON.stringify(newTasks))
        window.location.reload()
    }
    return (
        <div className="flex flex-col space-y-2 w-full mx-3 justify-center">
            {tasks.map((task: {title: string, description: string, status: string}, index: number) => (
                <div key={index} className="flex space-x-2 border border-fuchsia-500 p-2 rounded-md " >
                    <div className="flex space-x-2 justify-between w-full">
                        <div className="flex space-x-2" onClick={() => changeStatus(index)}>
                            <div>
                                {task.status === 'todo' ? (
                                    <Circle className="w-6 h-6 rounded-full"/>
                                ) : (
                                    <CircleCheck className="w-6 h-6 bg-green-500 rounded-full"/>
                                )}
                            </div>
                            <h2 className={task.status === 'todo' ? '' : 'line-through'}>{task.title}</h2>
                            <p className={task.status === 'todo' ? '' : 'line-through'}>{task.description}</p>
                        </div>
                        <div className="flex space-x-2">
                            <EditTask index={index} task={task}/>
                            <Trash className="w-6 h-6" color="red" onClick={() => deleteTask(index)}/>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}