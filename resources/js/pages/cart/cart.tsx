import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useMemo, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Magnet',
        href: '/magnet',
    },
];

type CartItem = {
    id: string;
    name: string;
    price: number; // cents
    qty: number;
    description?: string;
};

const sampleItems: CartItem[] = [
    { id: 'sku_1', name: 'Aluminum Business Card — Matte', price: 1299, qty: 1, description: 'Premium rigid aluminum card' },
    { id: 'sku_2', name: 'Sticker Pack', price: 599, qty: 2, description: 'Set of 10 weatherproof stickers' },
];

function centsToDisplay(cents: number) {
    return `$${(cents / 100).toFixed(2)}`;
}

export default function Cart() {
    const [items, setItems] = useState<CartItem[]>([]);

    const subtotal = useMemo(() => items.reduce((s, it) => s + it.price * it.qty, 0), [items]);
    const shipping = subtotal > 0 ? 500 : 0;
    const total = subtotal + shipping;

    function populateDemo() {
        setItems(sampleItems);
    }

    function updateQty(id: string, qty: number) {
        setItems(prev => prev.map(it => it.id === id ? { ...it, qty: Math.max(1, qty) } : it));
    }

    function removeItem(id: string) {
        setItems(prev => prev.filter(it => it.id !== id));
    }

    function clearCart() {
        setItems([]);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Cart" />

            <div className="p-6">
                <h1 className="mb-6 text-3xl font-bold">Shopping Cart</h1>

                {items.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center">
                        <h2 className="mb-2 text-xl font-semibold">Your Shopping Cart is Empty</h2>
                        <p className="mb-4 text-sm text-gray-600">This is a demo cart. Populate it with example items to try features.</p>
                        <div className="flex items-center justify-center gap-3">
                            <button onClick={populateDemo} className="rounded bg-amber-500 px-4 py-2 font-semibold text-white hover:bg-amber-600">Populate demo cart</button>
                            <a href="/banner" className="rounded border border-gray-300 px-4 py-2 text-sm">Browse products</a>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-12 gap-6">
                        <div className="col-span-8 rounded-lg border p-4">
                            {items.map(item => (
                                <div key={item.id} className="flex items-start gap-4 border-b py-4 last:border-b-0">
                                    <div className="h-20 w-28 rounded bg-gray-100" />
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="font-semibold">{item.name}</h3>
                                                {item.description && <p className="text-xs text-gray-500">{item.description}</p>}
                                            </div>
                                            <div className="text-right">
                                                <div className="text-sm">{centsToDisplay(item.price)}</div>
                                                <div className="text-xs text-gray-500">{centsToDisplay(item.price * item.qty)}</div>
                                            </div>
                                        </div>

                                        <div className="mt-3 flex items-center gap-3">
                                            <div className="flex items-center gap-1">
                                                <button onClick={() => updateQty(item.id, item.qty - 1)} className="rounded border px-2 py-1">-</button>
                                                <span className="w-8 text-center">{item.qty}</span>
                                                <button onClick={() => updateQty(item.id, item.qty + 1)} className="rounded border px-2 py-1">+</button>
                                            </div>
                                            <button onClick={() => removeItem(item.id)} className="text-sm text-red-600">Remove</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <div className="mt-4 flex items-center justify-between">
                                <button onClick={clearCart} className="rounded border px-4 py-2 text-sm">Clear Cart</button>
                                <button onClick={populateDemo} className="rounded bg-gray-100 px-4 py-2 text-sm">Add sample items</button>
                            </div>
                        </div>

                        <aside className="col-span-4 rounded-lg border p-4">
                            <h2 className="mb-3 text-lg font-semibold">Order Summary</h2>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm text-gray-600">
                                    <div>Subtotal</div>
                                    <div>{centsToDisplay(subtotal)}</div>
                                </div>
                                <div className="flex items-center justify-between text-sm text-gray-600">
                                    <div>Shipping</div>
                                    <div>{centsToDisplay(shipping)}</div>
                                </div>
                                <div className="flex items-center justify-between text-base font-semibold">
                                    <div>Total</div>
                                    <div>{centsToDisplay(total)}</div>
                                </div>
                            </div>

                            <div className="mt-6">
                                <button onClick={() => alert('Demo checkout — no real payment processed')} className="w-full rounded bg-amber-500 px-4 py-2 font-semibold text-white hover:bg-amber-600">Checkout</button>
                            </div>
                        </aside>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
