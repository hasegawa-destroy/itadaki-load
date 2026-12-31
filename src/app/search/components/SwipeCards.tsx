"use client";

import { useEffect, useRef, useState } from "react";

type Restaurant = {
    place_id: string;
    name: string;
    photoUrl?: string;
};

type Props = {
    restaurant: Restaurant;
    onSwipe: (direction: "left" | "right") => void;
    onOpen: () => void;
};

export default function SwipeCard({ restaurant, onSwipe, onOpen }: Props) {
    const [imageUrl, setImageUrl] = useState<string>();
    const [isSwiping, setIsSwiping] = useState(false);

    useEffect(() => {
        if (!restaurant.photoUrl) return;


        let objectUrl: string;

        const fetchImage = async () => {
            if (!restaurant.photoUrl) return;

            console.log("photoUrl:", restaurant.photoUrl);

            const res = await fetch(restaurant.photoUrl);
            console.log("status:", res.status);

            const blob = await res.blob();
            objectUrl = URL.createObjectURL(blob);
            setImageUrl(objectUrl);
        };

        fetchImage();

        return () => {
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [restaurant.photoUrl]);

    const cardRef = useRef<HTMLDivElement>(null);
    const [dragX, setDragX] = useState(0);
    const startX = useRef(0);

    const handlePointerDown = (e: React.PointerEvent) => {
        if ((e.target as HTMLElement).tagName === "BUTTON") return;

        startX.current = e.clientX;
        cardRef.current?.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent) => {
        if (!cardRef.current?.hasPointerCapture(e.pointerId)) return;

        setIsSwiping(true);
        const delta = e.clientX - startX.current;
        setDragX(delta);
    };

    const handlePointerUp = () => {
        if (Math.abs(dragX) > 120) {
            const dir = dragX > 0 ? "right" : "left";
            onSwipe(dir);
        }
        setDragX(0);
        setIsSwiping(false);
    };

    return (
        <div
            ref={cardRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            style={{
                transform: `translateX(${dragX}px) rotate(${dragX * 0.05}deg)`,
                transition: dragX === 0 ? "transform 0.2s ease" : "none",
            }}
            className="w-[40vw] md:w-[90vw] max-w-sm h-[30vh] md:h-[500px] bg-surface rounded-xl md:rounded-2xl shadow-xl absolute cursor-grab active:cursor-grabbing select-none"
        >
            {imageUrl && (
                <img
                    src={imageUrl}
                    alt={restaurant.name}
                    className="w-full h-3/4 object-cover rounded-t-2xl"
                />
            )}
            <div className="p-4">
                <h2 className="text-xs md:text-xl font-bold text-content">
                    {restaurant.name}
                </h2>
            </div>

            {/* 詳細表示ボタン */}
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    if (!isSwiping) onOpen();
                }}
                className="mt-2 px-3 py-1 bg-accent text-on-accent rounded"
            >
                詳細を見る
            </button>
        </div>
    );
}