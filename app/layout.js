import "./globals.css";

export const metadata = {
  title: "Happy Birthday My Love 🎂💕",
  description: "A birthday surprise just for you",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
