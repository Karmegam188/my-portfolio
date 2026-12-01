import { Link } from "react-router-dom";
function Contact(){
    return(
        <div className="overall">
            <div className="navbar">
            <nav>
                <Link to="/">Home</Link>
                <Link to="/skill">Skill</Link>
                <Link to="/project">Project</Link>
                <Link to="/contact">Contact</Link>
            </nav>
            </div>
            <div className="head">
                <h1>Get In Touch</h1>
                <h3>I'm always interested in new opportunities, collaborations, and connecting with people in the tech community.</h3>
            </div>
            <div className="body">
                <h2>Let's Work Together</h2>
                <h3>I am a Python Full Stack Developer passionate about building modern, responsive, and user-friendly web applications. <br />
                I am currently looking for internship opportunities where I can apply my skills, gain practical experience, and contribute to real-world projects.</h3>
            </div>
            <div className="contact">
                <h2>Contact Information</h2>
                <h3>Email: <a href="mailto:karmegamneelamegam03@gmail.com">karmegamneelamegam03@gmail.com</a></h3>
                <h3>Location: Thanjavur, Tamil Nadu</h3>
                <h3>LinkedIn: 
                <a href="https://www.linkedin.com/in/karmegam-n-7a2b0637b/" 
                target="_blank"
                rel="noopener noreferrer" >Linkdin</a></h3>
                <h3>GitHub: <a href="https://github.com/karmegam188">Githup</a></h3>
            </div>
            <div className="end">
                <h2>Send Me a Message</h2>
                <h3>Have a project idea, internship opportunity, or collaboration in mind? Feel free to reach out. <br />
                I'd love to hear from you!</h3>
            </div>
        </div>
    )
}
export default Contact;