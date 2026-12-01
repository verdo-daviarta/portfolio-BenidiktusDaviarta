import Image from "next/image";
import { socialProfiles } from "@/data/social-profiles";

function SocialProfileContent({
  platform,
  name,
  handle,
  avatar,
  bio,
}: (typeof socialProfiles)[number]) {
  return (
    <>
      <div className="social-profile-heading">
        <Image
          className="social-profile-avatar"
          src={avatar}
          alt=""
          width={52}
          height={52}
        />
        <div>
          <h2>{name}</h2>
          <p className="social-profile-handle">{handle}</p>
        </div>
      </div>
      <p className="social-profile-bio">{bio}</p>
      <span className="social-profile-action">
        Visit {platform}
        <span aria-hidden="true">↗</span>
      </span>
    </>
  );
}

export function SocialProfileCards() {
  return (
    <ul className="social-profile-list">
      {socialProfiles.map((profile) => (
        <li key={profile.platform}>
          <a
            className="social-profile-card"
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${profile.platform} (opens in a new tab)`}
          >
            <div className="social-profile-content">
              <SocialProfileContent {...profile} />
            </div>
            <div
              className="social-profile-content social-profile-overlay"
              aria-hidden="true"
            >
              <SocialProfileContent {...profile} />
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
