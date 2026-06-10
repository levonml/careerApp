import { Link } from "react-router-dom";
import "../css/Home.css";
import FloatingWords from "../components/Words";

export default function Home() {
  return (
    <div className="home-container">

      <h1>Life Direction Simulator</h1>
      <p>
        A realistic, data-inspired roadmap generator powered by GPT.
        Discover the most probable and fulfilling future paths for your career and life.
      </p>
      <Link to="/assessment" className="primary-button">
        Start Assessment
      </Link>
      <FloatingWords name1="&#127809;" name2="&#127809;" number="40" />
    </div>
  );
}
