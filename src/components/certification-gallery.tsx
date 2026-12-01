"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { certifications } from "@/data/certifications";
import { Icon } from "./icons";

type Certificate = (typeof certifications)[number];

const categories = Array.from(
  new Set(certifications.map((certificate) => certificate.category)),
);
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function CertificationGallery() {
  const [category, setCategory] = useState<Certificate["category"] | null>(
    null,
  );
  const [selected, setSelected] = useState<Certificate | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const visibleCertificates = category
    ? certifications.filter((certificate) => certificate.category === category)
    : certifications;

  useEffect(() => {
    if (selected) dialogRef.current?.showModal();
  }, [selected]);

  return (
    <div>
      <div
        className="gallery-filters credential-filters"
        role="group"
        aria-label="Filter certifications"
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
