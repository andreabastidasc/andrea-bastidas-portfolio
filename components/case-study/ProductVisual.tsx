import type { ProductVisual as Visual } from "@/types/content";
import {
    ConfigFormMock,
    ImpactTrackerMock,
    IntakeDemo,
    IrrigationDashboardMock,
    OrderTrackingMock,
    PhoneMockup,
} from "../mocks";

const visuals: Record<Visual, () => React.JSX.Element> = {
    intake: IntakeDemo,
    irrigation: IrrigationDashboardMock,
    mobile: PhoneMockup,
    impact: ImpactTrackerMock,
    tracking: OrderTrackingMock,
    config: ConfigFormMock,
};

export function ProductVisual({ visual }: { visual: Visual }) {
    const Component = visuals[visual];
    return <Component />;
}
