import { ScreenHeader } from "../phone";
import { RecordList } from "./RecordList";

export function PatientScreen() {
    return (
        <div className="flex h-full flex-col">
            <ScreenHeader title="My records" />
            <div className="flex flex-col gap-1.5 p-2.5">
                <RecordList />
                <span className="mt-1 rounded-full bg-accent py-1.5 text-center text-[9px] text-paper">
                    Upload a study
                </span>
            </div>
        </div>
    );
}
