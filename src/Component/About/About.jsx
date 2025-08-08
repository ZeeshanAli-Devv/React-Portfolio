import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faGraduationCap, faCode, faBullseye, faHeart } from "@fortawesome/free-solid-svg-icons"

import "./About.css"

const About = () => {
    return(
        <div id="about">
            <div style={{textAlign: "center"}}>

                <h1 style={{fontSize: "40px", marginBottom: "14px"}}>About Me</h1>

                <span style={{fontSize: "16px", color: "grey", lineHeight: "26px"}}>
                    I'm a dedicated Computer Science student with a passion for creating innovative solutions <br></br> and learning new technologies.
                </span>
            </div>

            <div id="about-me">
                <div id="journey">
                    <h2>My Journey</h2>

                    <span className="about-para">
                        I'm a dedicated Computer Science student at State University, currently in my third year. <br />
                        My passion for programming started in high school, and since then, I've been constantly
                        exploring new technologies and frameworks.
                    </span>
                    <span className="about-para">
                        I love creating user-friendly applications that solve real-world problems. When I'm not coding,
                        you can find me contributing to open-source projects,  participating in <br /> hackathons,
                        or learning about the latest developments in web technologies.
                    </span>

                    <h3 style={{marginTop: "20px"}}>Education</h3>

                    <div id="about-box">
                        <h4>Bachelor of Science in Computer Science</h4>
                        <span className="about-para">State University • 2022-2026</span>
                        <span className="about-para">GPA: 3.8/4.0</span>
                    </div>
                </div>

                <div id="technology">
                    <h2>Skills & Technologies</h2>
                    <div className="tech-section">
                        <div className="tech-box">
                            <div className="skill-box">
                            <span className="skill-icon"><FontAwesomeIcon icon={faGraduationCap} /></span>
                            <span className="skill-title">Education</span>
                            <span className="skill-desc">Computer Science Student at University, expected graduation 2025</span>
                            </div>

                            <div className="skill-box">
                            <span className="skill-icon"><FontAwesomeIcon icon={faCode} /></span>
                            <span className="skill-title">Experience</span>
                            <span className="skill-desc">2+ years of coding experience with multiple personal and academic projects</span>
                            </div>
                        </div>

                        <div className="tech-box">
                            <div className="skill-box">
                            <span className="skill-icon"><FontAwesomeIcon icon={faBullseye} /></span>
                            <span className="skill-title">Focus</span>
                            <span className="skill-desc">Full-stack development with emphasis on user experience and clean code</span>
                            </div>

                            <div className="skill-box">
                            <span className="skill-icon"><FontAwesomeIcon icon={faHeart} /></span>
                            <span className="skill-title">Passion</span>
                            <span className="skill-desc">Passionate about creating solutions that make a positive impact</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About