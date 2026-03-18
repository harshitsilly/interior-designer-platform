"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useLanguage } from "./language-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type WorkOrder = {
  id: string;
  projectId: string;
  title: string;
  status: string;
  project?: {
    id: string;
    name: string;
  };
};

type Attendance = {
  id: string;
  projectId: string;
  laborUserId: string;
  date: string;
  status: string;
  checkInAt: string | null;
  checkOutAt: string | null;
};

export function WorkerEndDay() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const workOrderId = searchParams.get("workOrderId");

  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<string>(
    workOrderId || "",
  );
  const [progressNote, setProgressNote] = useState("");
  const [percentComplete, setPercentComplete] = useState<number>(0);
  const [mediaUrl, setMediaUrl] = useState<string>("");
  const [attendance, setAttendance] = useState<Attendance | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch assigned work orders
      const assignmentsRes = await fetch(
        "/api/labor-assignments?status=ASSIGNED,IN_PROGRESS",
      );
      if (assignmentsRes.ok) {
        const assignmentsData = await assignmentsRes.json();
        const assignments = assignmentsData.items || [];

        if (assignments.length > 0) {
          const projectIds = [
            ...new Set(
              assignments.map((a: { projectId: string }) => a.projectId),
            ),
          ] as string[];
          const workOrdersPromises = projectIds.map((projectId) =>
            fetch(
              `/api/work-orders?projectId=${projectId}&status=OPEN,IN_PROGRESS`,
            ),
          );

          const workOrdersResponses = await Promise.all(workOrdersPromises);
          const allWorkOrders: WorkOrder[] = [];

          for (const res of workOrdersResponses) {
            if (res.ok) {
              const data = await res.json();
              allWorkOrders.push(...(data.items || []));
            }
          }

          setWorkOrders(allWorkOrders);

          if (!selectedWorkOrder && allWorkOrders.length > 0) {
            setSelectedWorkOrder(allWorkOrders[0].id);
          }
        }
      }

      // Fetch today's attendance
      const today = new Date().toISOString().split("T")[0];
      const attendanceRes = await fetch(`/api/attendance?date=${today}`);
      if (attendanceRes.ok) {
        const attendanceData = await attendanceRes.json();
        const todayAttendance = attendanceData.items?.[0] || null;
        setAttendance(todayAttendance);
      }
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(t("errorOccurred"));
    } finally {
      setLoading(false);
    }
  }, [selectedWorkOrder, t]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleFileUpload = async (file: File) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", "progress-photos");

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload file");
      }

      const data = await response.json();
      setMediaUrl(data.url);
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload file. Please try again.");
    }
  };

  const submitProgressUpdate = async () => {
    if (!selectedWorkOrder || !progressNote.trim()) {
      setError(t("errorOccurred"));
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const workOrder = workOrders.find((wo) => wo.id === selectedWorkOrder);
      if (!workOrder) {
        throw new Error("Work order not found");
      }

      const res = await fetch("/api/progress-updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: workOrder.projectId,
          workOrderId: selectedWorkOrder,
          message: progressNote,
          percentComplete,
          mediaUrl: mediaUrl || null,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to submit progress update");
      }

      setSuccess(t("progressUpdated"));
      setProgressNote("");
      setPercentComplete(0);
      setMediaUrl("");
    } catch (err) {
      console.error("Error submitting progress:", err);
      setError(t("errorOccurred"));
    } finally {
      setSubmitting(false);
    }
  };

  const markAttendance = async (checkOut: boolean) => {
    setSubmitting(true);
    setError(null);

    try {
      const workOrder = workOrders.find((wo) => wo.id === selectedWorkOrder);
      if (!workOrder) {
        throw new Error("Work order not found");
      }

      const now = new Date().toISOString();
      const today = new Date().toISOString().split("T")[0];

      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: workOrder.projectId,
          laborUserId: attendance?.laborUserId || "", // Will be set by API
          date: today,
          status: "PRESENT",
          checkInAt: checkOut ? attendance?.checkInAt : now,
          checkOutAt: checkOut ? now : null,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to mark attendance");
      }

      const data = await res.json();
      setAttendance(data);
      setSuccess(checkOut ? t("attendanceUpdated") : t("workStarted"));

      // If checking out, also complete the work order
      if (checkOut && selectedWorkOrder) {
        await fetch(`/api/work-orders/${selectedWorkOrder}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "DONE" }),
        });

        // Update labor assignment
        await fetch("/api/labor-assignments", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            workOrderId: selectedWorkOrder,
            status: "COMPLETED",
          }),
        });
      }
    } catch (err) {
      console.error("Error marking attendance:", err);
      setError(t("errorOccurred"));
    } finally {
      setSubmitting(false);
    }
  };

  const completeWork = async () => {
    if (!selectedWorkOrder) {
      setError(t("errorOccurred"));
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      // Submit final progress update
      if (progressNote.trim()) {
        await submitProgressUpdate();
      }

      // Mark checkout and complete work
      await markAttendance(true);

      setSuccess(t("workCompleted"));
      router.push("/labor");
    } catch (err) {
      console.error("Error completing work:", err);
      setError(t("errorOccurred"));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-4">
        <Card className="animate-pulse p-4">
          <div className="h-6 w-3/4 rounded bg-gray-200" />
          <div className="mt-4 h-4 w-full rounded bg-gray-200" />
          <div className="mt-2 h-4 w-2/3 rounded bg-gray-200" />
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="mb-4 text-xl font-bold text-gray-900">{t("endOfDay")}</h1>

      {/* Success/Error Messages */}
      {success && (
        <Card className="mb-4 border-green-200 bg-green-50 p-4">
          <p className="text-green-800">{success}</p>
        </Card>
      )}

      {error && (
        <Card className="mb-4 border-red-200 bg-red-50 p-4">
          <p className="text-red-800">{error}</p>
        </Card>
      )}

      {/* Attendance Status */}
      <Card className="mb-4 p-4">
        <h2 className="mb-3 text-lg font-semibold text-gray-900">
          {t("attendance")}
        </h2>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">{t("checkInTime")}</span>
            <span className="font-medium">
              {attendance?.checkInAt
                ? new Date(attendance.checkInAt).toLocaleTimeString()
                : "-"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-600">{t("checkOutTime")}</span>
            <span className="font-medium">
              {attendance?.checkOutAt
                ? new Date(attendance.checkOutAt).toLocaleTimeString()
                : "-"}
            </span>
          </div>

          {!attendance?.checkInAt && (
            <Button
              onClick={() => markAttendance(false)}
              disabled={submitting}
              className="w-full"
            >
              {submitting ? "..." : t("checkIn")}
            </Button>
          )}

          {attendance?.checkInAt && !attendance?.checkOutAt && (
            <Button
              onClick={() => markAttendance(true)}
              disabled={submitting}
              variant="outline"
              className="w-full"
            >
              {submitting ? "..." : t("checkOut")}
            </Button>
          )}
        </div>
      </Card>

      {/* Work Order Selection */}
      {workOrders.length > 0 && (
        <Card className="mb-4 p-4">
          <h2 className="mb-3 text-lg font-semibold text-gray-900">
            {t("workOrders")}
          </h2>

          <select
            value={selectedWorkOrder}
            onChange={(e) => setSelectedWorkOrder(e.target.value)}
            className="w-full rounded-md border border-gray-300 p-2"
          >
            {workOrders.map((wo) => (
              <option key={wo.id} value={wo.id}>
                {wo.title}
              </option>
            ))}
          </select>
        </Card>
      )}

      {/* Progress Update Form */}
      <Card className="mb-4 p-4">
        <h2 className="mb-3 text-lg font-semibold text-gray-900">
          {t("addProgressNote")}
        </h2>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              {t("progressNote")}
            </label>
            <Textarea
              value={progressNote}
              onChange={(e) => setProgressNote(e.target.value)}
              placeholder={t("addProgressNote")}
              rows={3}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              {t("percentComplete")}: {percentComplete}%
            </label>
            <Input
              type="range"
              min="0"
              max="100"
              value={percentComplete}
              onChange={(e) => setPercentComplete(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              {t("uploadProgressPhotos")}
            </label>
            <div className="flex items-center gap-2">
              <Input
                type="file"
                accept="image/*,video/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload(file);
                }}
                className="flex-1"
              />
              {mediaUrl && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setMediaUrl("")}
                >
                  Clear
                </Button>
              )}
            </div>

            {mediaUrl && (
              <div className="mt-2 rounded-md border border-gray-200 p-2">
                {/\.(png|jpg|jpeg|gif|webp)$/i.test(mediaUrl) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={mediaUrl}
                    alt="Preview"
                    className="max-h-48 rounded object-cover"
                  />
                ) : /\.(mp4|mov|webm)$/i.test(mediaUrl) ? (
                  <video
                    src={mediaUrl}
                    controls
                    className="max-h-48 w-full rounded"
                  />
                ) : null}
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-2">
        <Button
          onClick={submitProgressUpdate}
          disabled={submitting || !progressNote.trim()}
          variant="outline"
          className="w-full"
        >
          {submitting ? "..." : t("updateProgress")}
        </Button>

        <Button
          onClick={completeWork}
          disabled={submitting || !attendance?.checkInAt}
          className="w-full"
        >
          {submitting ? "..." : t("endWork")}
        </Button>
      </div>
    </div>
  );
}
