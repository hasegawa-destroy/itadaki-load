"use client";

import { useState } from "react";

type Restaurant = {
    place_id: string;
    name: string;
    photoUrls?: string[];
};

type Props = {
    restaurant: Restaurant;
    onOpen: () => void;
};

export default function SwipeCard({ restaurant, onOpen }: Props) {
    const { name, photoUrls = [] } = restaurant;
    const [photoIndex, setPhotoIndex] = useState(0);

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const { scrollTop, clientHeight } = e.currentTarget;
        setPhotoIndex(Math.round(scrollTop / clientHeight));
    };

    return (
        // スマホではほぼ全画面、PCでは中央に縦長のカードで表示する
        <div className="absolute inset-2 md:inset-auto md:w-full md:max-w-sm md:h-[90dvh] md:max-h-[760px] bg-surface rounded-2xl shadow-xl overflow-hidden">
            {/* 写真(縦スクロール)。横方向の操作は店舗の切り替え用に空けておく */}
            {photoUrls.length > 0 ? (
                <div
                    role="region"
                    aria-label={`${name}の写真`}
                    tabIndex={0}
                    onScroll={handleScroll}
                    className="h-full overflow-y-auto overscroll-contain snap-y snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {/* 写真はすべてカードと同じ高さに揃える */}
                    {photoUrls.map((photoUrl, i) => (
                        <img
                            key={photoUrl}
                            src={photoUrl}
                            alt={`${name}の写真 ${i + 1}/${photoUrls.length}`}
                            loading="lazy"
                            draggable={false}
                            className="block w-full h-full object-cover snap-start snap-always"
                        />
                    ))}
                </div>
            ) : (
                <div className="h-full flex items-center justify-center bg-surface-muted">
                    写真がありません
                </div>
            )}

            {/* 写真の枚数と現在位置 */}
            {photoUrls.length > 1 && (
                <div
                    aria-hidden
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-2 p-1.5 rounded-full bg-scrim pointer-events-none"
                >
                    {photoUrls.map((photoUrl, i) => (
                        <span
                            key={photoUrl}
                            className={`w-2 h-2 rounded-full bg-on-photo transition-opacity ${i === photoIndex ? "opacity-100" : "opacity-40"}`}
                        />
                    ))}
                </div>
            )}

            {/* 店名・詳細ボタン。ボタン以外の部分では、下にある写真を操作できるようにする */}
            <div className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-20 bg-linear-to-t from-scrim from-60% to-transparent pointer-events-none">
                <h2 className="text-xl md:text-2xl font-bold text-on-photo">
                    {name}
                </h2>
                <button
                    onClick={onOpen}
                    className="mt-3 w-full py-3 bg-accent text-on-accent rounded-lg pointer-events-auto"
                >
                    詳細を見る
                </button>
            </div>
        </div>
    );
}
