import React, { useState, useEffect } from "react";
import ProfileCard from "./ProfileCard";
import "./index.css";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: "Shaaz Siddiqi",
      bio: "Frontend Developer",
      avatar: "images/team1.jpg",
      isFollowed: false,
    },
    {
      id: 2,
      name: "Ujala Shahid",
      bio: "Backend Developer",
      avatar: "images/team2.jpg",
      isFollowed: true,
    },
    {
      id: 3,
      name: "Ali Ahmed",
      bio: "UI/UX Designer",
      avatar: "images/team3.jpg",
      isFollowed: false,
    },
  ]);

  const toggleFollow = (id) => {
    setProfiles((prevProfiles) =>
      prevProfiles.map((profile) =>
        profile.id === id
          ? { ...profile, isFollowed: !profile.isFollowed }
          : profile
      )
    );
  };

  const filteredProfiles = profiles.filter((profile) =>
    profile.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    console.log("Follow status updated:", profiles);
  }, [profiles]);

  return (
    <div className={`app-container ${darkMode ? "dark" : ""}`}>
      {/* Page Title */}
      <h1 className="page-title">React Profile Cards</h1>

      {/* Theme toggle */}
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>

      {/* Search bar */}
      <input
        type="text"
        className="search-bar"
        placeholder="Search users..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Profile cards grid */}
      <div className="cards-grid">
        {filteredProfiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            {...profile}
            onToggleFollow={() => toggleFollow(profile.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
