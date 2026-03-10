import React from 'react';


export const ProductCardSkeleton: React.FC = () => {
    return (
        <div className="group animate-pulse">
            {/* Image Skeleton */}
            <div className="relative aspect-[3/4] bg-neutral-200 mb-6"></div>

            {/* Text Skeleton */}
            <div className="flex justify-between items-start">
                <div className="w-2/3">
                    <div className="h-5 bg-neutral-200 mb-2 w-full rounded"></div>
                    <div className="h-4 bg-neutral-200 w-1/2 rounded"></div>
                </div>
                <div className="h-5 bg-neutral-200 w-1/4 rounded"></div>
            </div>
        </div>
    );
};

export const ProductDetailSkeleton: React.FC = () => {
    return (
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 animate-pulse pt-8">
            {/* Gallery Skeleton */}
            <div className="w-full lg:w-3/5">
                <div className="aspect-[3/4] md:aspect-square lg:aspect-[3/4] bg-neutral-200"></div>
            </div>

            {/* Details Skeleton */}
            <div className="w-full lg:w-2/5 flex flex-col pt-8">
                <div className="h-4 bg-neutral-200 w-1/4 mb-4 rounded"></div>
                <div className="h-10 bg-neutral-200 w-3/4 mb-4 rounded"></div>
                <div className="h-8 bg-neutral-200 w-1/4 mb-10 rounded"></div>

                {/* Sizes */}
                <div className="mb-10">
                    <div className="h-4 bg-neutral-200 w-1/3 mb-4 rounded"></div>
                    <div className="flex gap-3">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="w-14 h-14 bg-neutral-200 rounded"></div>
                        ))}
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mb-12">
                    <div className="flex-1 h-[60px] bg-neutral-200 rounded"></div>
                    <div className="w-16 h-[60px] bg-neutral-200 rounded"></div>
                </div>

                {/* Description Tabs */}
                <div className="border-t border-neutral-200 pt-8">
                    <div className="flex gap-8 mb-6 border-b border-neutral-100 pb-4">
                        <div className="h-4 bg-neutral-200 w-1/4 rounded"></div>
                        <div className="h-4 bg-neutral-200 w-1/3 rounded"></div>
                    </div>
                    <div className="space-y-3">
                        <div className="h-4 bg-neutral-200 w-full rounded"></div>
                        <div className="h-4 bg-neutral-200 w-full rounded"></div>
                        <div className="h-4 bg-neutral-200 w-3/4 rounded"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};
