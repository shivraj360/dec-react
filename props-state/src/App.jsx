
import React from "react";

const websites = [
  {
    name: "Wikipedia",
    url: "https://wikipedia.org",
    category: "Education"
  },
  {
    name: "CodePen",
    url: "https://codepen.io",
    category: "Development"
  },
  {
    name: "Internet Archive",
    url: "https://archive.org",
    category: "Research"
  }
];

function App() {
  return (
    <div>
      <h1>Explore the Internet</h1>

      {websites.map((site, index) => (
        <div key={index}>
          <h2>{site.name}</h2>
          <p>{site.category}</p>
          <a href={site.url} target="_blank"
             rel="noreferrer">
            Visit Website
          </a>
        </div>
      ))}
    </div>
  );
}

export default App;
