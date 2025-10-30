import { Outlet } from "react-router-dom";
import Home from "./components/Home.jsx"

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950 to-black">
      <Outlet /> 
    </div>
  );
}
