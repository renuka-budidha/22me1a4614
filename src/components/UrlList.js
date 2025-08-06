import React from "react";
import logger from "../middleware/logger";

function UrlList({ urls }) {
  const handleCopy = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl);
    logger("Short URL copied to clipboard", { shortUrl });
    alert("Short URL copied to clipboard!");
  };

  return (
    <div className="short-urls-list">
      <h3>Shortened URLs</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {urls.map(({ original, short }, i) => (
          <li key={i}>
            <div>
              <b>Original:</b> <a href={original} target="_blank" rel="noreferrer">{original}</a>
            </div>
            <div>
              <b>Short:</b> <a href={short} target="_blank" rel="noreferrer">{short}</a>
              <button
                className="copy-btn"
                onClick={() => handleCopy(short)}
              >
                Copy
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UrlList;
