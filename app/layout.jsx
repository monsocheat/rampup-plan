import "./globals.css";

export const metadata = {
  title: "RampUp | Production Planning",
  description: "Multi-factory production ramp-up planning and monitoring",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
