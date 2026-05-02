"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import IconRow from "./components/IconRow";

export default function Home() {
  const [location, setLocation] = useState("");
  const router = useRouter();

  const handleSearch = async () => {
    if (!location) {
      alert("場所を入力してください");
      return;
    }

    const res = await fetch(`https://7n3j0d1566.execute-api.ap-northeast-1.amazonaws.com/default/geocodeLambda?location=${encodeURIComponent(location)}`);
    const data = await res.json();

    if (!res.ok) {
      alert("場所が見つかりません");
      return;
    }

    router.push(`/search?lat=${data.lat}&lng=${data.lng}`);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white text-black px-4">

      {/* タイトル */}
      <div className="flex flex-col items-center">
        <IconRow direction="left" />
        <h1 className="text-4xl md:text-5xl font-bold my-6 tracking-widest text-center text-black">
          イタダキロード
        </h1>
        <IconRow direction="right" />
      </div>

      {/* 検索UI */}
      <div className="w-full max-w-md flex flex-col gap-4 mt-8 md:mt-12">
        <input
          type="text"
          placeholder="場所を入力"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base md:text-lg"
        />

        <button
          onClick={handleSearch}
          className="w-full bg-gray-900 text-white py-3 md:py-4 rounded-lg text-base md:text-lg"
        >
          検索
        </button>
      </div>

    </main>
  );
}