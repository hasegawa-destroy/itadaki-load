export type Restaurant = {
    place_id: string;
    name: string;
    photoUrls?: string[];
    price_level: number;
    open_now: boolean | undefined;
};
