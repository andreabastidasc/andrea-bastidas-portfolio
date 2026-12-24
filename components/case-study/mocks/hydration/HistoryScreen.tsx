import { ScreenHeader } from "../phone";
import { SipList } from "./SipList";
import { WeeklyChart } from "./WeeklyChart";

export function HistoryScreen() {
    return (
        <div className="flex h-full flex-col">
            <ScreenHeader title="Sips" />
            <div className="flex flex-col gap-2 p-2.5">
                <SipList />
                <WeeklyChart />
            </div>
        </div>
    );
}
