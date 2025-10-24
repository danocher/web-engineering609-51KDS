'use client'
import { Button } from "@/components/ui/button"
import { useState } from "react"

const currencies = [
  {"Currency":"USD","Name":"Доллар США"},
  {"Currency":"AED","Name":"Дирхамы ОАЭ"},
  {"Currency":"AFN","Name":"Афгани Афганистан"},
  {"Currency":"AMD","Name":"Драм Армения"},
  {"Currency":"EUR","Name":"Евро Европа"},
  {"Currency":"RUB","Name":"Рубли Россия"},
  {"Currency":"RWF","Name":"Руфы Руанда"},
  {"Currency":"SAR","Name":"Риалы Саудовская Аравия"},
  {"Currency":"SBD","Name":"Доллары Соломоновы"},
  {"Currency":"SCR","Name":"Руфы Сейшеллы"},
  {"Currency":"SDG","Name":"Гинды Судан"},
  {"Currency":"SEK","Name":"Кроноры Швеция"}  
]

export default function SelectCurr() {
    const [selectedCurrency, setSelectedCurrency] = useState<typeof currencies>([])
    
    const handleCurrencyClick = (currency: typeof currencies[0]) => {
        setSelectedCurrency(prev => {
            if (prev.some(c => c.Currency === currency.Currency)) {
                return prev.filter(c => c.Currency !== currency.Currency)
            }
            
            if (prev.length === 0) {
                return [currency]
            }
            
            if (prev.length === 1) {
                return [prev[0], currency]
            }
            
            return [currency, prev[1]]
        })
    }

    const getCurrencyStyle = (currency: typeof currencies[0]) => {
        const isSelected = selectedCurrency.some(c => c.Currency === currency.Currency)
        const isFirstSelected = selectedCurrency[0]?.Currency === currency.Currency
        const isSecondSelected = selectedCurrency[1]?.Currency === currency.Currency
        
        let style = "flex flex-col space-x-2 border p-2 rounded-md cursor-pointer transition-all duration-200 "
        
        if (isFirstSelected) {
            style += "bg-blue-100 border-blue-500 text-blue-700 shadow-md "
        } else if (isSecondSelected) {
            style += "bg-green-100 border-green-500 text-green-700 shadow-md "
        } else if (isSelected) {
            style += "bg-gray-100 border-gray-400 "
        } else {
            style += "border-fuchsia-500 hover:bg-fuchsia-50 hover:shadow-sm "
        }
        
        return style
    }

    return (
        <div className="flex flex-col justify-center items-center p-4 min-h-screen">
            <p className="text-2xl font-bold mb-6">Выберите валюту</p>
            
            {selectedCurrency.length > 0 && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h3 className="text-lg font-semibold mb-2">Выбранные валюты:</h3>
                    <div className="flex gap-4">
                        {selectedCurrency.map((currency, index) => (
                            <div 
                                key={currency.Currency} 
                                className={`px-3 py-2 rounded-md font-medium ${
                                    index === 0 
                                        ? 'bg-blue-500 text-white' 
                                        : 'bg-green-500 text-white'
                                }`}
                            >
                                {currency.Currency} - {currency.Name}
                                {index === 0 && " (Первая)"}
                                {index === 1 && " (Вторая)"}
                            </div>
                        ))}
                    </div>
                </div>
            )}
            {selectedCurrency.length === 2 && (
                <Button className="bg-fuchsia-500 mb-4" onClick={() => {window.location.href = '/converter/calc?curr1=' + selectedCurrency[0].Currency + '&curr2=' + selectedCurrency[1].Currency}}>Конвертировать</Button>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 w-full max-w-4xl">
                {currencies.map((currency) => (
                    <div 
                        key={currency.Currency} 
                        className={getCurrencyStyle(currency)}
                        onClick={() => handleCurrencyClick(currency)}
                    >
                        <div className="font-bold text-lg">{currency.Currency}</div>
                        <div className="text-sm text-gray-600">{currency.Name}</div>
                        
                        {selectedCurrency.some(c => c.Currency === currency.Currency) && (
                            <div className="text-xs mt-1">
                                {selectedCurrency[0]?.Currency === currency.Currency && "🟦 Первая валюта"}
                                {selectedCurrency[1]?.Currency === currency.Currency && "🟩 Вторая валюта"}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                    💡 <strong>Как выбрать:</strong><br/>
                    - Первый клик: выбирает первую валюту<br/>
                    - Второй клик: выбирает вторую валюту<br/>
                    - Третий клик: заменяет первую валюту<br/>
                    - Клик на выбранную: убирает её
                </p>
            </div>
        </div>
    )
}