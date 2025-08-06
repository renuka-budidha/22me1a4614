import React, { useState } from "react";
import UrlShortener from "./components/UrlShortener";
import UrlList from "./components/UrlList";
import './App.css'; // Don't forget this!

function App() {
  const [urls, setUrls] = useState([]);

  const addShortUrl = (original, short) => {
    setUrls(prev => [...prev, { original, short }]);
  };

  return (
    <div className="app-container">
      <h2>React URL Shortener</h2>
      <UrlShortener onShorten={addShortUrl} />
      <UrlList urls={urls} />
    </div>
  );
}

export default App;
