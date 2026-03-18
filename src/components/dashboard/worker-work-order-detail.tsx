"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "./language-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type WorkOrder = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  voiceMemoUrl: string | null;
  status: string;
  createdAt: string;
  project?: {
    id: string;
    name: string;
  };
};

type ProgressUpdate = {
  id: string;
  message: string;
  percentComplete: number | null;
  mediaUrl: string | null;
  createdAt: string;
  author?: {
    id: string;
    name: string;
  };
};

type WorkerWorkOrderDetailProps = {
  workOrderId: string;
};

export function WorkerWorkOrderDetail({
  workOrderId,
}: WorkerWorkOrderDetailProps) {
  const { t } = useLanguage();
  const router = useRouter();
  const [workOrder, setWorkOrder] = useState<WorkOrder | null>(null);
  const [progressUpdates, setProgressUpdates] = useState<ProgressUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [updating, setUpdating] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetchWorkOrder();
    fetchProgressUpdates();
  }, [workOrderId]);

  const fetchWorkOrder = async () => {
    try {
      const res = await fetch(`/api/work-orders/${workOrderId}`);
      if (!res.ok) {
        throw new Error("Failed to fetch work order");
      }
      const data = await res.json();
      setWorkOrder(data);
    } catch (err) {
      console.error("Error fetching work order:", err);
      setError(t("errorOccurred"));
    } finally {
      setLoading(false);
    }
  };

  const fetchProgressUpdates = async () => {
    try {
      const res = await fetch(
        `/api/progress-updates?workOrderId=${workOrderId}`,
      );
      if (!res.ok) {
        throw new Error("Failed to fetch progress updates");
      }
      const data = await res.json();
      setProgressUpdates(data.items || []);
    } catch (err) {
      console.error("Error fetching progress updates:", err);
    }
  };

  const toggleVoiceMemo = () => {
    if (!workOrder?.voiceMemoUrl) return;

    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      if (!audioRef.current) {
        audioRef.current = new Audio(workOrder.voiceMemoUrl);
        audioRef.current.onended = () => setIsPlaying(false);
      }
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const updateWorkOrderStatus = async (newStatus: string) => {
    setUpdating(true);
    try {
      const res = await fetch(`/api/work-orders/${workOrderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        throw new Error("Failed to update work order");
      }

      setWorkOrder((prev) => (prev ? { ...prev, status: newStatus } : null));

      if (newStatus === "IN_PROGRESS") {
        // Also update labor assignment status
        await fetch("/api/labor-assignments", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            workOrderId,
            status: "IN_PROGRESS",
          }),
        });
      }
    } catch (err) {
      console.error("Error updating work order:", err);
      setError(t("errorOccurred"));
    } finally {
      setUpdating(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "OPEN":
        return "bg-yellow-100 text-yellow-800";
      case "IN_PROGRESS":
        return "bg-blue-100 text-blue-800";
      case "DONE":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "OPEN":
        return t("open");
      case "IN_PROGRESS":
        return t("inProgress");
      case "DONE":
        return t("done");
      default:
        return status;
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

  if (!workOrder) {
    return (
      <div className="p-4">
        <Card className="p-6 text-center">
          <p className="text-gray-500">{error || t("errorOccurred")}</p>
          <Button onClick={() => router.back()} className="mt-4">
            {t("back")}
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="mb-4 -ml-2"
      >
        <svg
          className="mr-2 h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        {t("back")}
      </Button>

      {/* Work Order Details */}
      <Card className="mb-4 p-4">
        <div className="flex items-start justify-between">
          <h1 className="text-xl font-bold text-gray-900">{workOrder.title}</h1>
          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(workOrder.status)}`}
          >
            {getStatusLabel(workOrder.status)}
          </span>
        </div>

        {workOrder.project && (
          <p className="mt-2 text-sm text-gray-500">{workOrder.project.name}</p>
        )}

        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-700">
            {t("description")}
          </h3>
          <p className="mt-1 text-gray-600">{workOrder.description}</p>
        </div>

        {/* Voice Memo */}
        {workOrder.voiceMemoUrl && (
          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-700">
              {t("voiceMemo")}
            </h3>
            <Button
              onClick={toggleVoiceMemo}
              variant="outline"
              className="mt-2 w-full"
            >
              {isPlaying ? (
                <>
                  <svg
                    className="mr-2 h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {t("stopVoiceMemo")}
                </>
              ) : (
                <>
                  <svg
                    className="mr-2 h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {t("playVoiceMemo")}
                </>
              )}
            </Button>
          </div>
        )}

        {!workOrder.voiceMemoUrl && (
          <div className="mt-4">
            <p className="text-sm text-gray-500">{t("noVoiceMemo")}</p>
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      <div className="mb-4 space-y-2">
        {workOrder.status === "OPEN" && (
          <Button
            onClick={() => updateWorkOrderStatus("IN_PROGRESS")}
            disabled={updating}
            className="w-full"
          >
            {updating ? "..." : t("startWork")}
          </Button>
        )}

        {workOrder.status === "IN_PROGRESS" && (
          <Button
            onClick={() =>
              router.push(`/labor/end-day?workOrderId=${workOrderId}`)
            }
            className="w-full"
          >
            {t("updateProgress")}
          </Button>
        )}
      </div>

      {/* Progress Updates */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-gray-900">
          {t("updateProgress")}
        </h2>

        {progressUpdates.length === 0 ? (
          <Card className="p-4 text-center">
            <p className="text-gray-500">{t("noAttachments")}</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {progressUpdates.map((update) => (
              <Card key={update.id} className="p-4">
                <p className="text-gray-700">{update.message}</p>

                {update.percentComplete !== null && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">
                        {t("percentComplete")}
                      </span>
                      <span className="font-medium">
                        {update.percentComplete}%
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-blue-600"
                        style={{ width: `${update.percentComplete}%` }}
                      />
                    </div>
                  </div>
                )}

                {update.mediaUrl && (
                  <div className="mt-3">
                    {/\.(png|jpg|jpeg|gif|webp)$/i.test(update.mediaUrl) ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={update.mediaUrl}
                        alt="Progress"
                        className="max-h-48 rounded object-cover"
                      />
                    ) : /\.(mp4|mov|webm)$/i.test(update.mediaUrl) ? (
                      <video
                        src={update.mediaUrl}
                        controls
                        className="max-h-48 w-full rounded"
                      />
                    ) : (
                      <a
                        href={update.mediaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-blue-600 underline"
                      >
                        View attachment
                      </a>
                    )}
                  </div>
                )}

                <p className="mt-2 text-xs text-gray-400">
                  {new Date(update.createdAt).toLocaleString()}
                </p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
