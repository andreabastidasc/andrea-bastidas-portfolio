const categories = ["New", "Home", "Health", "Tools"];

export function StoreHeader() {
    return (
        <div className="flex flex-col gap-3 border-b border-line pb-4">
            <div className="flex items-center justify-between gap-3">
                <span className="font-serif text-lg">Sample store</span>
                <span className="relative rounded-full border border-line px-3 py-1 text-[11px]">
                    Cart
                    <span className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-accent text-[9px] text-paper">
                        2
                    </span>
                </span>
            </div>
            <div className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted">
                Search products
            </div>
            <div className="flex flex-wrap gap-1.5">
                {categories.map((category, index) => (
                    <span
                        key={category}
                        className={`rounded-full px-2.5 py-1 text-[10px] ${
                            index === 0 ? "bg-ink text-paper" : "bg-card text-muted"
                        }`}
                    >
                        {category}
                    </span>
                ))}
            </div>
        </div>
    );
}
