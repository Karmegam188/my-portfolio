import { Link } from 'react-router-dom';
function Project(){
    return(
        
        <div className="Projects">
            <div className="navbar">
            <nav>
                <Link to="/">Home</Link>
                <Link to="/skill">Skill</Link>
                <Link to="/project">Project</Link>
                <Link to="/contact">Contact</Link>
            </nav>
        </div>
            <div className="project1">
                <h1>Employee leave management system</h1>
                <p>•Developed an Employee Management System using Python, Django, HTML, CSS, JavaScript, and SQLite. <br />
                •Implemented role-based authentication for Admin, Manager, and Employee with employee management and leave approval functionalities. <br />
                •Designed dashboards, leave application, approval/rejection workflows, and employee leave history.
                </p>
            </div>
            <div className="project2">
                <h1> Photo sharing application</h1>
                <p>
                    •Built a full stack photo sharing web application utilizing frontend, backend, and database technologies. <br />
                    •Designed and implemented user authentication, image upload, sharing features, and complete CRUD operations. <br />
                    •Developed a responsive user interface and integrated a database to manage user and image information .

                </p>
            </div>
            <div className="project3">
                <h1>Netflix Clone Project </h1>
                <p>
                    •Developed a Netflix-inspired movie streaming web application using Python, Django, HTML, CSS, JavaScript, and SQLite. <br />
                    •Implemented movie browsing, dynamic movie details, featured movies, and user authentication. <br />
                    •Integrated movie posters, video playback, and admin-based movie management using Django Admin.
                </p>
            </div>
        </div>
    )
}
export default Project;