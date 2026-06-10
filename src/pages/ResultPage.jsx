import React from "react";
import { useLocation, Link } from "react-router-dom";
import Results from "../components/Results";
import "../css/ResultPage.css";

export default function ResultPage() {
    const location = useLocation();
    const gptResponse = location.state?.response;

    return (
        <div className="result-page">
            <Results gptResponse={gptResponse} />
            <div className="again-link">
                <Link to="/assessment">← Run Another Simulation</Link>
            </div>
        </div>
    );
}
