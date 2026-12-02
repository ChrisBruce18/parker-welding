
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type PhotoGalleryProps = {
  photos: string[];
};

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto]);

  return (
    <>
      <div className="photo-grid">
        {photos.map((photo, index) => (
          <button
            type="button"
            className="photo-card"
            key={photo}
            onClick={() => setSelectedPhoto(photo)}
            aria-label={`Enlarge project photograph ${index + 1}`}
            style={{
              border: 0,
              padding: 0,
              background: "transparent",
              cursor: "zoom-in",
              textAlign: "inherit",
              width: "100%",
            }}
          >
            <div className="photo-frame">
              <Image
                src={`/images/${encodeURIComponent(photo)}`}
                alt={`Parker Welding project ${index + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                priority={index < 3}
              />
            </div>
          </button>
        ))}
      </div>

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged project photograph"
          onClick={() => setSelectedPhoto(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(15, 16, 15, 0.94)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 20px",
            cursor: "zoom-out",
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close enlarged photograph"
            style={{
              position: "absolute",
              top: "20px",
              right: "24px",
              border: 0,
              background: "transparent",
              color: "#E4DED2",
              fontSize: "36px",
              cursor: "pointer",
              zIndex: 2,
            }}
          >
            ×
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "default",
            }}
          >
            <Image
              src={`/images/${encodeURIComponent(selectedPhoto)}`}
              alt="Enlarged Parker Welding project"
              width={2400}
              height={1800}
              sizes="92vw"
              style={{
                width: "auto",
                height: "auto",
                maxWidth: "92vw",
                maxHeight: "88vh",
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
