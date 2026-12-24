import { HistoryScreen, TodayScreen } from "./hydration";
import { PhoneFrame, PhoneStage } from "./phone";

export function HydrationAppMock() {
    return (
        <PhoneStage caption="Recreated with sample data. Client information is private.">
            <PhoneFrame>
                <TodayScreen />
            </PhoneFrame>
            <PhoneFrame offset>
                <HistoryScreen />
            </PhoneFrame>
        </PhoneStage>
    );
}
