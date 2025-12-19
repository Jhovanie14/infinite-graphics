import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useMemo, useRef, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Customize', href: '/customize' },
];

function formatCurrency(n: number) {
    return `$${n.toFixed(2)}`;
}

export default function Customize() {
    const [width, setWidth] = useState<number>(0); // inches
    const [height, setHeight] = useState<number>(0); // inches
    const [images, setImages] = useState<string[]>([]); // data URLs
    const fileRef = useRef<HTMLInputElement | null>(null);

    const sqft = useMemo(() => (width * height) / 144, [width, height]);
    const rate = 1.5; // $1.50 per sqft (demo)
    const price = useMemo(() => sqft * rate, [sqft]);
    const [quantity, setQuantity] = useState<number>(1);

    function onFiles(files: FileList | null) {
        if (!files || files.length === 0) return;
        const readers: Promise<string>[] = [];
        for (const file of Array.from(files)) {
            readers.push(
                new Promise((resolve) => {
                    const fr = new FileReader();
                    fr.onload = () => resolve(String(fr.result ?? ''));
                    fr.readAsDataURL(file);
                }),
            );
        }
        Promise.all(readers).then((urls) =>
            setImages((prev) => [...prev, ...urls]),
        );
    }

    function openFileDialog() {
        fileRef.current?.click();
    }

    function clearImages() {
        setImages([]);
    }

    function addToCart() {
        const qty = Math.max(1, quantity);
        // Demo action — replace with real cart integration later
        alert(`Added ${qty} item(s) — ${sqft.toFixed(2)} sqft each — ${formatCurrency(price * qty)}`);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Customize" />

            <div className="p-6">
                <div className="flex items-start justify-between text-sm text-gray-500">
                    <div>
                        <div className="text-lg font-bold text-gray-800">
                            HDP
                        </div>
                        <div className="text-xs text-gray-400">
                            HDP Banner, 0" x 0"
                        </div>
                    </div>

                    <div className="text-center">
                        <div className="text-xs text-gray-400 uppercase">
                            Pricing and shipping
                        </div>
                        <div className="mt-1 text-xs text-gray-600">
                            Single-Sided
                        </div>
                        <div className="text-xs text-gray-400">
                            $1.50 per sqft
                        </div>
                    </div>

                    <div className="text-right">
                        <div className="text-xl font-bold text-green-600">
                            {formatCurrency(price)}
                        </div>
                        <div className="text-xs text-gray-400">
                            {sqft.toFixed(2)} sqft / 24 Hours Production
                        </div>

                        <div className="mt-3 flex items-center justify-end gap-3">
                            <div className="flex items-center rounded border px-2 py-1">
                                <label className="sr-only">Quantity</label>
                                <input
                                    aria-label="quantity"
                                    type="number"
                                    min={1}
                                    className="w-16 border-none p-0 text-right text-sm outline-none"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                                />
                            </div>
                            <button
                                onClick={addToCart}
                                className="rounded bg-amber-500 px-3 py-1 text-sm font-semibold text-white hover:bg-amber-600"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    {/* Grid background */}
                    <div
                        className="relative mx-auto w-full max-w-5xl overflow-hidden rounded bg-white"
                        style={{ height: 560 }}
                    >
                        <div
                            className="absolute inset-0"
                            style={{
                                backgroundImage:
                                    'repeating-linear-gradient(0deg,#e6e6e6 0 1px,transparent 1px 24px), repeating-linear-gradient(90deg,#e6e6e6 0 1px,transparent 1px 24px)',
                                backgroundSize: '24px 24px, 24px 24px',
                            }}
                        />

                        {/* Central canvas area */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-2/5">
                                <div
                                    className="relative mx-auto flex h-64 items-center justify-center rounded border-2 border-dashed border-gray-300 bg-white/80"
                                    role="button"
                                    onClick={openFileDialog}
                                    onKeyDown={() => {}}
                                    tabIndex={0}
                                >
                                    {images.length === 0 ? (
                                        <div className="text-center text-gray-400">
                                            <div className="mb-4 text-lg font-semibold uppercase">
                                                Please specify dimensions or
                                            </div>
                                            <div className="mb-6 text-sm">
                                                Click to select an image
                                            </div>
                                            <svg
                                                className="mx-auto h-10 w-10 opacity-80"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={1.5}
                                                    d="M3 10l4.5 6L10 13l4 5 4-6 4 4"
                                                />
                                            </svg>
                                        </div>
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center gap-2 overflow-hidden">
                                            {images
                                                .slice(0, 4)
                                                .map((src, i) => (
                                                    <img
                                                        key={i}
                                                        src={src}
                                                        alt={`upload-${i}`}
                                                        className="h-full w-auto object-contain"
                                                    />
                                                ))}
                                        </div>
                                    )}

                                    <input
                                        ref={fileRef}
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        className="hidden"
                                        onChange={(e) =>
                                            onFiles(e.target.files)
                                        }
                                    />
                                </div>


                            </div> 
                        </div>
                    </div>

                    {/* Controls below canvas */}
                    <div className="mt-6 max-w-5xl mx-auto flex items-center justify-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="text-xs font-semibold text-gray-400 uppercase">Images</div>
                            <div className="rounded border px-3 py-1 text-sm">{images.length}</div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="text-xs font-semibold text-gray-400 uppercase">Size</div>
                            <div className="flex items-center gap-2 rounded border px-3 py-1 text-sm">
                                <input aria-label="width" className="w-16 border-none p-0 text-right text-sm outline-none" type="number" min={0} value={width} onChange={(e) => setWidth(Number(e.target.value))} />
                                <div className="text-xs text-gray-500">x</div>
                                <input aria-label="height" className="w-16 border-none p-0 text-right text-sm outline-none" type="number" min={0} value={height} onChange={(e) => setHeight(Number(e.target.value))} />
                                <div className="ml-2 text-xs text-gray-500">in</div>
                            </div>
                        </div>

                        <button onClick={clearImages} className="rounded border px-3 py-1 text-sm">Clear</button>
                    </div>

                    {/* Action row below canvas */}
                    <div className="mt-4 max-w-5xl mx-auto flex items-center justify-between">
                        <div className="text-xs text-gray-500">
                            {formatCurrency(price)} — {sqft.toFixed(2)} sqft
                        </div>
                        <div className="text-xs text-gray-500">Production: 24 Hours</div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
