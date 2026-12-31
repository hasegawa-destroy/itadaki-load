'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { IconClock, IconCurrencyYen } from '@tabler/icons-react'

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

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay
                    className="fixed inset-0 bg-overlay"
                />
                <Dialog.Content
                    className="panel fixed top-1/2 left-1/2 w-[calc(100%-3rem)] max-w-sm max-h-[90dvh] overflow-y-auto -translate-x-1/2 -translate-y-1/2"
                >
                    <Dialog.Title className="bg-primary text-on-primary px-6 py-5 text-xl font-bold leading-snug">{resutaurantName}</Dialog.Title>
                    <Dialog.Description asChild>
                        <dl className="px-6 py-2 divide-y divide-line [&>div]:flex [&>div]:items-center [&>div]:justify-between [&>div]:py-4">
                            <div>
                                <dt className="flex items-center gap-2 text-muted">
                                    <IconClock aria-hidden size={20} />
                                    営業状況
                                </dt>
                                <dd className="font-bold">{openNowText}</dd>
                            </div>
                            <div>
                                <dt className="flex items-center gap-2 text-muted">
                                    <IconCurrencyYen aria-hidden size={20} />
                                    料金レベル
                                </dt>
                                <dd className="font-bold">
                                    {priceLevel == null ? "不明" : (
                                        <>
                                            <span className="sr-only">{`4段階中${priceLevel}`}</span>
                                            <span aria-hidden className="text-lg tracking-wider">
                                                {"¥".repeat(priceLevel)}
                                                <span className="opacity-25">{"¥".repeat(4 - priceLevel)}</span>
                                            </span>
                                        </>
                                    )}
                                </dd>
                            </div>
                        </dl>
                    </Dialog.Description>

                    <div className="px-6 pb-6">
                        <Dialog.Close className="btn btn-sub w-full">
                            閉じる
                        </Dialog.Close>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}