import { MockWindow } from "./MockWindow";
import { ProductCard, StoreHeader } from "./storefront";

const products = [
    { name: "Daily vitamins", price: "$ 18.90", shape: "pill" as const },
    { name: "Ceramic planter", price: "$ 32.00", shape: "circle" as const },
    { name: "Drill set", price: "$ 74.50", shape: "square" as const },
];

export function StorefrontMock() {
    return (
        <MockWindow title="Storefront · sample store">
            <div className="flex flex-col gap-4 p-4 sm:p-6">
                <StoreHeader />
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                    {products.map((product) => (
                        <ProductCard key={product.name} {...product} />
                    ))}
                </div>
            </div>
        </MockWindow>
    );
}
