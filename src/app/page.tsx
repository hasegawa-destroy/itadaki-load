"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IconBowlChopsticks, IconCurrentLocation } from "@tabler/icons-react";
import { USE_DAMMY_DATA } from "./search/dammyData";

export default function Home() {
  const [location, setLocation] = useState("");
  const router = useRouter();

  const handleCurrentLocation = () => {
    if (USE_DAMMY_DATA) {
      router.push("/search");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => router.push(`/search?lat=${coords.latitude}&lng=${coords.longitude}`),
      () => alert("現在地を取得できませんでした。位置情報の利用を許可するか、場所を入力してください"),
      { timeout: 10000 }
    );
  };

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
    <main className="h-full overflow-y-auto flex px-6 py-8">
      <div className="m-auto w-full max-w-sm">

        {/* タイトル */}
        <div className="text-center">
          <IconBowlChopsticks aria-hidden size={64} stroke={1.25} className="mx-auto text-accent" />
          <h1 className="mt-4 text-[clamp(1.25rem,6.5vw,1.75rem)] leading-tight font-bold">
            食べたいご飯とマッチング
          </h1>
        </div>

        {/* 検索UI */}
        <div className="panel mt-10 p-5">
          {/* 現在地から検索 */}
          <button
            onClick={handleCurrentLocation}
            className="btn btn-main w-full"
          >
            <IconCurrentLocation aria-hidden size={20} />
            現在地から検索
          </button>

          <div className="my-4 flex items-center gap-3 text-sm text-muted">
            <hr className="flex-1 border-line" />
            もしくは
            <hr className="flex-1 border-line" />
          </div>

          {/* 場所を入力して検索 */}
          <div className="flex gap-2">
            <input
              type="text"
              aria-label="場所"
              placeholder="場所を入力"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="min-w-0 flex-1 border border-line placeholder:text-muted rounded-xl px-4 py-3"
            />
            <button onClick={handleSearch} className="btn btn-sub shrink-0">
              検索
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}