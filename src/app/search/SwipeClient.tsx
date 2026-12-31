"use client";

import { useState, useEffect } from "react";
import SwipeCard from "@/app/search/components/SwipeCards";
import { USE_DAMMY_DATA, dammyRestaurants } from "./dammyData";
import type { Restaurant } from "./types";
import Loading from "./components/Loading";

export default function SwipeClient({
    lat,
    lng,
}: {
    lat?: string;
    lng?: string;
}) {
    const [restaurants, setRestaurants] = useState<Restaurant[]>(
        USE_DAMMY_DATA ? dammyRestaurants : []
    );
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (USE_DAMMY_DATA) return;

        console.log("lat:", lat, "lng:", lng);
        if (!lat || !lng) return;

        const fetchRestaurants = async () => {
            try {
                console.log("店取得API呼び出し");

                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/places?lat=${lat}&lng=${lng}`
                );

                const raw = await res.json();
                const data = raw?.body ? JSON.parse(raw.body) : raw;

                const formatted = data.map((r: any) => ({
                    place_id: r.place_id,
                    name: r.name,
                    photoUrls: r.photos?.map(
                        (photo: { photo_reference: string }) =>
                            `${process.env.NEXT_PUBLIC_API_BASE_URL}/photo?ref=${photo.photo_reference}`
                    ),
                    rating: r.rating,
                    price_level: r.price_level,
                    open_now: r.opening_hours?.open_now ?? null,
                }));

                setRestaurants(formatted);
                setIndex(0);
            } catch (err) {
                console.error("飲食店情報取得エラー: " + err);
            }
        };

        fetchRestaurants();
    }, [lat, lng]);

    if (!restaurants.length) return <Loading />;
    if (index >= restaurants.length) {
        return (
            <div className="h-dvh flex items-center justify-center px-6">
                <div className="panel w-full max-w-sm p-6 text-center">
                    <p className="font-bold">すべてのお店を表示しました</p>
                    <button onClick={() => setIndex(0)} className="btn btn-main mt-5 w-full">
                        もう一度見る
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-center items-center h-dvh relative overflow-hidden">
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
        </div >
    );
}
