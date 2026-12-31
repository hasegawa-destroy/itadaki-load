import type { Restaurant } from "./SwipeClient";

/**
 * true: APIを呼び出さず、このファイルのダミーデータを使用する
 * false: APIを呼び出す
 */
export const USE_DAMMY_DATA: boolean = true;

/** 写真の代わりに表示する、単色背景+文字の画像を生成する(サイズ省略時は横長の4:3) */
const dammyPhoto = (label: string, color: string, width = 400, height = 300) =>
    `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="${width}" height="${height}" fill="${color}"/><text x="${width / 2}" y="${height / 2}" fill="#ffffff" font-size="48" font-family="sans-serif" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`
    )}`;

export const dammyRestaurants: Restaurant[] = [
    {
        place_id: "dammy-1",
        name: "らーめん いただき亭",
        photoUrls: [
            dammyPhoto("ラーメン", "#c2410c"),
            dammyPhoto("餃子", "#a16207", 400, 400),
            dammyPhoto("チャーハン", "#b45309", 400, 533),
            dammyPhoto("店内", "#44403c"),
        ],
        price_level: 1,
        open_now: true,
    },
    {
        place_id: "dammy-2",
        name: "鮨 ロード",
        photoUrls: [
            dammyPhoto("寿司", "#0f766e"),
            dammyPhoto("刺身", "#be123c", 400, 225),
            dammyPhoto("カウンター", "#44403c", 400, 600),
        ],
        price_level: 4,
        open_now: false,
    },
    {
        place_id: "dammy-3",
        name: "炭火焼肉 まんぷく",
        photoUrls: [
            dammyPhoto("焼肉", "#991b1b"),
            dammyPhoto("カルビ", "#9f1239", 400, 400),
            dammyPhoto("冷麺", "#0369a1"),
            dammyPhoto("店内", "#44403c"),
            dammyPhoto("外観", "#334155", 400, 711),
        ],
        price_level: 3,
        open_now: true,
    },
    {
        place_id: "dammy-4",
        name: "カフェ ひだまり",
        photoUrls: [
            dammyPhoto("カフェ", "#92400e"),
            dammyPhoto("ケーキ", "#be185d"),
        ],
        price_level: 2,
        open_now: true,
    },
    {
        // 営業状況が不明な場合・写真が1枚だけの場合の表示確認用
        place_id: "dammy-5",
        name: "トラットリア ソーレ",
        photoUrls: [dammyPhoto("イタリアン", "#15803d")],
        price_level: 3,
        open_now: undefined,
    },
    {
        // 写真がない場合・店名が長い場合の表示確認用
        place_id: "dammy-6",
        name: "スパイスカレーと季節の野菜料理の店 イタダキキッチン 駅前本店",
        photoUrls: [],
        price_level: 2,
        open_now: false,
    },
];
