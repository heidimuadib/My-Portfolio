import "./globals.css";

export const metadata = {
  title: "Paul Bongaos — Automation Engineer & Full-Stack Developer",
  description:
    "Selected automation and full-stack work by Paul Bongaos, based in Bohol, Philippines.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f1eb" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0d" },
  ],
};

const themeScript = `
  (function () {
    try {
      var saved = localStorage.getItem('portfolio-theme');
      var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.dataset.theme = saved || (systemDark ? 'dark' : 'light');
    } catch (error) {
      document.documentElement.dataset.theme = 'light';
    }
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
