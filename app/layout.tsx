import "./globals.css";

export const metadata = {
  title: "TodoMatic",
  description: "A Next.js Todo App",
};

function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

export default RootLayout;
