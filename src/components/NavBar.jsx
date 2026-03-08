import {Link} from "react-router-dom"


function NavBar(){
    return(
        <div>
            <nav className="nav-bar">
                <Link className="nav-links" to="/">Home</Link>
                <Link className="nav-links" to="/about">About</Link>
                <Link className="nav-links" to="/contact">Contact</Link>
            </nav>
        </div>
        
    );
}

export default NavBar