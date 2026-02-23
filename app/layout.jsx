export const metadata = {
  title: "Library Research Guide",
  description: "A research-guide page for patrons, with image tools alongside the usual databases.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
