"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { USE_DAMMY_DATA } from "./search/dammyData";

export default function Home() {
  const [location, setLocation] = useState("");
  const router = useRouter();

  const handleSearch = async () => {
    if (USE_DAMMY_DATA) {
      router.push("/search");
      return;
    }

    if (!location) {
      alert("場所を入力してください");
      return;
    }

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/geocode?location=${encodeURIComponent(location)}`);
    const data = await res.json();

    if (!res.ok) {
      alert("場所が見つかりません");
      return;
    }

    router.push(`/search?lat=${data.lat}&lng=${data.lng}`);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-content px-4">

      {/* タイトル */}
      <div className="flex flex-col items-center my-6">
        <h1 className="text-4xl font-bold tracking-widest text-center text-content">
          イタダキロード
        </h1>
        <p className="">
          食べたいご飯とマッチング
        </p>
      </div>

      {/* 検索UI */}
      <div className="flex flex-col items-center w-full">
        {/* 現在地から検索 */}
        <button
          onClick={handleSearch}
          className="w-full bg-primary text-on-primary py-3 md:py-4 rounded-lg text-base md:text-lg"
        >
          現在地から検索
        </button>

        <div className="w-full flex flex-col items-center my-4">
          <hr className="w-full" />
          <p className="mt-2">もしくは</p>
        </div>

        {/* 場所を入力して検索 */}
        <div className="flex w-full">
          <input
            type="text"
            placeholder="場所を入力"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full flex-1 border border-line rounded-lg px-4 py-3"
          />
          <button
            onClick={handleSearch}
            className="bg-primary text-on-primary ml-2 px-6 py-3 md:py-4 rounded-lg"
          >
            検索
          </button>
        </div>
      </div>

    </main>
  );
}