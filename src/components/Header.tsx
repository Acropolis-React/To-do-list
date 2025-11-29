import { useEffect, useState, type JSX } from "react";

export default function Header():JSX.Element {
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem("theme");
        return saved ? JSON.parse(saved) : 'light';
    })

    function ThemeChange() {
        setTheme((prev: string) => (prev === 'light' ? 'dark' : 'light'))
    }

    useEffect(() => {
            localStorage.setItem("theme", JSON.stringify(theme));
    }, [theme]);

    useEffect(() => {
        if(theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    },[theme])

    return(
        <div className="relative w-full bg-white dark:rounded-none dark:bg-gray-800 shadow-md py-4 px-6 flex items-center justify-center md:justify-between rounded-b-2xl">
            <h1 className="absolute left-1/2 -translate-x-1/2 text-2xl font-semibold text-gray-800 dark:text-gray-100 hidden md:block">
                Какие планы на сегодня?
            </h1>
            <button
                onClick={ThemeChange}
                className="bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-100 dark:hover:bg-gray-600 transition"
            >
                Переключить тему
            </button>
        </div>
    )
}