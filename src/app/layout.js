import "./globals.css";

export const metadata = {
  title: "Nittany Food Science AI | Penn State Graduate Assistant",
  description: "AI-powered assistant for Food Science graduate students at Penn State University",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="grain-overlay">{children}</body>
    </html>
  );
}
