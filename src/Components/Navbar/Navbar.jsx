import day  from "../../assets/day.png"
import logo_black  from "../../assets/logo-black.png"
import logo_white  from "../../assets/logo-white.png"
import night  from "../../assets/night.png"
import search_b  from "../../assets/search-b.png"
import search_w  from "../../assets/search-w.png"

const Navbar = () => {
    return(
        <div className="navbar">
            <img src="" className="logo" alt="" />
            <ul>
                <li>Home</li>
                <li>Products</li>
                <li>Features</li>
                <li>About</li>
            </ul>
            <div className="search-box">
                <input type="text" placeholder="Search" />
                <img src="" alt="" />    
            </div>
            <img src="" alt="" className="toggle-icon"/>
        </div>
    )
}

export default Navbar