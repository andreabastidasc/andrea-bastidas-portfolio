import Image from "next/image";

type BrowserWindowProps = {
    src: string;
    width: number;
    height: number;
    className?: string;
};

export function BrowserWindow({ src, width, height, className = "" }: BrowserWindowProps) {
    return (
        <div
            className={`absolute overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/10 transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${className}`}
        >
            <div className="flex gap-1.5 border-b border-black/10 bg-[#f4f2ec] px-3 py-2">
                <span className="size-2 rounded-full bg-black/20" />
                <span className="size-2 rounded-full bg-black/20" />
                <span className="size-2 rounded-full bg-black/20" />
            </div>
            <Image
                src={src}
                alt=""
                width={width}
                height={height}
                sizes="(min-width: 1024px) 720px, 130vw"
                className="h-auto w-full"
            />
        </div>
    );
}
