import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFontAwesome } from "@fortawesome/free-brands-svg-icons";

import { faUser } from "@fortawesome/free-solid-svg-icons"
import { faGithub, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";

import "./Home.css"

const Home = () => {
    return(
        <section id="home">
            <span id="user-icon"><FontAwesomeIcon icon= { faUser } /></span>
            <h1 style={{fontSize: "50px"}}>Hi, I'm <span id="name">Zeeshan Ali</span></h1>
            <p>
                A passionate React student creating innovative digital experiences through code, design, and endless curiosity.
            </p>
            <div className="btn-container">
                <button className="gradient-btn">View My Work</button>
                <button className="gradient-btn">Get in Touch</button>
            </div>
            <div className="social-icon">
                <span id="github"><FontAwesomeIcon icon={ faGithub } /></span>
                <span id="linkedin"><FontAwesomeIcon icon={ faLinkedin } /></span>
                <span id="twitter"><FontAwesomeIcon icon={ faTwitter } /></span>
            </div>
        </section>
    )
}

export default Home