export function ScreenHeader({ title }: { title: string }) {
    return (
        <div className="flex flex-col gap-1 border-b border-line px-3 pt-3 pb-2">
            <div className="flex justify-between font-mono text-[8px] text-muted">
                <span>9:41</span>
                <span>● ● ●</span>
            </div>
            <p className="text-[12px] font-semibold">{title}</p>
        </div>
    );
}
