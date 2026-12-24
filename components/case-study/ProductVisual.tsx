import type { ProductVisual as Visual } from "@/types/content";
import {
    ConfigFormMock,
    HydrationAppMock,
    ImpactTrackerMock,
    IntakeDemo,
    IrrigationDashboardMock,
    OrderTrackingMock,
    PatientAppMock,
    PhoneMockup,
    StorefrontMock,
} from "./mocks";

const visuals: Record<Visual, () => React.JSX.Element> = {
    intake: IntakeDemo,
    irrigation: IrrigationDashboardMock,
    mobile: PhoneMockup,
    impact: ImpactTrackerMock,
    tracking: OrderTrackingMock,
    config: ConfigFormMock,
    storefront: StorefrontMock,
    patient: PatientAppMock,
    hydration: HydrationAppMock,
};

export function ProductVisual({ visual }: { visual: Visual }) {
    const Component = visuals[visual];
    return <Component />;
}
