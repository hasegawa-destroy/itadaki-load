"use client";

import { Suspense } from "react";
import SwipeClient from "./SwipeClient";
import Loading from "./components/Loading";
import { useSearchParams } from "next/navigation";

function Content() {
    // クエリパラメータから緯度経度を取得
    const searchParams = useSearchParams();
    const lat = searchParams.get("lat") ?? undefined;
    const lng = searchParams.get("lng") ?? undefined;

    return <SwipeClient lat={lat} lng={lng} />;
}

export default function Page() {
    return (
        <Suspense fallback={<Loading />}>
            <Content />
        </Suspense>
    );
}