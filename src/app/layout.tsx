import { Zen_Kaku_Gothic_New } from "next/font/google";
import Header from "./components/Header";
import "./globals.css";

const font = Zen_Kaku_Gothic_New({
  weight: ["500", "700"],
  preload: false,
  variable: "--font-zen",
});

export const metadata = {
  title: "イタダキロード",
  description: "場所検索サービス",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={font.variable}>
      <body className="bg-background text-foreground font-sans font-medium h-dvh flex flex-col">
        <Header />
        <div className="flex-1 min-h-0">{children}</div>
      </body>
    </html>
  );
}