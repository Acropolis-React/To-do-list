import { useEffect, useState, type JSX } from "react";
import type { ToDo } from '../types';
import TrashIcon from '../assets/trash-solid-full.svg'

export default function FormSection():JSX.Element {
    const date = new Date 

    const [form, setForm] = useState<ToDo>({
        title: '',
        textarea: '',
        date: '',
        time: '',
        id: date
    })

    const [element, setElement ] = useState<ToDo[]>(() => {
        const saved = localStorage.getItem("element");
        return saved ? JSON.parse(saved) : [];
    })

    const [error, setError] = useState<string>("");

    function CreateElement(event: React.MouseEvent<HTMLButtonElement>) {
        event.preventDefault();

        if(form.title.trim() === "") {
            setError("Пожалуйста, укажите название задачи");
            return;
        }

        const newElement: ToDo = {
            title: form.title,
            textarea: form.textarea,
            date: form.date,
            time: form.time,
            id: date
        };

        setElement(prev => [...prev, newElement]);
        setForm({title: "", textarea: "", date: "", time: "", id: date});
        setError("");
    }

    useEffect(() => {
        localStorage.setItem("element", JSON.stringify(element));
    }, [element]);

    
    function DeleteElement(id:Date) {
        setElement(prev => prev.filter(el => el.id !== id))
    }

    return(
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center py-10 px-4">
        <form className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 space-y-4">
            <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 text-center">
                Создай задачу
            </h1>

            {error && (
                <div className="bg-red-100 dark:bg-red-500 text-red-700 dark:text-red-100 px-4 py-2 rounded-md text-center transition-all duration-200">
                    {error}
                </div>
            )}

            <input
                type="text"
                placeholder="Название задачи"
                className="w-full border-2 border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-gray-700 dark:text-gray-100"
                value={form.title}
                onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
            />

            <textarea
                placeholder="Описание задачи..."
                className="w-full border-2 border-gray-300 dark:border-gray-600 rounded-lg p-2 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-gray-700 dark:text-gray-100"
                value={form.textarea}
                onChange={(e) => setForm(prev => ({ ...prev, textarea: e.target.value }))}
            />

            <div className="flex gap-5 px-6">
                <input
                    type="date"
                    className="flex-1 text-center border-2 border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-gray-700 dark:text-gray-100"
                    value={form.date}
                    placeholder="Дата"
                    onChange={(e) => setForm(prev => ({ ...prev, date: e.target.value }))}
                />
                <input
                    type="time"
                    className="flex-1 text-center border-2 border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-gray-700 dark:text-gray-100"
                    value={form.time}
                    placeholder="Время"
                    onChange={(e) => setForm(prev => ({ ...prev, time: e.target.value }))}
                />
            </div>

            <button
                type="submit"
                onClick={CreateElement}
                className="w-full bg-amber-400 dark:bg-amber-500 text-gray-800 dark:text-gray-900 font-semibold p-2 rounded-lg hover:bg-amber-500 dark:hover:bg-amber-600 transition-all duration-200 shadow-sm"
            >
                Создать задачу
            </button>
        </form>

        <div className="mt-8 w-full max-w-md space-y-4">
            {element.map((el, index) => (
            <div
            key={index}
            className="todo-item relative bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 hover:shadow-lg transition"
        >
            <button
                onClick={() => DeleteElement(el.id)}
                className="absolute top-3 right-3 text-red-500 dark:text-red-400 pt-2 pr-1 dark:pr-0 dark:pt-1 hover:scale-115 transition"
                title="Удалить"
            >
                <img src={TrashIcon} alt="Удалить" className="w-5 h-5 dark:hidden"/>
                <img src={TrashIcon} alt="Удалить" className="w-7 h-7 p-1 bg-white rounded-full hidden dark:inline-block"/>
            </button>

            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 wrap-break-word pr-7">{el.title}</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 whitespace-pre-wrap wrap-break-word">{el.textarea}</p>


            <div className="flex justify-between items-center mt-3 text-sm text-gray-500 dark:text-gray-400">
                <span>{el.date || 'Без даты'}</span>
                <span>{el.time || 'Без времени'}</span>
            </div>
        </div>

            ))}

            {element.length === 0 && (
            <p className="text-center text-gray-400 dark:text-gray-500 mt-6">
                Задач пока нет
            </p>
            )}
        </div>
    </div>
    )
}