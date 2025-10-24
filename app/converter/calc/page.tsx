'use client'
import { Input } from "@/components/ui/input"
import { ArrowDownUpIcon, Delete } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
export default function Calc() {
    const [value, setValue] = useState('')
    const params = useSearchParams()
    const [result, setResult] = useState('')
    const [loading, setLoading] = useState(false)
    function calculate() {
        setLoading(true)
        fetch('https://v6.exchangerate-api.com/v6/927d3292a655a2bba52448a1/pair/' + params.get('curr1') + '/' + params.get('curr2') + '/' + value)
        .then(response => response.json())
        .then(data => setResult(data.conversion_result))
        .catch(error => console.error(error))
        .finally(() => setLoading(false))
    }
    return (
        <div>
            <p className="text-2xl text-fuchsia-500 font-bold ml-4">Калькулятор</p>
            {loading && <p>Загрузка...</p>}
            <div className="flex flex-col">
                <div className=" border border-fuchsia-500 p-2 rounded-md text-center mx-2 py-4">
                    {params.get('curr1')}
                </div>
                <div className="flex justify-center items-center my-4">
                    <ArrowDownUpIcon className="w-6 h-6" color="gray" onClick={() => {window.location.href = '/converter/calc?curr1=' + params.get('curr2') + '&curr2=' + params.get('curr1')}}/>
                </div>
                <div className=" border border-fuchsia-500 p-2 rounded-md text-center mx-2 py-4">
                    {params.get('curr2')}
                </div>
            </div>
            <div className="my-3 flex justify-center items-center">
                <Button onClick={calculate}>Конвертировать</Button>
            </div>
            {!loading && result && <p>Результат: {result}</p>}
            <div className="flex justify-center items-center m-4">
                <Input placeholder="Введите сумму нажимая на кнопки ниже" value={value}/>
            </div>
            <div className="flex flex-col justify-center items-center space-y-2">
                <div className="flex space-x-2 items-center">
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue('')}>AC</p>
                    <Delete className="w-6 h-6" color="gray" onClick={() => setValue(value.slice(0, -1))}/>
                </div>
                <div className="flex space-x-2">
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '1')}>1</p>
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '2')}>2</p>
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '3')}>3</p>
                </div>
                <div className="flex space-x-2">
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '4')}>4</p>
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '5')}>5</p>
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '6')}>6</p>
                </div>
                <div className="flex space-x-2">
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '7')}>7</p>
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '8')}>8</p>
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '9')}>9</p>
                </div>
                <div className="flex space-x-2">
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '0')}>0</p>
                    <p className="p-4 border border-fuchsia-500 rounded-md" onClick={() => setValue(value + '.')}>.</p>
                </div>
            </div>
        </div>
    )
}