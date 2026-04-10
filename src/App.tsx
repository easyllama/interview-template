import data from "./data.json";

export default function App() {
  return (
    <div>
      <h1>{data.company} — Compliance Dashboard</h1>
      <p>
        You have {data.compliance_summary.length} trainings and{" "}
        {data.learners.length} learner records loaded. Start building here!
      </p>
    </div>
  );
}
