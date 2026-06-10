import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/InputForm.css";
import FloatingWords from "./Words";

export default function InputForm() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    // 1️⃣ Core Identity
    age: "",
    gender: "",
    countryOfBirth: "",
    currentCountry: "",
    yearsAbroad: "",
    relationshipStatus: "",
    dependents: "",
    healthStatus: "",

    // 2️⃣ Education & Skills
    highestDegree: "",
    fieldsOfStudy: "",
    learningAbility: "",
    learningStyle: "",
    languagesSpoken: "",

    // 3️⃣ Career Trajectory
    totalExperience: "",
    mainFields: "",
    mostFulfillingRole: "",
    leastFulfillingRole: "",
    majorCareerShifts: "",
    currentJobTitle: "",
    jobSatisfaction: "",
    burnoutLevel: "",
    entrepreneurialExperience: "",
    leadershipExperience: "",

    // 4️⃣ Financial Situation
    currentIncome: "",
    savings: "",
    debts: "",
    desiredIncome: "",
    financialStress: "",
    financialGoal: "",

    // 5️⃣ Personality & Motivation
    strengths: "",
    weaknesses: "",
    motivation: "",
    workEnvironment: "",
    energySource: "",
    fulfillmentDefinition: "",

    // 6️⃣ Current Situation & Decision Point
    currentFocus: "",
    currentChallenges: "",
    openToStudy: "",
    studyFields: "",
    futureOutcome: "",
    riskTolerance: "",
    happinessLevel: "",
    stressLevel: "",
    relationshipImpact: "",
  });

  const textAreas = [
    "majorCareerShifts",
    "entrepreneurialExperience",
    "strengths",
    "weaknesses",
    "currentChallenges",
    "fulfillmentDefinition",
    "futureOutcome",
  ];

  const numberFields = [
    "age",
    "yearsAbroad",
    "dependents",
    "totalExperience",
    "jobSatisfaction",
    "burnoutLevel",
    "currentIncome",
    "savings",
    "debts",
    "desiredIncome",
    "financialStress",
    "riskTolerance",
    "happinessLevel",
    "stressLevel",
  ];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // show spinner

    try {
      const res = await axios.post("/api/analyze", formData);
      navigate("/results", { state: { response: res.data.result } });
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Try again later.");
    } finally {
      setLoading(false); // hide spinner when done
    }
  };


  return (<div>
    <FloatingWords name1="&#127809;" name2="&#127809;" number="20" />
    <div className="form-container">
      <h2>Life & Career Analysis Input</h2>
      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Analyzing your data... please wait a few seconds.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          {/* Section 1 */}
          <h3>Personal Background</h3>
          <div className="form-section">
            {[
              "age",
              "gender",
              "countryOfBirth",
              "currentCountry",
              "yearsAbroad",
              "relationshipStatus",
              "dependents",
              "healthStatus",
            ].map((key) => (
              <div className="form-group" key={key}>
                {/* <label>{key.replace(/([A-Z])/g, " $1").toLocaleLowerCase()}</label> */}
                <input
                  type={numberFields.includes(key) ? "number" : "text"}
                  name={key.split(":")[0]}
                  placeholder={key.replace(/([A-Z])/g, " $1")}
                  onChange={handleChange}
                />
              </div>
            ))}
          </div>

          {/* Section 2 */}
          <h3>Education & Skills</h3>
          <div className="form-section">
            {["highestDegree", "fieldsOfStudy", "learningAbility:Eg.FastModerateSlow", "learningStyle:Eg.Self-studyStructuredCollaborative", "languagesSpoken"].map((key) => (
              <div className="form-group" key={key.split(":")[0]}>
                {/* <label>{key.replace(/([A-Z])/g, " $1").toLocaleLowerCase()}</label> */}
                <input type="text" name={key.split(":")[0]} placeholder={key.replace(/([A-Z])/g, " $1")} onChange={handleChange} />
              </div>
            ))}
          </div>

          {/* Section 3 */}
          <h3>Career Trajectory</h3>
          <div className="form-section">
            {[
              "totalExperience:InYears",
              "mainFields",
              "mostFulfillingRole",
              "leastFulfillingRole",
              "majorCareerShifts",
              "currentJobTitle",
              "jobSatisfaction: 1-10",
              "burnoutLevel: 1-10",
              "entrepreneurialExperience",
              "leadershipExperience:YesNo",
            ].map((key) => (
              <div className="form-group" key={key.split(":")[0]}>
                {textAreas.includes(key.split(":")[0]) ? (
                  <div>
                    {/* <label>{key.replace(/([A-Z])/g, " $1").toLocaleLowerCase()}</label> */}
                    <textarea name={key.split(":")[0]} placeholder={key.replace(/([A-Z])/g, " $1")} onChange={handleChange} />
                  </div>
                ) : (
                  <input
                    type={numberFields.includes(key.split(":")[0]) ? "number" : "text"}
                    name={key.split(":")[0]}
                    placeholder={key.replace(/([A-Z])/g, " $1")}
                    onChange={handleChange}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Section 4 */}
          <h3>Financial Situation</h3>
          <div className="form-section">
            {["currentMonthlyIncomeInEur", "savingsInEur", "debtsInEur", "desiredIncomeInEur", "financialStress: 1-10", "financialGoal:Stability,Wealth,Freedom"].map((key) => (
              <div className="form-group" key={key.split(":")[0]}>
                <input
                  type={numberFields.includes(key.split(":")[0]) ? "number" : "text"}
                  name={key.split(":")[0]}
                  placeholder={key.replace(/([A-Z])/g, " $1")}
                  onChange={handleChange}
                />
              </div>
            ))}
          </div>

          {/* Section 5 */}
          <h3>Personality & Motivation</h3>
          <div className="form-section">
            {["topThreeStrengths", "topThreeWeaknesses", "motivation:GrowthImpactMoneyStabilityCreativity", "workEnvironment:StructuredFlexibleEntrepreneurialRemote", "energySource:PeopleIdeasSystems", "fulfillmentDefinition"].map(
              (key) => (
                <div className="form-group" key={key.split(":")[0]}>
                  {textAreas.includes(key.split(":")[0]) ? (
                    <textarea name={key.split(":")[0]} placeholder={key.replace(/([A-Z])/g, " $1")} onChange={handleChange} />
                  ) : (
                    <input
                      type="text"
                      name={key.split(":")[0]}
                      placeholder={key.replace(/([A-Z])/g, " $1")}
                      onChange={handleChange}
                    />
                  )}
                </div>
              )
            )}
          </div>

          {/* Section 6 */}
          <h3>Current Goals & Situation</h3>
          <div className="form-section">
            {[
              "currentFocus",
              "currentChallenges",
              "openToStudy:YesNo",
              "studyFields",
              "futureOutcome",
              "riskTolerance: 1-10",
              "happinessLevel: 1-10",
              "stressLevel: 1-10",
              "relationshipImpact:SupportiveDistructive",
            ].map((key) => (
              <div className="form-group" key={key.split(":")[0]}>
                {textAreas.includes(key.split(":")[0]) ? (
                  <textarea name={key.split(":")[0]} placeholder={key.replace(/([A-Z])/g, " $1")} onChange={handleChange} />
                ) : (
                  <input
                    type={numberFields.includes(key) ? "number" : "text"}
                    name={key.split(":")[0]}
                    placeholder={key.replace(/([A-Z])/g, " $1")}
                    onChange={handleChange}
                  />
                )}
              </div>
            ))}
          </div>

          <button type="submit" className="submit-button">
            Generate Analysis
          </button>
        </form>
      )}
    </div>
  </div>
  );
}
