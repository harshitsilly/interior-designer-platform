import {
  AttendancePage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function ContractorAttendancePage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <AttendancePage contractorMode />
    </div>
  );
}
