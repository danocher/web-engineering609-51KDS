'use client'
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Edit, PlusIcon } from "lucide-react"
import { useForm, SubmitHandler } from "react-hook-form"
export default function EditTask({index, task}: {index: number, task: {title: string, description: string, status: string}}) {
    const {register, handleSubmit, watch} = useForm<{title: string, description: string}>({
        defaultValues: {
            title: task.title,
            description: task.description
        }
    })
    const onSubmit: SubmitHandler<{title: string, description: string}> = (data) => {
        editTask(index)
        window.location.reload()
    }
    function editTask(index: number) {
        const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
        const newTasks = tasks.map((task: {title: string, description: string, status: string}, i: number) => i === index ? {...task, title: watch('title'), description: watch('description'), status: task.status} : task)
        localStorage.setItem('tasks', JSON.stringify(newTasks))
        window.location.reload()
    }
    return (
        <Dialog>
            <DialogTrigger><Edit className="w-6 h-6" color="black"/></DialogTrigger>
            <DialogContent>
                <DialogHeader>
                <DialogTitle>Добавьте новую задачу</DialogTitle>
                <DialogDescription>
                    Впишите название задачи и ее описание.
                </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="space-y-2 mb-4">
                        <Input placeholder="Название задачи" {...register('title')}/>
                        <Textarea placeholder="Описание задачи" {...register('description')}/>
                    </div>
                    <DialogFooter className="flex justify-between">
                        <DialogClose>Отмена</DialogClose>
                        <Button type="submit" className="bg-fuchsia-500">Добавить</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}