import { useEffect } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const reels = [
  { url: "https://www.instagram.com/reel/DNgMvyVNx8E/", title: "Explore body & emotions through movement" },
  { url: "https://www.instagram.com/reel/DG8mepXNiVy/", title: "Body awareness & alignment through flow" },
  { url: "https://www.instagram.com/reel/C-BZfEStyTU/", title: "Finding rhythm in the spin" },
];

export const InstagramReels = () => {
  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => window.instgrm?.Embeds.process();
    document.body.appendChild(script);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {reels.map(({ url, title }) => (
        <div key={url} className="flex flex-col items-center gap-4">
          <h3 className="font-heading font-semibold text-lg text-foreground text-center px-4">{title}</h3>
          <div className="w-full max-w-[340px] mx-auto instagram-embed-container">
            <blockquote
              className="instagram-media"
              data-instgrm-captioned
              data-instgrm-permalink={url}
              data-instgrm-version="14"
              style={{ background: "transparent", border: 0, borderRadius: "12px", margin: "0 auto", maxWidth: "340px", minWidth: "280px", padding: 0, width: "100%" }}
            >
              <div style={{ padding: "16px" }}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                  View this post on Instagram
                </a>
              </div>
            </blockquote>
          </div>
        </div>
      ))}
    </div>
  );
};
