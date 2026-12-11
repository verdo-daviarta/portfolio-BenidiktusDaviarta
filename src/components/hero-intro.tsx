"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

export function HeroIntro() {
  const [showPortrait, setShowPortrait] = useState(false);
  const nameRef = useRef<HTMLButtonElement>(null);
  const portraitRef = useRef<HTMLButtonElement>(null);
  const interacted = useRef(false);

  useEffect(() => {
    if (!interacted.current) return;
    const target = showPortrait ? portraitRef.current : nameRef.current;
    target?.focus({ preventScroll: true });
  }, [showPortrait]);

  function togglePortrait(visible: boolean) {
    interacted.current = true;
    setShowPortrait(visible);
  }

  const [firstName, ...remainingNames] = profile.name.split(" ");

  return (
    <div
      className="hero-intro hero-switch"
      data-view={showPortrait ? "portrait" : "intro"}
    >
      <div
        className="hero-text-panel"
        aria-hidden={showPortrait}
        inert={showPortrait}
      >
        <h1 id="hero-title" aria-label={profile.name}>
          <button
            ref={nameRef}
            type="button"
            className="hero-name-button"
            aria-label={`Show portrait of ${profile.name}`}
            aria-controls="hero-portrait-panel"
            aria-expanded={showPortrait}
            title="Show portrait"
            onClick={() => togglePortrait(true)}
          >
            {firstName}{" "}
            <span className="hero-name-last-line">
              <span>
                {remainingNames.join(" ")}
                <span className="name-period">.</span>
              </span>
              <span className="hero-name-cue" aria-hidden="true">
                <Image
                  src="/profile-click.png"
                  alt=""
                  width={2709}
                  height={1766}
                  sizes="97px"
                  loading="eager"
                  draggable={false}
                />
              </span>
            </span>
          </button>
        </h1>
        <div className="hero-meta">
          <p className="hero-role">
            {profile.role}
            <br />
            <span>{profile.secondaryRole}</span>
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#projects">
              Review my projects
            </a>
            <a
              className="button button-outline"
              href="/Benidiktus_Daviarta_CV_2026.pdf"
              download
            >
              Resume
            </a>
          </div>
        </div>
      </div>
      <div
        id="hero-portrait-panel"
        className="hero-portrait-panel"
        aria-hidden={!showPortrait}
        inert={!showPortrait}
      >
        <button
          ref={portraitRef}
          type="button"
          className="hero-portrait-button"
          aria-label="Return to introduction"
          aria-describedby="hero-portrait-slogan"
          title="Return to introduction"
          onClick={() => togglePortrait(false)}
        >
          <span className="hero-portrait-frame">
            <Image
              src="/hero photos.png"
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              loading="eager"
              fetchPriority="high"
              draggable={false}
              className="hero-portrait-image"
            />
          </span>
          <span id="hero-portrait-slogan" className="hero-portrait-slogan">
            <span>Tested by me, </span>
            <span>trusted by yours.</span>
          </span>
        </button>
      </div>
    </div>
  );
}
