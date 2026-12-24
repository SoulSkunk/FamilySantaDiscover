import "./globals.css";

export const metadata = {
  title: "Les cadeaux de Noël",
  robots: { index: false },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Noël" },
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
