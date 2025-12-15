import "./globals.css";

export const metadata = {
  title: "Alejandro De La Mora | AI Solutions Architect",
  description:
    "AI Solutions Architect portfolio featuring agentic AI, cloud architecture, and production GenAI delivery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
