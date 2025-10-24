'use client'
export default function Header() {
    return (
        <header className="flex justify-center items-center py-3 bg-black">
            <div className="flex justify-between w-1/2 space-x-2">
                <div className="text-2xl text-white" onClick={() => window.location.href = '/ToDoList'}>ToDo</div>
                <div className="text-2xl text-white" onClick={() => window.location.href = '/converter'}>Convert</div>
                <div className="text-2xl text-white" onClick={() => window.location.href = '/keyboard_speed'}>KbSpeed</div>
            </div>
        </header>
    )
}