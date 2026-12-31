import type { Restaurant } from "./SwipeClient";

/**
 * true: APIを呼び出さず、このファイルのダミーデータを使用する
 * false: APIを呼び出す
 */
export const USE_DAMMY_DATA: boolean = true;

/** 写真の代わりに表示する、単色背景+文字の画像を生成する */
const dammyPhoto = (label: string, color: string) =>
    `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="${color}"/><text x="200" y="200" fill="#ffffff" font-size="48" font-family="sans-serif" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`
    )}`;

export const dammyRestaurants: Restaurant[] = [
    {
        place_id: "dammy-1",
        name: "らーめん いただき亭",
        photoUrl: dammyPhoto("ラーメン", "#c2410c"),
        price_level: 1,
        open_now: true,
    },
    {
        place_id: "dammy-2",
        name: "鮨 ロード",
        photoUrl: dammyPhoto("寿司", "#0f766e"),
        price_level: 4,
        open_now: false,
    },
    {
        place_id: "dammy-3",
        name: "炭火焼肉 まんぷく",
        photoUrl: dammyPhoto("焼肉", "#991b1b"),
        price_level: 3,
        open_now: true,
    },
    {
        place_id: "dammy-4",
        name: "カフェ ひだまり",
        photoUrl: dammyPhoto("カフェ", "#92400e"),
        price_level: 2,
        open_now: true,
    },
    {
        // 営業状況が不明な場合の表示確認用
        place_id: "dammy-5",
        name: "トラットリア ソーレ",
        photoUrl: dammyPhoto("イタリアン", "#15803d"),
        price_level: 3,
        open_now: undefined,
    },
    {
        // 写真がない場合・店名が長い場合の表示確認用
        place_id: "dammy-6",
        name: "スパイスカレーと季節の野菜料理の店 イタダキキッチン 駅前本店",
        photoUrl: undefined,
        price_level: 2,
        open_now: false,
    },
];
