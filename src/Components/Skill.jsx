import { Link } from "react-router-dom";
function Skill(){
    return(
        <div className="Skill">
            <div className="navbar">
            <nav>
                <Link to="/">Home</Link>
                <Link to="/skill">Skill</Link>
                <Link to="/project">Project</Link>
                <Link to="/contact">Contact</Link>
            </nav>
            </div>
            <div className="abstract">
                <h1>My Technical Skills</h1>
                <h3>I have experience working with modern web development technologies and Python-based tools.
                    I continuously improve my technical knowledge by learning new concepts and building practical projects.
                </h3>
            </div>
            <div className="Frontend">
                <h1>Frontend Development</h1>
                <h3>HTML5</h3>
                <h3> CSS3 </h3>
                <h3>JavaScript </h3>
                <h3> React.js</h3>

            </div>
            <div className="Backend">
                <h1>Backend Development</h1>
                <h3>Python</h3>
                <h3>Django</h3>
                <h3>Flask</h3>
                <h3>Node.js</h3>
                <h3>Rest API</h3>
            </div>
            <div className="Db">
                <h1>Database Management</h1>
                <h3>MySql</h3>
                <h3>Sql</h3>
            </div>
            <div className="libraries">
                <h1>Python Libraries</h1>
                <h3>Numpy</h3>
                <h3>Pandas</h3>
                <h3>Matlpotlip</h3>
            </div>
            <div className="Tools">
                <h1>Tools & Technologies</h1>
                <h3>Github</h3>
                <h3>Git</h3>

            </div>
        </div>
    )
}
export default Skill;