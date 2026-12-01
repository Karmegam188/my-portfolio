import { Link } from 'react-router-dom'
function Myprofile() {
  return (
    <div>
        <div className="navbar">
            <nav>
                <Link to="/">Home</Link>
                <Link to="/skill">Skill</Link>
                <Link to="/Project">Project</Link>
                <Link to="/Contact">Contact</Link>
            </nav>
        </div>
        <div className="maincontent">
        <h1>Hello, I'm Karmegam N</h1>
        <h2> Python Full Stack Developer</h2>
        <p>
          I am a passionate developer focused on building modern, responsive, and user-friendly web applications.
          I enjoy turning ideas into real-world applications using Python, Django, React.js, and MySQL. 
          I am continuously learning new technologies and improving my development skills by building practical projects.
        </p>
        </div>
        <div className="imgage">
          <img src="/me.jpeg" alt="My Profile" />
        </div>
    </div>
  );
}

export default Myprofile;
