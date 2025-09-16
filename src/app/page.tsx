// src/app/page.tsx
import React from "react";
import Banner from "./home/banner";

export default function HomePage() {
  return (
    <main>
      {/* Banner is an async server component, it will fetch on server */}
      {/* If you're using TypeScript + "use client" anywhere above, note Banner remains server-side. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <Banner />
      <section style={{ padding: 24 }}>
        <h2>Other content</h2>
        <p>Saytın digər hissəsi...</p>
      </section>
    </main>
  );
}
