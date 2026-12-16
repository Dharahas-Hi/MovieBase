import { useState } from "react";
import "./CastCard.css";

function CastCard({ cast }) {
  const [imgFailed, setImgFailed] = useState(false);

  const name = cast.name || cast.actor_name || "Unknown";
  const character = cast.character || cast.character_name || "";
  const profileUrl = cast.profile_url || cast.actor_image_url || "";
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="cast-card">
      {profileUrl && !imgFailed ? (
        <img
          className="cast-avatar"
          src={profileUrl}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="cast-avatar-placeholder">{initials}</div>
      )}
      <div className="cast-name" title={name}>{name}</div>
      <div className="cast-character" title={character}>{character || "Unknown Role"}</div>
    </div>
  );
}

export default CastCard;
