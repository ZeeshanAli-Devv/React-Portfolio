import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";

import "./Footer.css"

const Footer = () => {
    return(
        <div id="footer">
            <div className="footer-box">
                <div className="footer-info" style={{width: "33%"}}>
                    <h1>Portfolio</h1>
                    <span style={{ lineHeight: "24px", fontSize: "13px", wordSpacing: "4px"}}>
                        Computer Science student passionate about <br />
                        creating innovative digital solutions and <br />
                        learning new technologies.
                    </span>
                </div>

                <div className="footer-info" style={{width: "33%"}}>
                    <h2>Quick Links</h2>
                    <ul id="footer-link">
                        <li><a href="#" className="footer-link-tag">Home</a></li>
                        <li><a href="#" className="footer-link-tag">About</a></li>
                        <li><a href="#" className="footer-link-tag">Work</a></li>
                        <li><a href="#" className="footer-link-tag">Contact</a></li>
                    </ul>
                </div>
                
                <div className="footer-info" style={{width: "33%"}}>
                    <h2>Connect</h2>
                    <div id="socail-icons">
                        <span id="github-io"><FontAwesomeIcon icon={ faGithub } /></span>
                        <span id="linkedin-io"><FontAwesomeIcon icon={ faLinkedin } /></span>
                        <span id="twitter-io"><FontAwesomeIcon icon={ faTwitter } /></span>
                    </div>
                    <span style={{ lineHeight: "24px", fontSize: "13px", wordSpacing: "4px"}}>
                        Always open to new opportunities and collaborations
                    </span>
                </div>

            </div>
            <div id="tagline">
                <span>© 2025 Zeeshan Portfolio. Made withand lots of code.</span>
            </div>
        </div>
    )
}

export default Footer