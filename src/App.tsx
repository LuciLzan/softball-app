import { Routes, Route } from "react-router-dom";


import Schedule from "./pages/Schedule";
import Scores from "./pages/Scores";
import Home from "./pages/Home.tsx";
import Stats from "./pages/Stats.tsx";
import NavigationBar from "./components/NavigationBar.tsx";


function App() {
    return (
        <>
            <NavigationBar></NavigationBar>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/scores" element={<Scores />} />
                <Route path="/stats" element={<Stats />} />
            </Routes>
        </>
    );
}

export default App;