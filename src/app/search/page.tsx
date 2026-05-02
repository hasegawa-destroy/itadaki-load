"use client";

import { Suspense } from "react";
import SwipeClient from "./SwipeClient";
import { useSearchParams } from "next/navigation";

function Content() {
    const searchParams = useSearchParams();

    const lat = searchParams.get("lat") ?? undefined;
    const lng = searchParams.get("lng") ?? undefined;

    return <SwipeClient lat={lat} lng={lng} />;
}

export default function Page() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Content />
        </Suspense>
    );
}