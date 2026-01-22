import { LucideUser2 } from "lucide-react"
import { NavLink } from "react-router-dom"

function Navbar() {
    return <>
        <div className="bg-slate-800 p-2">
            <div className="flex flex-row justify-between w-full gap-3">
                <div>
                    <img src="/vite.svg"/>
                </div>
                <div className="flex justify-between gap-5">
                    <NavLink
                        to=""
                        className={({ isActive }) => (isActive ? "text-blue-600" : "text-white")}
                    >Home</NavLink>
                    <NavLink
                        className={({ isActive }) => (isActive ? "text-blue-600" : "text-white")}
                        to="/about"
                    >About</NavLink>
                    <NavLink
                        to="/shop"
                        className={({ isActive }) => (isActive ? "text-blue-600" : "text-white")}
                        
                    >Shop</NavLink>
                    <NavLink
                        to="shop/cart"
                        className={({ isActive }) => (isActive ? "text-blue-600" : "text-white")}
                    >Cart</NavLink>
                </div>
                <div>
                    <LucideUser2 className="text-white"/>
                </div>
            </div>
        </div>
    </>
}

export default Navbar