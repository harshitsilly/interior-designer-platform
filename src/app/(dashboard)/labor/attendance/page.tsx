import {
  AttendancePage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function LaborAttendancePage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <AttendancePage contractorMode={false} />
    </div>
  );
}
