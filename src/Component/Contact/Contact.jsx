import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faEnvelope, faPhone, faLocationDot } from "@fortawesome/free-solid-svg-icons"
// import { faTelegram } from "@fortawesome/free-brands-svg-icons"
import "./Contact.css"

const Contact = () => {
    return (
        <div id="contact">
            <div style={{ textAlign: "center" }}>
                <h1 style={{ fontSize: "40px", marginBottom: "14px" }}>Get In Touch</h1>
                <span style={{ fontSize: "16px", color: "grey", lineHeight: "26px" }}>
                    I'm always open to discussing new opportunities, collaborations, or just having a chat about <br />
                    technology and innovation.
                </span>
            </div>

            <div id="contact-box">

                <div id="contact-field" style={{background: "white", boxShadow: "0px 0px 4px 0px #ccc", padding: "40px"}}>
                    <h2>Send me a message</h2>
                    <form>
                        <div className="input-row">
                            <input type="text" placeholder="Your Name" required />
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <input type="text" placeholder="Subject" required />
                        <textarea placeholder="Your Message" rows={4}></textarea>
                        <button type="submit">Send Message</button>
                    </form>
                </div>

                <div id="detail-field">
                    <h2>Let's Connect</h2>
                    <span style={{fontSize: "15px", color: "grey", lineHeight: "24px"}}>
                        Whether you have a project in mind, want to collaborate, or just want to <br />
                        say hello, I'd love to hear from you. Feel free to reach out through any of <br />
                        the channels below.
                    </span>

                    <div className="contact-detail">
                        <FontAwesomeIcon icon={faEnvelope} className="icon" />
                        <div id="info">
                            <span style={{fontSize: "14px", color: "gray"}}>Email</span>
                            <span style={{fontSize: "16px"}}>user@example.com</span>
                        </div>
                    </div>

                    <div className="contact-detail">
                        <FontAwesomeIcon icon={faPhone} className="icon" />
                        <div id="info">
                            <span style={{fontSize: "14px", color: "gray"}}>Phone</span>
                            <span style={{fontSize: "16px"}}>+1 123123123</span>
                        </div>
                    </div>

                    <div className="contact-detail">
                        <FontAwesomeIcon icon={faLocationDot} className="icon" />
                        <div id="info">
                            <span style={{fontSize: "14px", color: "gray"}}>Location</span>
                            <span style={{fontSize: "16px"}}>No Where Pakistan</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
