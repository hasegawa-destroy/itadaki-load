'use client'

import * as Dialog from '@radix-ui/react-dialog'

type Props = {
    open: boolean
    onOpenChange: (open: boolean) => void
    resutaurantName: string
    priceLevel: number | undefined
    openNow: boolean | undefined
}

export const RestaurantDetailDialog = ({
    open,
    onOpenChange,
    resutaurantName,
    priceLevel,
    openNow,

}: Props) => {
    const openNowText =
        openNow === true
            ? "営業中"
            : openNow === false
                ? "営業時間外"
                : "不明";

    const priceStars = (priceLevel?: number) => {
        if (priceLevel == null) return "不明";
        return "★".repeat(priceLevel) + "☆".repeat(4 - priceLevel);
    };

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay
                    className="fixed inset-0 bg-overlay"
                />
                <Dialog.Content
                    className="fixed top-1/2 left-1/2 w-[90vw] max-w-md p-6 bg-surface rounded-lg shadow-lg -translate-x-1/2 -translate-y-1/2"
                >
                    <Dialog.Title className="text-xl font-bold mb-2">{"店名: " + resutaurantName}</Dialog.Title>
                    <Dialog.Description className="mb-4">{"開店: " + openNowText}</Dialog.Description>
                    <Dialog.Description className="mb-4">{"料金レベル: " + priceStars(priceLevel)}</Dialog.Description>

                    <Dialog.Close
                        className="px-4 py-2 bg-accent text-on-accent rounded"
                    >
                        閉じる
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}