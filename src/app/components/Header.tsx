import Link from "next/link";

export default function Header() {
  return (
    <header className="shrink-0 h-14 flex items-center justify-center bg-header">
      <Link href="/" className="px-3 py-2 text-lg font-bold tracking-wider">
        イタダキロード
      </Link>
    </header>
  );
}
