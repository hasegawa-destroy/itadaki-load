"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import SwipeCard from "@/app/search/components/SwipeCards";
import { USE_DAMMY_DATA, dammyRestaurants } from "./dammyData";
import type { Restaurant } from "./types";
import Loading from "./components/Loading";

function Message({ text, children }: { text: string; children: React.ReactNode }) {
    return (
        <div className="h-full flex items-center justify-center px-6">
            <div className="panel w-full max-w-sm p-6 text-center">
                <p className="font-bold mb-5">{text}</p>
                {children}
            </div>
        </div>
    );
}

export default function SwipeClient({
    lat,
    lng,
}: {
    lat?: string;
    lng?: string;
}) {
    const [restaurants, setRestaurants] = useState<Restaurant[] | null>(
        USE_DAMMY_DATA ? dammyRestaurants : null
    );
    const [hasError, setHasError] = useState(!USE_DAMMY_DATA && (!lat || !lng));
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (USE_DAMMY_DATA || !lat || !lng) return;

        const fetchRestaurants = async () => {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/places?lat=${lat}&lng=${lng}`
                );
                if (!res.ok) throw new Error(`status: ${res.status}`);

                setRestaurants(await res.json());
                setIndex(0);
            } catch (err) {
                console.error("飲食店情報取得エラー: " + err);
                setHasError(true);
            }
        };

        fetchRestaurants();
    }, [lat, lng]);

    const backLink = <Link href="/" className="btn btn-main w-full">トップへ戻る</Link>;

    if (hasError) return <Message text="お店の情報を取得できませんでした">{backLink}</Message>;
    if (!restaurants) return <Loading />;
    if (!restaurants.length) return <Message text="近くにお店が見つかりませんでした">{backLink}</Message>;
    if (index >= restaurants.length) {
        return (
            <Message text="すべてのお店を表示しました">
                <button onClick={() => setIndex(0)} className="btn btn-main w-full">
                    もう一度見る
                </button>
            </Message>
        );
    }

    return (
        <div className="flex justify-center items-center h-full relative overflow-hidden">
            {restaurants
                .slice(index, index + 3)
                .reverse()
                .map((restaurant) => (
                    <SwipeCard
                        key={restaurant.place_id}
                        restaurant={restaurant}
                        isTop={restaurant === restaurants[index]}
                        onSwipe={() => setIndex((prev) => prev + 1)}
                    />
                ))}
        </div>
    );
}
