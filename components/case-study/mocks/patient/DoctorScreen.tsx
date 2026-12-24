import { ScreenHeader } from "../phone";
import { OrderList } from "./OrderList";

export function DoctorScreen() {
    return (
        <div className="flex h-full flex-col">
            <ScreenHeader title="Medical orders" />
            <div className="flex flex-col gap-1.5 p-2.5">
                <div className="rounded-md bg-card p-2">
                    <p className="font-mono text-[7px] text-muted uppercase">Patient</p>
                    <p className="text-[10px] font-medium">Sample patient</p>
                </div>
                <OrderList />
                <span className="mt-1 rounded-full border border-accent py-1.5 text-center text-[9px] text-accent">
                    New order
                </span>
            </div>
        </div>
    );
}
