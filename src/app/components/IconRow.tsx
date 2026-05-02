"use client";

import {
    IconPizza,
    IconBurger,
    IconIceCream,
    IconSoup,
    IconCoffee,
    IconFish,
} from "@tabler/icons-react";

const icons = [
    IconPizza,
    IconBurger,
    IconIceCream,
    IconSoup,
    IconCoffee,
    IconFish,
];

export default function IconRow({
    direction,
}: {
    direction: "left" | "right";
}) {
    const animation =
        direction === "left"
            ? "animate-scroll-left"
            : "animate-scroll-right";

    return (
        <div className="w-full max-w-2xl mx-auto overflow-hidden fade-mask py-4 relative">
            <div className={`flex whitespace-nowrap ${animation} w-max`}>

                {[0, 1].map((dup) => (
                    <div key={dup} className="flex gap-8 md:gap-16 pr-16">
                        {icons.map((Icon, i) => (
                            <Icon
                                key={`${dup}-${i}`}
                                size={36}
                                stroke={1.5}
                                className="text-gray-300"
                            />
                        ))}
                    </div>
                ))}

            </div>
        </div>
    );
}