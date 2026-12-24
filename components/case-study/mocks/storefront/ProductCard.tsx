type ProductCardProps = {
    name: string;
    price: string;
    shape: "circle" | "square" | "pill";
};

const shapes = {
    circle: "size-10 rounded-full",
    square: "size-9 rounded-md",
    pill: "h-10 w-6 rounded-full",
};

export function ProductCard({ name, price, shape }: ProductCardProps) {
    return (
        <div className="flex min-w-0 flex-col gap-2">
            <div className="flex aspect-square items-center justify-center rounded-lg bg-card">
                <span className={`bg-accent/60 ${shapes[shape]}`} />
            </div>
            <p className="truncate text-[12px] font-medium">{name}</p>
            <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] text-muted">{price}</span>
                <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] text-paper">Add</span>
            </div>
        </div>
    );
}
