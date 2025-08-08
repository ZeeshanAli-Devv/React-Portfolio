import "./Work.css"

const Work = () => {
    return(
        <div id="work">
            <div style={{textAlign: "center"}}>

                <h1 style={{fontSize: "40px", marginBottom: "14px"}}>My Work</h1>

                <span style={{fontSize: "16px", color: "grey", lineHeight: "26px"}}>
                    Here are some of my recent projects that showcase my skills in full-stack development and <br />
                    problem-solving.
                </span>
            </div>

            <div id="project">
                
                <div id="project-showcase">
                    <div>
                        <img src="image/e-commerce.jpg" alt="" />
                        <div>
                            <span>E-Commerce Platform</span>
                            <span style={{fontSize: "10px", background: "#eef3ff", color: "dodgerblue", padding: "6px"}}>Featured</span>
                        </div>
                        <span>
                            A full-stack e-commerce solution built with React, Node.js, and MongoDB.
                            Features include user authentication, shopping cart, payment integration, 
                            and admin dashboard.
                        </span>
                        <div>
                            <button>React</button>
                            <button>React</button>
                            <button>React</button>
                            <button>React</button>
                            <button>React</button>
                        </div>
                        <div>
                            <button>Live Demo</button>
                        </div>
                    </div>
                    
                    <div>
                        <img src="image/e-commerce.jpg" alt="" />
                        <div>
                            <span>E-Commerce Platform</span>
                            <span style={{fontSize: "10px", background: "#eef3ff", color: "dodgerblue", padding: "6px"}}>Featured</span>

                        </div>
                        <span>
                            A full-stack e-commerce solution built with React, Node.js, and MongoDB.
                            Features include user authentication, shopping cart, payment integration, 
                            and admin dashboard.
                        </span>
                        <div>
                            <button>React</button>
                            <button>React</button>
                            <button>React</button>
                            <button>React</button>
                            <button>React</button>
                        </div>
                        <div>
                            <button>Live Demo</button>
                        </div>
                    </div>
                </div>
               
            </div>
        </div>
    )
}

export default Work