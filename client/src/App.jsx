import { useState } from "react";

function App() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const checkBackend = async () => {
    try {
      setLoading(true);
      setStatus("");

      const response = await fetch("/api/health");

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "API request failed");
      }

      setStatus(data.message);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-cream flex items-center justify-center">
      <div className="text-center p-8">
        <h1 className="text-5xl font-bold text-emerald">Vita Fast</h1>

        <p className="mt-4 text-lg text-emerald">Project initialization</p>

        <button
          onClick={checkBackend}
          disabled={loading}
          className="mt-6 px-6 py-3 bg-emerald text-cream rounded-lg hover:bg-gold hover:text-emerald transition-colors disabled:opacity-50"
        >
          {loading ? "Checking..." : "Test Backend Connection"}
        </button>

        {status && <p className="mt-4 font-medium">{status}</p>}
      </div>
    </main>
  );
}

export default App;
