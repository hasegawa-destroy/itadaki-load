// 緯度・経度から近くの飲食店を近い順に取得する(ホットペッパー グルメサーチAPI)

// 検索範囲(1: 300m, 2: 500m, 3: 1000m, 4: 2000m, 5: 3000m)
const RANGE = "3"; 
// 取得件数(最大100)
const COUNT = "30";

const response = (statusCode, body) => ({
    statusCode,
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
});

const searchShops = async (lat, lng, options = {}) => {
    const params = new URLSearchParams({
        key: process.env.HOTPEPPER_API_KEY,
        lat,
        lng,
        range: RANGE,
        count: COUNT,
        format: "json",
        ...options,
    });
    const res = await fetch(`https://webservice.recruit.co.jp/hotpepper/gourmet/v1/?${params}`, {
        signal: AbortSignal.timeout(5000),
    });
    const { results } = await res.json();

    if (results.error) {
        throw new Error(results.error.map((e) => `${e.code}: ${e.message}`).join(", "));
    }
    return results.shop ?? [];
};

// 予算を4段階に変換する
const toPriceLevel = (budgetName) => {
    const yen = Number(budgetName?.normalize("NFKC").match(/\d+/)?.[0]);
    if (!yen) return undefined;
    if (yen <= 2000) return 1;
    if (yen <= 4000) return 2;
    if (yen <= 7000) return 3;
    return 4;
};

const isInRange = (value, max) => value?.trim() && Math.abs(Number(value)) <= max;

export const handler = async (event) => {
    const { lat, lng } = event.queryStringParameters ?? {};
    if (!isInRange(lat, 90) || !isInRange(lng, 180)) {
        return response(400, { message: "緯度・経度を正しく指定してください" });
    }

    try {
        // 営業中かどうかは返ってこないため、営業中の店だけの検索結果と照らし合わせる
        const [shops, openShops] = await Promise.all([
            searchShops(lat, lng),
            searchShops(lat, lng, { is_open_time: "now" }).catch((err) => {
                console.error("営業状況の取得エラー:", err.message);
                return null;
            }),
        ]);
        const openIds = openShops && new Set(openShops.map((shop) => shop.id));

        return response(200, shops.map((shop) => ({
            place_id: shop.id,
            name: shop.name,
            photoUrls: shop.photo?.pc?.l ? [shop.photo.pc.l] : [],
            price_level: toPriceLevel(shop.budget?.name),
            open_now: openIds?.has(shop.id),
        })));
    } catch (err) {
        console.error("ホットペッパーAPIエラー:", err.message);
        return response(502, { message: "飲食店の検索に失敗しました" });
    }
};
