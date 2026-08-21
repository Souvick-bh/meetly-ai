import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Planner from "./pages/Planner";

function App() {
    return (
        <div className="min-h-screen bg-zinc-50">
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/planner" element={<Planner />} />
            </Routes>
        </div>
    );
}

export default App;