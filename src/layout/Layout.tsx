import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import { useFetchCartDetail } from "../api/queries/cart.query"

function Layout(){
    const cartQuery = useFetchCartDetail()
    return <>
        <Navbar/>
        <Outlet context={{cartQuery}}/>
    </>
}

export default Layout