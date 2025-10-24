'use client'
import AddTask from "./_components/addTask";
import TaskList from "./_components/taskList";
export default function TodoList() {
    return (
        <div className="bg-white h-screen">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl text-fuchsia-500 font-bold ml-4">Список задач</h1>
                <AddTask/>
            </div>
            <div className="flex justify-center items-center ">
                <TaskList/>
            </div>
        </div>
    )
}