import { ScreenHeader } from "../phone";
import { ProgressRing } from "./ProgressRing";

export function TodayScreen() {
    return (
        <div className="flex h-full flex-col">
            <ScreenHeader title="Today" />
            <div className="flex flex-col items-center gap-2 p-3">
                <ProgressRing value="1.4 L" goal="2 L" percent={70} />
                <span className="rounded-full bg-card px-2 py-1 text-[8px] text-muted">
                    Time for a glass of water
                </span>
            </div>
        </div>
    );
}
