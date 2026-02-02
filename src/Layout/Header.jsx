import { CircleUserRound } from "lucide-react";
import { Link } from "react-router-dom";

export function Header() {

return (
    <header className="w-full bg-gray-800 text-white p-4 fixed top-0 left-0 z-10">
        <nav className="flex justify-between">
            <Link to={"/"} aria-label="">Главная</Link>
            <Link to={"/"} aria-label=""  className="flex cursor-pointer hover:opacity-80">
                <p className="px-2">Личный кабинет</p>
                <CircleUserRound />
            </Link>
            
        </nav>
        
    </header>
    )
}