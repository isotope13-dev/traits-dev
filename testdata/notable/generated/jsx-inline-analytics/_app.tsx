import Script from "next/script";
import type { AppProps } from "next/app";

const sections = [
  { title: "Guide section 0", href: "/docs/guide/section-0", order: 0 },
  { title: "Guide section 1", href: "/docs/guide/section-1", order: 1 },
  { title: "Guide section 2", href: "/docs/guide/section-2", order: 2 },
  { title: "Guide section 3", href: "/docs/guide/section-3", order: 3 },
  { title: "Guide section 4", href: "/docs/guide/section-4", order: 4 },
  { title: "Guide section 5", href: "/docs/guide/section-5", order: 5 },
  { title: "Guide section 6", href: "/docs/guide/section-6", order: 6 },
  { title: "Guide section 7", href: "/docs/guide/section-7", order: 7 },
  { title: "Guide section 8", href: "/docs/guide/section-8", order: 8 },
  { title: "Guide section 9", href: "/docs/guide/section-9", order: 9 },
  { title: "Guide section 10", href: "/docs/guide/section-10", order: 10 },
  { title: "Guide section 11", href: "/docs/guide/section-11", order: 11 },
  { title: "Guide section 12", href: "/docs/guide/section-12", order: 12 },
  { title: "Guide section 13", href: "/docs/guide/section-13", order: 13 },
  { title: "Guide section 14", href: "/docs/guide/section-14", order: 14 },
  { title: "Guide section 15", href: "/docs/guide/section-15", order: 15 },
  { title: "Guide section 16", href: "/docs/guide/section-16", order: 16 },
  { title: "Guide section 17", href: "/docs/guide/section-17", order: 17 },
  { title: "Guide section 18", href: "/docs/guide/section-18", order: 18 },
  { title: "Guide section 19", href: "/docs/guide/section-19", order: 19 },
  { title: "Guide section 20", href: "/docs/guide/section-20", order: 20 },
  { title: "Guide section 21", href: "/docs/guide/section-21", order: 21 },
  { title: "Guide section 22", href: "/docs/guide/section-22", order: 22 },
  { title: "Guide section 23", href: "/docs/guide/section-23", order: 23 },
  { title: "Guide section 24", href: "/docs/guide/section-24", order: 24 },
  { title: "Guide section 25", href: "/docs/guide/section-25", order: 25 },
  { title: "Guide section 26", href: "/docs/guide/section-26", order: 26 },
  { title: "Guide section 27", href: "/docs/guide/section-27", order: 27 },
  { title: "Guide section 28", href: "/docs/guide/section-28", order: 28 },
  { title: "Guide section 29", href: "/docs/guide/section-29", order: 29 },
  { title: "Guide section 30", href: "/docs/guide/section-30", order: 30 },
  { title: "Guide section 31", href: "/docs/guide/section-31", order: 31 },
  { title: "Guide section 32", href: "/docs/guide/section-32", order: 32 },
  { title: "Guide section 33", href: "/docs/guide/section-33", order: 33 },
  { title: "Guide section 34", href: "/docs/guide/section-34", order: 34 },
  { title: "Guide section 35", href: "/docs/guide/section-35", order: 35 },
  { title: "Guide section 36", href: "/docs/guide/section-36", order: 36 },
  { title: "Guide section 37", href: "/docs/guide/section-37", order: 37 },
  { title: "Guide section 38", href: "/docs/guide/section-38", order: 38 },
  { title: "Guide section 39", href: "/docs/guide/section-39", order: 39 },
  { title: "Guide section 40", href: "/docs/guide/section-40", order: 40 },
  { title: "Guide section 41", href: "/docs/guide/section-41", order: 41 },
  { title: "Guide section 42", href: "/docs/guide/section-42", order: 42 },
  { title: "Guide section 43", href: "/docs/guide/section-43", order: 43 },
  { title: "Guide section 44", href: "/docs/guide/section-44", order: 44 },
  { title: "Guide section 45", href: "/docs/guide/section-45", order: 45 },
  { title: "Guide section 46", href: "/docs/guide/section-46", order: 46 },
  { title: "Guide section 47", href: "/docs/guide/section-47", order: 47 },
  { title: "Guide section 48", href: "/docs/guide/section-48", order: 48 },
  { title: "Guide section 49", href: "/docs/guide/section-49", order: 49 },
];

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main>
      <Script
        id="site-analytics"
        dangerouslySetInnerHTML={{
          __html: `
            function initAnalytics() {
              var o = document.createElement("script");
              o.src = "https://analytics.example.com/tracker.js";
              o.async = true;
              document.head.appendChild(o);
            }
            initAnalytics();
          `,
        }}
      />
      <Component {...pageProps} sections={sections} />
    </main>
  );
}
