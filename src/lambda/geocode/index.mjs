// 場所名から緯度・経度を取得する

const response = (statusCode, body) => ({
    statusCode,
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
});

export const handler = async (event) => {
    const location = event.queryStringParameters?.location?.trim();
    if (!location || location.length > 200) {
        return response(400, { message: "場所を正しく指定してください" });
    }

    const params = new URLSearchParams({
        address: location,
        language: "ja",
        region: "jp",
        key: process.env.GOOGLE_API_KEY,
    });

    try {
        const res = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?${params}`, {
            signal: AbortSignal.timeout(5000),
        });
        const data = await res.json();

        if (data.status === "ZERO_RESULTS") {
            return response(404, { message: "場所が見つかりません" });
        }
        if (data.status !== "OK") {
            throw new Error(`${data.status}: ${data.error_message ?? ""}`);
        }

        const { lat, lng } = data.results[0].geometry.location;
        return response(200, { lat, lng });
    } catch (err) {
        console.error("Geocoding APIエラー:", err.message);
        return response(502, { message: "場所の検索に失敗しました" });
    }
};
