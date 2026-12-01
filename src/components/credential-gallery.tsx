"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Credential } from "@/data/credentials";
import { Icon } from "./icons";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function CredentialGallery({
  credentials,
  filterLabel,
  className,
}: {
  credentials: Credential[];
  filterLabel?: string;
  className?: string;
}) {
  const [category, setCategory] = useState<string | null>(null);
  const [selected, setSelected] = useState<Credential | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const categories = [...new Set(credentials.map((item) => item.category))];
  const visibleCertificates = category
    ? credentials.filter((certificate) => certificate.category === category)
    : credentials;

  useEffect(() => {
    if (selected) dialogRef.current?.showModal();
  }, [selected]);

  return (
    <div className={className}>
      {filterLabel && (
        <div
          className="gallery-filters credential-filters"
          role="group"
          aria-label={filterLabel}
        >
          <button
            type="button"
            aria-pressed={category === null}
            onClick={() => setCategory(null)}
          >
            All
          </button>
          {categories.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={category === filter}
              onClick={() => setCategory(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      )}
      <div className="credential-grid">
        {visibleCertificates.map((certificate) => (
          <article className="credential-record" key={certificate.id}>
            <Image
              className="credential-cover"
              src={certificate.image.src}
              alt=""
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 1000px) 46vw, 380px"
            />
            <header>
              <h2>{certificate.title}</h2>
              <p className="credential-issuer">{certificate.issuer}</p>
              <span className="credential-category">
                {certificate.category}
              </span>
            </header>
            <div className="credential-footer">
              <p className="credential-date">
                <span>{certificate.dateLabel}</span>{" "}
                <time dateTime={certificate.date}>
                  {dateFormat.format(new Date(certificate.date))}
                </time>
              </p>
              <div className="credential-actions">
                {certificate.format === "image" && (
                  <button
                    className="credential-action"
                    type="button"
                    aria-label={`Preview ${certificate.title}`}
                    onClick={() => setSelected(certificate)}
                  >
                    Preview
                  </button>
                )}
                <a
                  className="credential-action"
                  href={certificate.verificationUrl}
                  aria-label={`${certificate.format === "pdf" ? "Preview" : "Verify"} ${certificate.title} (opens in a new tab)`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {certificate.format === "pdf" ? "Preview" : "Verify"}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className="preview-dialog credential-dialog"
        aria-labelledby="credential-preview-title"
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="dialog-inner">
            <header className="dialog-header">
              <h2 id="credential-preview-title">{selected.title}</h2>
              <form method="dialog">
                <button
                  type="submit"
                  className="dialog-close"
                  aria-label="Close certificate preview"
                >
                  <Icon name="close" />
                </button>
              </form>
            </header>
            <Image
              className="credential-preview-image"
              {...selected.image}
              alt={`Certificate for ${selected.title}`}
              sizes="(max-width: 640px) 85vw, 480px"
            />
          </div>
        )}
      </dialog>
    </div>
  );
}
