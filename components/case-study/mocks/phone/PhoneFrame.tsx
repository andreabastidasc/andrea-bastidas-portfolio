import type { ReactNode } from "react";

type PhoneFrameProps = {
    children: ReactNode;
    offset?: boolean;
};

export function PhoneFrame({ children, offset = false }: PhoneFrameProps) {
    return (
        <div
            className={`w-[46%] max-w-[240px] rounded-[2rem] bg-[#161616] p-1.5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)] sm:p-2 dark:bg-[#2c2c2a] ${
                offset ? "translate-y-6 sm:translate-y-10" : ""
            }`}
        >
            <div className="aspect-[454/940] overflow-hidden rounded-[1.6rem] bg-paper">
                {children}
            </div>
        </div>
    );
}
