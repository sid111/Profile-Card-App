import React from "react";

const ProfileCard = ({ name, bio, avatar, isFollowed, onToggleFollow }) => {
  return (
    <div className="profile-card">
      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>{bio}</p>
      <button
        className={`follow-btn ${isFollowed ? "unfollow" : ""}`}
        onClick={onToggleFollow}
      >
        {isFollowed ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
};

export default ProfileCard;
