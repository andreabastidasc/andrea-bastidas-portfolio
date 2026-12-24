import { DoctorScreen, PatientScreen } from "./patient";
import { PhoneFrame, PhoneStage } from "./phone";

export function PatientAppMock() {
    return (
        <PhoneStage caption="Recreated with sample data. Client information is private.">
            <PhoneFrame>
                <PatientScreen />
            </PhoneFrame>
            <PhoneFrame offset>
                <DoctorScreen />
            </PhoneFrame>
        </PhoneStage>
    );
}
