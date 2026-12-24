const orders = [
    { name: "New aligners, stage 4", status: "Approved" },
    { name: "Control X-ray", status: "Pending" },
];

export function OrderList() {
    return (
        <div className="flex flex-col">
            {orders.map((order) => (
                <div
                    key={order.name}
                    className="flex items-center justify-between gap-1 border-b border-line py-1.5"
                >
                    <p className="truncate text-[9px]">{order.name}</p>
                    <span
                        className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[7px] ${
                            order.status === "Approved"
                                ? "bg-accent text-paper"
                                : "bg-line text-muted"
                        }`}
                    >
                        {order.status}
                    </span>
                </div>
            ))}
        </div>
    );
}
