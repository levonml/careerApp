import React from "react";
import { parseGPTOutput } from "../utils/parseGPTOutput";
import "../css/Results.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Results({ gptResponse }) {
    const data = parseGPTOutput(gptResponse);

    if (!data) return <p>Could not parse GPT output.</p>;
    const { career_paths, bottom_line } = data;
    const downloadPDF = () => {
        const input = document.getElementById("results-content");
        html2canvas(input, { scale: 2 }).then((canvas) => {
            const imgData = canvas.toDataURL("image/png");
            const pdf = new jsPDF({
                orientation: "portrait",
                unit: "px",
                format: [canvas.width, canvas.height],
            });
            pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
            pdf.save("career_analysis.pdf");
        });
    };
    return (
        <div className="results-container">
            <button onClick={downloadPDF} className="download-button">
                Download PDF
            </button>
            <div id="results-content">
                <h2>Career Simulation Results</h2>
                <div id="cr-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Path</th>
                                <th>Feasibility</th>
                                <th>Satisfaction</th>
                                <th>Burnout</th>
                                <th>2030 €</th>
                                <th>2040 €</th>
                            </tr>
                        </thead>
                        <tbody>
                            {career_paths.map((p, i) => (
                                <tr key={i}>
                                    <td>{p.name}</td>
                                    <td>{p.feasibility}</td>
                                    <td>{p.satisfaction}</td>
                                    <td>{p.burnout_risk}</td>
                                    <td>{p.financial_projection["2030"].toLocaleString()}</td>
                                    <td>{p.financial_projection["2040"].toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {career_paths.map((p, i) => (
                    <div key={i} className="path-block">
                        <h3>{p.name}</h3>
                        <p><b>Pros:</b> {p.pros}</p>
                        <p><b>Cons:</b> {p.cons}</p>
                        <p><b>Next Steps:</b> {p.next_steps}</p>
                    </div>
                ))}

                <div className="bottom-line">
                    <h3>Bottom Line</h3>
                    <p>{bottom_line}</p>
                </div>
            </div>
        </div>
    );
}
