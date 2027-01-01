import { IconBowlChopsticks } from "@tabler/icons-react";

export default function Loading() {
    return (
        <div className="h-full flex flex-col gap-3 items-center justify-center">
            <IconBowlChopsticks aria-hidden size={48} stroke={1.25} className="text-accent" />
            <p>お店を探しています…</p>
        </div>
    );
}
