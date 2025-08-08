import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faHome, faUser, faBriefcase, faEnvelope } from "@fortawesome/free-solid-svg-icons"
import './Navbar.css'

const Navbar = () => {
    return(
        <nav>
            <h1 id="logo">Portfolio</h1>
            <ul>
                <li><a href="#home" className="active"><FontAwesomeIcon icon= {faHome} />Home</a></li>
                <li><a href="#about"><FontAwesomeIcon icon= {faUser} />About</a></li>
                <li><a href="#work"><FontAwesomeIcon icon= {faBriefcase} />Work</a></li>
                <li><a href="#contact"><FontAwesomeIcon icon= {faEnvelope} />Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar