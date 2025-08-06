import React, { useState } from "react";
import logger from "../middleware/logger";

function UrlShortener({ onShorten }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleShorten = (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError("Please enter a URL.");
      logger("URL input field is empty");
      return;
    }
    try {
      const shortCode = Math.random().toString(36).substr(2, 5);
      const shortUrl = `https://short.ly/${shortCode}`;
      onShorten(url, shortUrl);
      logger("URL shortened", { original: url, short: shortUrl });
      setUrl("");
      setError("");
    } catch (err) {
      logger("Error shortening URL", err);
      setError("Failed to shorten the URL.");
    }
  };

  return (
    <form onSubmit={handleShorten}>
      <input
        type="url"
        placeholder="Paste URL here"
        value={url}
        onChange={e => setUrl(e.target.value)}
      />
      <button type="submit">Shorten</button>
      {error && <div className="error-message">{error}</div>}
    </form>
  );
}

export default UrlShortener;
