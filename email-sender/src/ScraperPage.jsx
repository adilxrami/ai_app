import React, { useState } from "react";

export default function ScraperPage() {
  const [urls, setUrls] = useState("");
  const [depth, setDepth] = useState(1);
  const [loading, setLoading] = useState(false);
  const [emails, setEmails] = useState([]);
  const [message, setMessage] = useState("");

  const handleScrape = async () => {
    setLoading(true);
    setMessage("");
    setEmails([]);

    try {
      const response = await fetch("http://localhost:5000/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          urls: urls.split(",").map((u) => u.trim()),
          depth: parseInt(depth, 10),
        }),
      });

      const data = await response.json();
      if (data.error) {
        setMessage("❌ " + data.error);
      } else {
        setMessage("✅ Scraping complete!");
        setEmails(data.emails || []);
      }
    } catch (err) {
      setMessage("❌ Failed: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Email Scraper</h1>

      <div className="mb-6 border rounded p-4 space-y-4 shadow">
        <input
          type="text"
          placeholder="Enter website URLs (comma separated)"
          value={urls}
          onChange={(e) => setUrls(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Depth (e.g. 1 or 2)"
          value={depth}
          onChange={(e) => setDepth(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <button
          onClick={handleScrape}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {loading ? "Scraping..." : "Start Scraping"}
        </button>
      </div>

      {message && <p className="mb-4">{message}</p>}

      {emails.length > 0 && (
        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-2">
            Found {emails.length} unique emails:
          </h2>
          <p className="break-words">{emails.join(", ")}</p>
          <div className="mt-4">
            <a
              href="http://localhost:5000/download"
              className="text-blue-600 underline"
            >
              Download Word File
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
