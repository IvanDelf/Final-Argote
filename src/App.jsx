import React, { useState } from "react";
import { countryListLookup } from "./language_spoken";

function App() {
  const [language, setLanguage] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setLanguage(e.target.value);
  };

  const handleSearch = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await countryListLookup(language);
      setCountries(result || []);
    } catch (err) {
      setError("Unable to fetch countries.");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Language Spoken Lookup</h1>

      <input
        type="text"
        placeholder="Enter a language..."
        value={language}
        onChange={handleInputChange}
      />

      <button onClick={handleSearch} disabled={!language || loading}>
        {loading ? "Loading..." : "Search"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {countries.length > 0 && (
        <>
          <h2>
            Countries that speak "{language}": {countries.length}
          </h2>
          <ul>
            {countries.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </>
      )}

      {!loading && countries.length === 0 && language && !error && (
        <p>No countries found.</p>
      )}
    </div>
  );
}

export default App;
