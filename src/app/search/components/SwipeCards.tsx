"use client";

import { useRef, useState } from "react";
import type { Restaurant } from "../types";
import { RestaurantDetailDialog } from "./RestaurantDetailDialog";

// 横スワイプと判定する移動量
const SWIPE_START_PX = 10;
// 次の店へ進む移動量
const SWIPE_COMMIT_PX = 100;
// 素早くはじいた場合に、次の店へ進む移動量
const FLICK_MIN_PX = 40;
// 素早くはじいたと判定する速さ(px/ms)
const FLICK_MIN_SPEED = 0.25;
// カードが画面外へ出る時間
const EXIT_MS = 200;

type Props = {
    restaurant: Restaurant;
    isTop: boolean;
    onSwipe: () => void;
};

export default function SwipeCard({ restaurant, isTop, onSwipe }: Props) {
    const { name, photoUrls = [] } = restaurant;
    const [photoIndex, setPhotoIndex] = useState(0);
    const [offsetX, setOffsetX] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const start = useRef<{ x: number; y: number; time: number } | null>(null);
    const isExiting = useRef(false);

    const handlePointerDown = (e: React.PointerEvent) => {
        if (!e.isPrimary || e.button !== 0 || isExiting.current) return;
        start.current = { x: e.clientX, y: e.clientY, time: e.timeStamp };
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!start.current || !e.isPrimary) return;
        const dx = e.clientX - start.current.x;
        const dy = e.clientY - start.current.y;

        if (!isDragging) {
            const isVertical = Math.abs(dy) > SWIPE_START_PX && Math.abs(dy) > Math.abs(dx);
            if (e.buttons === 0 || isVertical) {
                start.current = null;
                return;
            }
            if (Math.abs(dx) < SWIPE_START_PX) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            setIsDragging(true);
        }
        setOffsetX(dx);
    };

    const handlePointerUp = (e: React.PointerEvent) => {
        if (!start.current || !e.isPrimary) return;
        const dx = e.clientX - start.current.x;
        const speed = Math.abs(dx) / Math.max(e.timeStamp - start.current.time, 1);
        start.current = null;
        if (!isDragging) return;
        setIsDragging(false);

        const isFlick = Math.abs(dx) > FLICK_MIN_PX && speed > FLICK_MIN_SPEED;
        if (Math.abs(dx) < SWIPE_COMMIT_PX && !isFlick) {
            setOffsetX(0);
            return;
        }
        isExiting.current = true;
        setOffsetX(Math.sign(dx) * window.innerWidth * 1.2);
        setTimeout(onSwipe, EXIT_MS);
    };

    // 縦スクロールなど、ブラウザに操作が引き継がれた場合
    const handlePointerCancel = () => {
        start.current = null;
        if (isExiting.current) return;
        setIsDragging(false);
        setOffsetX(0);
    };

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const { scrollTop, clientHeight } = e.currentTarget;
        setPhotoIndex(Math.round(scrollTop / clientHeight));
    };

    return (
        <>
            <div
                inert={!isTop}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                style={{
                    transform: `translateX(${offsetX}px) rotate(${offsetX * 0.03}deg)`,
                    transition: isDragging ? "none" : `transform ${EXIT_MS}ms ease-out`,
                }}
                className="absolute inset-2 md:inset-auto md:w-full md:max-w-sm md:h-[90dvh] md:max-h-[760px] bg-surface rounded-2xl shadow-xl overflow-hidden select-none touch-pan-y"
            >
                {/* 写真(縦スクロール) */}
                {photoUrls.length > 0 ? (
                    <div
                        role="region"
                        aria-label={`${name}の写真`}
                        tabIndex={0}
                        onScroll={handleScroll}
                        className="h-full overflow-y-auto overscroll-contain touch-pan-y snap-y snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                        {/* 写真は同じ高さに揃える */}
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

                {/* 店名・詳細ボタン */}
                <div className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-20 bg-linear-to-t from-scrim from-60% to-transparent pointer-events-none">
                    <h2 className="text-xl md:text-2xl font-bold text-on-photo">
                        {name}
                    </h2>
                    <button
                        onClick={() => setIsDetailOpen(true)}
                        className="mt-3 w-full py-3 bg-accent text-on-accent rounded-lg pointer-events-auto"
                    >
                        詳細を見る
                    </button>
                </div>
            </div>

            {/* 詳細ダイアログ */}
            <RestaurantDetailDialog
                open={isDetailOpen}
                onOpenChange={setIsDetailOpen}
                resutaurantName={name}
                priceLevel={restaurant.price_level}
                openNow={restaurant.open_now}
            />
        </>
    );
}
