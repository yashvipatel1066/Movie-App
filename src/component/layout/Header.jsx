import { NavLink } from "react-router-dom";
import movie from "../../assets/movie.jpg";
import "./Header.css";


export const Header = () => {

    const handleActive = ({isActive}) => {
        return{
           color: isActive  ? "red" :"black"
        }
    }
    return(
    <>
    <header className="header">
        <section className="header-section">
            {/* Left Side - Heading */}
            <div className="header-p">
            <p>Discover, Stream & Enjoy Your Favorite Movies Anytime.</p>
            </div>

            {/* Right Side - Auth NavLinks */}
            <div className="header-NavLink">
            <NavLink to="#" className="signin">SIGN IN</NavLink>
            <NavLink to="#" className="signup">SIGN UP</NavLink>
            </div>
        </section>
        {/* Navbar */}
        <nav className="nav-bar">
            {/* NavLinks */}
            <div className="nav-logo">
                <img src={movie} alt="Movie Logo" className="nav-img" />

            </div>
            <ul className="nav-link">
                <li>
                    <NavLink to="/"  style={handleActive}>Home</NavLink>
                </li>
                 <li>
                    <NavLink to="/about" style={handleActive}>About</NavLink>
                </li>
                 <li>
                    <NavLink to="/movies" style={handleActive}>Movies</NavLink>
                </li>
                 <li>
                    <NavLink to="/contact" style={handleActive}>Contact</NavLink>
                </li> 
            </ul>
        </nav>
    </header>
    </>
    )
};