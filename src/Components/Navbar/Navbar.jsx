import { useState } from "react"
import day  from "../../assets/day.png"
import logo_black  from "../../assets/logo-black.png"
import logo_white  from "../../assets/logo-white.png"
import night  from "../../assets/night.png"
import search_b  from "../../assets/search-b.png"
import search_w  from "../../assets/search-w.png"
import "./Navbar.css"
const Navbar = ({theme, setTheme}) => {
    const toggleMode = () => {
        setTheme(theme == "light" ? "dark" : "light")
    }
    return(
        <div className="navbar">
            <img src={theme === "light" ? logo_black : logo_white}className="logo" alt="" />
            <ul>
                <li>Home</li>
                <li>Products</li>
                <li>Features</li>
                <li>About</li>
            </ul>
            <div className="search-box">
                <input type="text" placeholder="Search" />
                <img src = {theme === "light" ? search_w : search_b} alt="" />    
            </div>
            <img
                onClick={() => {toggleMode()}}
                src={theme === "light" ? night : day}alt="" className="toggle-icon"/>
        </div>
    )
}

export default Navbar