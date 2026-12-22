import type { Product } from "@/types/content";
import { ProductVisual } from "./ProductVisual";

export function Products({ products }: { products: Product[] }) {
    return (
        <div className="flex flex-col gap-6 sm:gap-8">
            <h2 className="font-serif text-[32px] leading-[1.05] sm:text-[40px]">
                The <em>products</em>
            </h2>
            <ol className="flex flex-col">
                {products.map((product, index) => (
                    <li
                        key={product.name}
                        className={`grid gap-6 border-t border-line py-8 sm:py-12 lg:gap-12 ${
                            product.visual ? "lg:grid-cols-[2fr_3fr]" : "max-w-[720px]"
                        }`}
                    >
                        <div className="flex min-w-0 flex-col gap-3">
                            <p className="font-mono text-xs text-accent uppercase">
                                {String(index + 1).padStart(2, "0")} · {product.kicker}
                            </p>
                            <h3 className="font-serif text-[28px] leading-[1.05] sm:text-[34px]">
                                {product.name}
                            </h3>
                            <p className="text-[17px] font-medium">{product.title}</p>
                            <p className="text-justify hyphens-auto text-[15px] text-muted sm:text-base">
                                {product.description}
                            </p>
                            <p className="mt-1 border-l-2 border-accent pl-3 text-justify hyphens-auto text-[15px]">
                                <span className="font-mono text-[11px] text-accent uppercase">
                                    Why it matters
                                </span>
                                <br />
                                {product.business}
                            </p>
                        </div>
                        {product.visual && (
                            <div className="min-w-0">
                                <ProductVisual visual={product.visual} />
                            </div>
                        )}
                    </li>
                ))}
            </ol>
        </div>
    );
}
