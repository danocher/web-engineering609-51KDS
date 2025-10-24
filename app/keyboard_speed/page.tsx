'use client'
import { Button } from '@/components/ui/button';
import { ALargeSmall, Clock } from 'lucide-react';
import React, { useEffect, useState } from 'react';
const arrayOfStrings = [
    "Сегодня я вышел на улицу и увидел очень красивого рыжего кота, который спокойно сидел на зеленом заборе и смотрел на проходящих мимо людей.",
    "Мой друг недавно купил себе новый мощный компьютер, чтобы играть в современные видеоигры на максимальных настройках графики.",
    "Мы долго обсуждали планы на предстоящие выходные и в итоге решили поехать за город, чтобы отдохнуть от суеты большого города.",
    "Вчерашний вечер был просто замечательным: мы сидели на кухне, пили горячий чай и рассказывали друг другу интересные истории из жизни.",
    "Эта книга оказалась настолько увлекательной, что я прочитал ее всего за два дня, не отрываясь от захватывающего сюжета ни на минуту.",
    "Наступила золотая осень, и парки города окрасились в яркие желтые, красные и оранжевые цвета, создавая невероятно живописные пейзажи.",
    "Я долго искал подходящий рецепт для торта и нашел идеальный вариант с шоколадным кремом и свежими ягодами малины на самом верху.",
    "Наша поездка в горы оставила массу впечатлений: свежий воздух, кристально чистые озера и величественные горные вершины вокруг нас.",
    "Я с большим интересом прослушал новую лекцию по истории древнего мира, где подробно рассказывали о жизни римских императоров.",
    "С самого утра за окном идет мелкий дождь, и я решил остаться дома, чтобы посмотреть хороший фильм и просто отдохнуть в тишине.",
    "Моя бабушка научила меня готовить ее фирменный пирог с яблоками и корицей, рецепт которого передается в нашей семье из поколения в поколение.",
    "Мы всей компанией отправились в небольшое путешествие на машинах вдоль побережья, останавливаясь в самых красивых и интересных местах.",
    "Внезапно началась сильная гроза с громом и молниями, но мы успели добежать до дома до того, как хлынул настоящий проливной дождь.",
    "Я наконец-то закончил большой и важный проект на работе и теперь могу позволить себе несколько дней полного и беззаботного отдыха.",
    "Дети с большим энтузиазмом играли в футбол на школьном стадионе, пока их родители сидели на скамейке и громко поддерживали их.",
    "Утром я люблю выпить чашечку крепкого кофе с молоком и посидеть несколько минут в тишине, планируя свой предстоящий длинный день.",
    "Мы договорились встретиться в центре города у большого фонтана, а потом пойти в новый ресторан, который открылся на прошлой неделе.",
    "Снег медленно падал с серого неба, покрывая землю пушистым белым одеялом и создавая по-настоящему зимнюю сказочную атмосферу.",
    "Я с большим трудом нашел нужный дом в этом огромном и запутанном районе, где все улицы выглядят практически одинаково и безлюдно.",
    "Мой младший брат вчера получил пятерку по сложному предмету, и мы всей семьей очень гордимся его большими успехами в учебе.",
    "Наступила поздняя ночь, но я все еще не мог уснуть и смотрел в потолок, размышляя о событиях прошедшего очень насыщенного дня.",
    "Мы гуляли по старому парку и нашли красивую деревянную скамейку под огромным дубом, где можно было спрятаться от палящего солнца.",
    "Я потратил почти весь день на то, чтобы разобраться в сложной компьютерной программе, но в итоге добился нужного мне положительного результата.",
    "Завтра нам предстоит очень важная и ответственная встреча, к которой мы готовились на протяжении последних нескольких недель без выходных.",
    "Летом мы часто ходим на ближайшее озеро, чтобы искупаться в прохладной воде и позагорать на теплом песчаном берегу целый день.",
    "Я случайно встретил своего старого школьного друга, которого не видел много лет, и мы договорились обязательно встретиться на следующей неделе.",
    "С самого утра у меня было странное предчувствие, что сегодня произойдет что-то необычное и совершенно непредсказуемое для меня событие.",
    "Я с большим удовольствием прочитал вашу интересную статью и хотел бы обсудить некоторые важные моменты при нашей личной встрече завтра.",
    "На кухне пахло свежей выпечкой и ароматным кофе, создавая уютную атмосферу для нашего традиционного воскресного семейного завтрака.",
    "Я долго стоял на остановке и ждал свой автобус, наблюдая за спешащими по своим делам людьми и медленно проезжающими мимо машинами."
];
function getRandomWords(text: string, wordCount: number) {
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    
    if (words.length < wordCount) {
        throw new Error(`В тексте только ${words.length} слов, а требуется ${wordCount}`);
    }
    
    const maxStartIndex = words.length - wordCount;
    const startIndex = Math.floor(Math.random() * (maxStartIndex + 1));
    const selectedWords = words.slice(startIndex, startIndex + wordCount);
    
    return selectedWords.join(' ');
}

export default function MonkeyType() {
    const [printed, setPrinted] = useState('')
    const [text, setText] = useState(arrayOfStrings[Math.floor(Math.random() * arrayOfStrings.length)])
    const [incorrectWords, setIncorrectWords] = useState<number[]>([])
    const [incorrectIndices, setIncorrectIndices] = useState<number[]>([])
    const [startTime, setStartTime] = useState<Date | null>(null)
    const [endTime, setEndTime] = useState<Date | null>(null)
    const [mode, setMode] = useState<'words' | 'time'>('words')
    const [secTime, setSecTime] = useState(15)
    const [wordMin, setWordMin] = useState(10)
    
 
    const [timeLeft, setTimeLeft] = useState(0)
    const [isTimerRunning, setIsTimerRunning] = useState(false)
    
 
    const [showResults, setShowResults] = useState(false)
    const [results, setResults] = useState({ wordsPerMinute: 0, typedWords: 0, totalErrors: 0 })
    
    
    const [totalErrors, setTotalErrors] = useState(0)
    const [previousIncorrectIndices, setPreviousIncorrectIndices] = useState<number[]>([])

    
    useEffect(() => {
        if (!isTimerRunning || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setIsTimerRunning(false);
                    handleTimerEnd();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isTimerRunning, timeLeft]);

    
    const handleTimerEnd = () => {
        if (startTime) {
            const endTime = new Date();
            setEndTime(endTime);
            
            
            const timeDiffMs = endTime.getTime() - startTime.getTime();
            const timeDiffMinutes = timeDiffMs / (1000 * 60);
            
            
            const typedWords = printed.trim().split(/\s+/).filter(word => word.length > 0).length;
            
            
            const wordsPerMinute = timeDiffMinutes > 0 ? Math.round(typedWords / timeDiffMinutes) : 0;
            
            
            let correctChars = 0;
            const printedChars = printed.split('');
            const textChars = text.split('');
            
            for (let i = 0; i < printedChars.length; i++) {
                if (i < textChars.length && printedChars[i] === textChars[i]) {
                    correctChars++;
                }
            }
            
            const accuracy = printedChars.length > 0 ? Math.round((correctChars / printedChars.length) * 100) : 0;
            
            
            setResults({
                wordsPerMinute,
                typedWords,
                totalErrors
            });
            setShowResults(true);
        }
    }
    
    function onPrint(e: React.ChangeEvent<HTMLTextAreaElement>) {
       
        e.preventDefault();
        
        setPrinted(e.target.value)
        
        
        if (e.target.value.length === 1 && !startTime) {
            const now = new Date();
            setStartTime(now);
            
            if (mode === 'time') {
                setTimeLeft(secTime);
                setIsTimerRunning(true);
            }
        }

        const textArr = text.split('')
        const printArr = e.target.value.split('')
        const newIncorrectIndices: number[] = []
        
        for (let i = 0; i < printArr.length; i++) {
            if (printArr[i] !== textArr[i]) {
                newIncorrectIndices.push(i)
            }
        }

        setIncorrectIndices(newIncorrectIndices)
        
        
        const newErrors = newIncorrectIndices.filter(index => !previousIncorrectIndices.includes(index))
        if (newErrors.length > 0) {
            setTotalErrors(prev => prev + newErrors.length)
        }
        setPreviousIncorrectIndices(newIncorrectIndices)

        const wordsWithErrors = new Set<number>()
        let currentWordStart = 0
        
        const words = text.split(' ')
        
        for (let i = 0; i < words.length; i++) {
            const word = words[i]
            const wordEnd = currentWordStart + word.length
            
            const hasErrorInWord = newIncorrectIndices.some(index => 
                index >= currentWordStart && index < wordEnd
            )
            
            if (hasErrorInWord) {
                wordsWithErrors.add(i)
            }
            
            currentWordStart = wordEnd + 1
        }
        
        setIncorrectWords(Array.from(wordsWithErrors))
        
        
        if (mode === 'words' && printed.length + 1 === text.length && startTime && incorrectIndices.length === 0) {
            const endTime = new Date()
            const timeDiff = endTime.getTime() - startTime.getTime()
            const seconds = timeDiff / 1000
            const wordsPerMinute = Math.round(text.split(' ').length / seconds * 60)
            setEndTime(endTime)
            
            setResults({
                wordsPerMinute,
                typedWords: text.split(' ').length,
                totalErrors
            });
            setShowResults(true);
        }
    }

    function changeText() {
        setPrinted('')
        setText(arrayOfStrings[Math.floor(Math.random() * arrayOfStrings.length)])
        setIncorrectWords([])
        setIncorrectIndices([])
        setStartTime(null)
        setEndTime(null)
        setIsTimerRunning(false)
        setTimeLeft(0)
        setShowResults(false)
        setTotalErrors(0)
        setPreviousIncorrectIndices([])
    }

    function handleModeChange(newMode: 'words' | 'time') {
        setMode(newMode)
        changeText()
    }

    function handleTimeSetting(seconds: number) {
        setSecTime(seconds)
        changeText()
        if (mode === 'time' && seconds === 10) {
            setText(getRandomWords(text, Math.max(10, Math.floor(seconds / 3))))
        }
    }

    function handleWordSetting(words: number) {
        setWordMin(words)
        if (mode === 'words') {
            setText(getRandomWords(text, words))
        }
    }

    function formatTimer(seconds: number) {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    const renderTextWithHighlights = () => {
        const words = text.split(' ')
        
        return words.map((word, wordIndex) => {
            const hasErrorInWord = incorrectWords.includes(wordIndex)
            
            let wordStartIndex = 0
            for (let i = 0; i < wordIndex; i++) {
                wordStartIndex += words[i].length + 1
            }
            
            const spaceIndex = wordStartIndex + word.length
            const isSpaceIncorrect = incorrectIndices.includes(spaceIndex)
            
            return (
                <span key={wordIndex}>
                    <span className={hasErrorInWord ? 'underline' : ''}>
                        {word.split('').map((char, charIndexInWord) => {
                            const absoluteIndex = wordStartIndex + charIndexInWord
                            const isIncorrectChar = incorrectIndices.includes(absoluteIndex)
                            
                            return (
                                <span
                                    key={charIndexInWord}
                                    className={isIncorrectChar ? 'text-red-500' : ''}
                                >
                                    {char}
                                </span>
                            )
                        })}
                    </span>
                    {wordIndex < words.length - 1 && (
                        <span className={isSpaceIncorrect ? 'text-red-500 bg-red-200 px-1' : ''}>
                            {' '}
                        </span>
                    )}
                </span>
            )
        })
    }

    return (
        <div className="p-4">
            
            {showResults && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
                        <h2 className="text-xl font-bold mb-4">Результаты теста</h2>
                        <div className="space-y-2">
                            <p><strong>Скорость печати:</strong> {results.wordsPerMinute} слов в минуту</p>
                            <p><strong>Напечатано слов:</strong> {results.typedWords}</p>
                            <p><strong>Общее количество ошибок:</strong> {results.totalErrors}</p>
                            <p><strong>Точность:</strong> {Math.round(results.totalErrors / printed.length * 100)}</p>
                        </div>
                        <Button 
                            onClick={() => setShowResults(false)}
                            className="w-full mt-4"
                        >
                            Закрыть
                        </Button>
                    </div>
                </div>
            )}

            <div className='flex space-x-2 mb-2'>
                <Button 
                    className={`${mode === 'words' ? 'bg-blue-500 text-white' : 'bg-white text-black'}`} 
                    onClick={() => handleModeChange('words')}
                >
                    <ALargeSmall />Слова
                </Button>
                <Button 
                    className={`${mode === 'time' ? 'bg-blue-500 text-white' : 'bg-white text-black'}`} 
                    onClick={() => handleModeChange('time')}
                >
                    <Clock />На время 
                </Button>
            </div>

            {mode === 'time' && isTimerRunning && (
                <div className="text-center mb-4">
                    <div className={`text-2xl font-bold ${
                        timeLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-gray-800'
                    }`}>
                        {formatTimer(timeLeft)}
                    </div>
                </div>
            )}

            <div className={`flex space-x-2 mb-2 ${mode === 'time' ? 'hidden' : ''}`}>
                <Button 
                    variant={wordMin === 10 ? "default" : "outline"}
                    onClick={() => handleWordSetting(10)}
                >10 слов</Button>
                <Button 
                    variant={wordMin === 15 ? "default" : "outline"}
                    onClick={() => handleWordSetting(15)}
                >15 слов</Button>
                <Button 
                    variant={wordMin === 20 ? "default" : "outline"}
                    onClick={() => handleWordSetting(20)}
                >20 слов</Button>
            </div>

            <div className={`flex space-x-2 mb-2 ${mode === 'words' ? 'hidden' : ''}`}>
                <Button 
                    variant={secTime === 10 ? "default" : "outline"}
                    onClick={() => handleTimeSetting(10)}
                >10 сек</Button>
                <Button 
                    variant={secTime === 15 ? "default" : "outline"}
                    onClick={() => handleTimeSetting(15)}
                >15 сек</Button>
                <Button 
                    variant={secTime === 20 ? "default" : "outline"}
                    onClick={() => handleTimeSetting(20)}
                >20 сек</Button>
            </div>

            <div className="mb-4 text-lg font-mono bg-gray-100 p-3 rounded">
                {renderTextWithHighlights()}
            </div>
            
            <textarea 
                value={printed} 
                onChange={onPrint}
                className="w-full p-2 border border-gray-300 rounded mb-4"
                placeholder="Начните печатать..."
                disabled={mode === 'time' && timeLeft === 0 && startTime !== null}
            />
            
            <div className="mb-2 text-sm text-gray-600">
                <Button onClick={changeText} variant="outline">
                    Сменить текст
                </Button>
            </div>
        </div>
    );
}
