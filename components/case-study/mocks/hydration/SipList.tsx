const sips = [
    { time: "08:10", amount: "250 ml" },
    { time: "10:45", amount: "400 ml" },
    { time: "13:20", amount: "350 ml" },
    { time: "15:05", amount: "400 ml" },
];

export function SipList() {
    return (
        <div className="flex flex-col">
            {sips.map((sip) => (
                <div
                    key={sip.time}
                    className="flex justify-between border-b border-line py-1.5 text-[9px]"
                >
                    <span className="font-mono text-muted">{sip.time}</span>
                    <span className="font-medium">{sip.amount}</span>
                </div>
            ))}
        </div>
    );
}
