import data from "./data.json";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card">
        <div className="mx-auto flex h-14 max-w-5xl items-center px-6">
          <span className="text-lg font-semibold">{data.company}</span>
          <span className="ml-2 text-muted-foreground">
            Compliance Dashboard
          </span>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <p className="text-muted-foreground">
          {data.compliance_summary.length} trainings &middot;{" "}
          {data.learners.length} learner records loaded. Start building here!
        </p>
      </main>
    </div>
  );
}
