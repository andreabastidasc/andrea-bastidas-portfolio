import type { ProductVisual as Visual } from "@/types/content";
import { ImpactTrackerMock, IntakeDemo, IrrigationDashboardMock, PhoneMockup } from "../mocks";

const visuals: Record<Visual, () => React.JSX.Element> = {
    intake: IntakeDemo,
    irrigation: IrrigationDashboardMock,
    mobile: PhoneMockup,
    impact: ImpactTrackerMock,
};

export function ProductVisual({ visual }: { visual: Visual }) {
    const Component = visuals[visual];
    return <Component />;
}
