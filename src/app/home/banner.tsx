// src/app/home/banner.tsx
import React from "react";

type HeroResp = {
  id: number;
  isActive: boolean;
  backgroundType: "IMAGE" | "VIDEO" | string;
  imageUrl: string | null;
  imageUrlMobile?: string | null;
  videoUrl?: string | null;
  videoPosterUrl?: string | null;
  title?: string | null;
  subtitle?: string | null;
};

const API_URL = "https://api.dubaiyachts.com/properties/api/v1/hero/web";

export default async function Banner() {
  let hero: HeroResp | null = null;

  try {
    const res = await fetch(API_URL, {
      // server-side fetch with short revalidation; dəyişmək istəsəniz tənzimləyin
      next: { revalidate: 60 }, // 60s cache; və ya `{ revalidate: 0 }` / `no-store` üçün real-time
    });

    if (!res.ok) {
      console.error("Hero API error:", res.status, await res.text());
    } else {
      hero = await res.json();
    }
  } catch (err) {
    console.error("Failed to fetch hero:", err);
    hero = null;
  }

  // fallback data əgər API null və ya deaktivdirsə
  if (!hero || !hero.isActive) {
    return (
      <section
        style={{
          padding: "60px 20px",
          textAlign: "center",
          background: "#f5f5f5",
        }}
        aria-label="Default banner"
      >
        <h2>Welcome to MTR Properties</h2>
        <p>The featured hero is currently unavailable.</p>
      </section>
    );
  }

  const image = hero.imageUrlMobile || hero.imageUrl;
  const isImage = hero.backgroundType === "IMAGE" && !!image;
  const isVideo = hero.backgroundType === "VIDEO" && !!hero.videoUrl;

  return (
    <section
      aria-label="Hero banner"
      style={{
        position: "relative",
        minHeight: 360,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        overflow: "hidden",
      }}
    >
      {/* Background: image or video */}
      {isImage && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url("${image}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.6)",
            zIndex: 0,
          }}
        />
      )}

      {isVideo && hero.videoUrl && (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={hero.videoPosterUrl || undefined}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
            filter: "brightness(0.6)",
          }}
        >
          <source src={hero.videoUrl} />
        </video>
      )}

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1100,
          padding: "40px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: 36, margin: 0 }}>
          {hero.title ?? "Discover Luxury Properties"}
        </h1>
        {hero.subtitle && (
          <p style={{ marginTop: 12, fontSize: 18, opacity: 0.95 }}>
            {hero.subtitle}
          </p>
        )}
      </div>

      {/* Optional overlay for darker effect */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.5) 100%)",
          zIndex: 1,
        }}
      />
    </section>
  );
}
