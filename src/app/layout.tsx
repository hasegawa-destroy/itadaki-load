import "./globals.css";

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
    <html lang="ja">
      <body className="bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}