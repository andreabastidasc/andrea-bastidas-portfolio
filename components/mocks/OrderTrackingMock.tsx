import { MockWindow } from "./MockWindow";
import { DeliveryMap, OrderSteps, OrderSummary } from "./order-tracking";

export function OrderTrackingMock() {
    return (
        <MockWindow title="Checkout · sample store">
            <div className="grid gap-5 p-4 sm:p-6 md:grid-cols-[1fr_1.3fr]">
                <div className="flex min-w-0 flex-col gap-4">
                    <OrderSummary />
                    <OrderSteps />
                </div>
                <DeliveryMap />
            </div>
        </MockWindow>
    );
}
