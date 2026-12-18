import "./globals.css";

export const metadata = { title: "DoomFix", description: "Verified autonomous bug fixing" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

