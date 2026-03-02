import {Link} from "react-router-dom";


function NavigationBar() {
    return (
        <nav>
            <Link to="/">Home</Link> |{" "}
            <Link to="/schedule">Schedule</Link> |{" "}
            <Link to="/scores">Scores</Link> |{" "}
            <Link to="/stats">Stats</Link>
        </nav>
    );
}

export default NavigationBar;