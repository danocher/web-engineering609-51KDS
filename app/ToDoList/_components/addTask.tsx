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
import { PlusIcon } from "lucide-react"
import { useForm, SubmitHandler } from "react-hook-form"
export default function AddTask() {
    const {register, handleSubmit} = useForm<{title: string, description: string}>()
    const onSubmit: SubmitHandler<{title: string, description: string}> = (data) => {
        localStorage.setItem('tasks', JSON.stringify([...JSON.parse(localStorage.getItem('tasks') || '[]'), {...data, status: 'todo'}]))
        window.location.reload()
    }
    return (
        <Dialog>
            <DialogTrigger><PlusIcon className="h-8 w-8" color="fuchsia"/></DialogTrigger>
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