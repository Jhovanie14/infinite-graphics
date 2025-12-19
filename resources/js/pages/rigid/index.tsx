import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Rigid',
        href: '/rigid',
    },
];

export default function Rigid() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Rigid" />
            <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="flex h-80 items-center justify-center bg-amber-500 bg-cover bg-center">
                    <div className="p-4 text-center text-white">
                        <h2 className="text-6xl font-extrabold tracking-widest drop-shadow-lg uppercase">
                            Acrylic
                        </h2>
                        <p className="mt-1 text-sm drop-shadow-md">
                            3/16 THICK, FULL COLOR PRINTED.
                        </p>
                        <button className="mt-4 rounded border-2 border-white bg-transparent px-6 py-2 font-semibold uppercase transition-colors hover:bg-white hover:text-black">
                            ORDER TODAY
                        </button>
                    </div>
                </div>
                <div
                    className="relative flex h-80 items-center justify-center overflow-hidden bg-amber-500 bg-cover bg-center px-8"
                    style={{
                        backgroundImage: `url('https://via.placeholder.com/1200x320/FF8C00/000000?text=Brookside+Bengals+Banner')`,
                        backgroundPosition: 'center top',
                    }}
                    // background-position: center top;
                >
                    <div className="bg-yellow-500 p-2 text-center">
                        <p className="text-lg font-extrabold text-black">
                            CHAMPIONS
                        </p>
                    </div>
                </div>
            </div>

            <div className="container mx-auto mt-10 px-4 sm:px-6 lg:px-8">
                <h2 className="mb-6 text-2xl font-semibold">RIGID Products</h2>
                <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Card 1 */}
                    <div className="group relative overflow-hidden rounded-lg">
                        {/* Background Image */}
                        <img
                            src="/dummy/coro.png"
                            alt="Banner Print"
                            className="h-full w-full object-cover"
                        />

                        {/* Overlay */}
                        <Link href={'/customize?category=rigid&product=coro'}>
                            <div className="absolute inset-0 flex items-center justify-center bg-white/90 p-4 transition-transform duration-100 group-hover:translate-x-1/2 group-hover:items-baseline group-hover:justify-start dark:bg-black/50">
                                {/* HD Banner Text */}

                                <div className="flex flex-col">
                                    <h3 className="text-2xl font-bold text-gray-800 transition-transform duration-100 group-hover:mb-5 group-hover:w-1/2 group-hover:text-center group-hover:text-lg">
                                        CORO
                                    </h3>
                                    <div className="hidden w-1/2 group-hover:block">
                                        <p className="text-sm font-medium group-hover:text-xs">
                                            Material
                                        </p>
                                        <span className="text-sm font-light group-hover:text-xs">
                                            Stunningly Vibrant, Premium Vinyl
                                            Scrim, Available in 13, 15 & 18oz
                                            Weights
                                        </span>
                                    </div>
                                    <button className="w:32 mt-5 hidden rounded bg-amber-300 text-sm leading-tight font-light uppercase group-hover:block group-hover:text-center lg:w-40">
                                        Order
                                    </button>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Card 2 */}
                    <div className="group relative overflow-hidden rounded-lg">
                        {/* Background Image */}
                        <img
                            src="dummy/acrylic.png"
                            alt="Banner Print"
                            className="h-full w-full object-cover"
                        />

                        {/* Overlay */}
                        <Link href={'/customize?category=rigid&product=acrylic'}>
                            <div className="absolute inset-0 flex items-center justify-center bg-white/90 p-4 transition-transform duration-100 group-hover:translate-x-1/2 group-hover:items-baseline group-hover:justify-start dark:bg-black/50">
                                {/* HD Banner Text */}

                                <div className="flex flex-col">
                                    <h3 className="text-2xl font-bold text-gray-800 transition-transform duration-100 group-hover:mb-5 group-hover:w-1/2 group-hover:text-center group-hover:text-lg">
                                        ACRYLIC
                                    </h3>
                                    <div className="hidden w-1/2 group-hover:block">
                                        <p className="text-sm font-medium group-hover:text-xs">
                                            Material
                                        </p>
                                        <span className="text-sm font-light group-hover:text-xs">
                                            Stunningly Vibrant, Premium Vinyl
                                            Scrim, Available in 13, 15 & 18oz
                                            Weights
                                        </span>
                                    </div>
                                    <button className="w:32 mt-5 hidden rounded bg-amber-300 text-sm leading-tight font-light uppercase group-hover:block group-hover:text-center lg:w-40">
                                        Order
                                    </button>
                                </div>
                            </div>
                        </Link>
                    </div>
                    {/* Card 3 */}
                    <div className="group relative overflow-hidden rounded-lg">
                        {/* Background Image */}
                        <img
                            src="https://www.signs365.com/portal/static/images/categories/19/background.jpg"
                            alt="Banner Print"
                            className="h-full w-full object-cover"
                        />

                        {/* Overlay */}
                        <Link href={'/dashboard'}>
                            <div className="absolute inset-0 flex items-center justify-center bg-white/90 p-4 transition-transform duration-100 group-hover:translate-x-1/2 group-hover:items-baseline group-hover:justify-start dark:bg-black/50">
                                {/* HD Banner Text */}

                                <div className="flex flex-col">
                                    <h3 className="text-2xl font-bold text-gray-800 transition-transform duration-100 group-hover:mb-5 group-hover:w-1/2 group-hover:text-center group-hover:text-lg">
                                        FOAM CORE
                                    </h3>
                                    <div className="hidden w-1/2 group-hover:block">
                                        <p className="text-sm font-medium group-hover:text-xs">
                                            Material
                                        </p>
                                        <span className="text-sm font-light group-hover:text-xs">
                                            Stunningly Vibrant, Premium Vinyl
                                            Scrim, Available in 13, 15 & 18oz
                                            Weights
                                        </span>
                                    </div>
                                    <button className="w:32 mt-5 hidden rounded bg-amber-300 text-sm leading-tight font-light uppercase group-hover:block group-hover:text-center lg:w-40">
                                        Order
                                    </button>
                                </div>
                            </div>
                        </Link>
                    </div>
                    {/* Card 4 */}
                    <div className="group relative overflow-hidden rounded-lg">
                        {/* Background Image */}
                        <img
                            src="https://www.signs365.com/portal/static/images/categories/19/background.jpg"
                            alt="Banner Print"
                            className="h-full w-full object-cover"
                        />

                        {/* Overlay */}
                        <Link href={'/dashboard'}>
                            <div className="absolute inset-0 flex items-center justify-center bg-white/90 p-4 transition-transform duration-100 group-hover:translate-x-1/2 group-hover:items-baseline group-hover:justify-start dark:bg-black/50">
                                {/* HD Banner Text */}

                                <div className="flex flex-col">
                                    <h3 className="text-2xl font-bold text-gray-800 transition-transform duration-100 group-hover:mb-5 group-hover:w-1/2 group-hover:text-center group-hover:text-lg">
                                        PVC
                                    </h3>
                                    <div className="hidden w-1/2 group-hover:block">
                                        <p className="text-sm font-medium group-hover:text-xs">
                                            Material
                                        </p>
                                        <span className="text-sm font-light group-hover:text-xs">
                                            Stunningly Vibrant, Premium Vinyl
                                            Scrim, Available in 13, 15 & 18oz
                                            Weights
                                        </span>
                                    </div>
                                    <button className="w:32 mt-5 hidden rounded bg-amber-300 text-sm leading-tight font-light uppercase group-hover:block group-hover:text-center lg:w-40">
                                        Order
                                    </button>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
