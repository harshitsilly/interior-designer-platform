"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useLanguage } from "./language-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";

type WorkOrder = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  voiceMemoUrl: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  project?: {
    id: string;
    name: string;
  };
};

type VoiceMemo = {
  id: string;
  url: string;
  authorName: string;
  createdAt: string;
  message?: string;
};

type ViewState = "loading" | "list" | "detail" | "end-work";

export function WorkerHome() {
  const { language } = useLanguage();
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [completedWorkOrders, setCompletedWorkOrders] = useState<WorkOrder[]>(
    [],
  );
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<WorkOrder | null>(
    null,
  );
  const [voiceMemos, setVoiceMemos] = useState<VoiceMemo[]>([]);
  const [viewState, setViewState] = useState<ViewState>("loading");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<string | null>(null);
  const [progressNote, setProgressNote] = useState("");
  const [progressPhotos, setProgressPhotos] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split("T")[0],
  );
  const [showCalendar, setShowCalendar] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [projectId, setProjectId] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const t = useCallback(
    (key: string) => {
      const translations: Record<string, Record<string, string>> = {
        en: {
          noWork: "No work assigned",
          todayWork: "Today's Work",
          completedWork: "Completed Work",
          pastWork: "Past Work",
          today: "Today",
          stats: "Today's Stats",
          completed: "Completed",
          inProgress: "In Progress",
          pending: "Pending",
          voiceMemo: "Voice Memo",
          play: "Play",
          stop: "Stop",
          noVoiceMemo: "No voice memo",
          recordVoiceMemo: "Record Voice Memo",
          stopRecording: "Stop Recording",
          playRecording: "Play Recording",
          startWork: "Start Work",
          endWork: "End Work",
          uploadPhotos: "Upload Photos",
          writtenUpdate: "Written Update",
          addNote: "Add progress note...",
          submit: "Submit",
          submitting: "Submitting...",
          recording: "Recording...",
          back: "Back",
          selectDate: "Select Date",
          loading: "Loading...",
          done: "Done",
          noCompletedWork: "No completed work",
          tapToStart: "Tap to start work",
          tapToEnd: "Tap to end work",
          progressPhotos: "Progress Photos",
          addPhotos: "Add photos of your work",
          voiceNote: "Voice Note",
          recordNote: "Record a voice note",
        },
        hi: {
          noWork: "कोई काम नहीं",
          todayWork: "आज का काम",
          completedWork: "पूर्ण कार्य",
          pastWork: "पिछला काम",
          today: "आज",
          stats: "आज का आंकड़ा",
          completed: "पूर्ण",
          inProgress: "प्रगति पर",
          pending: "लंबित",
          voiceMemo: "वॉयस मेमो",
          play: "चलाएं",
          stop: "रोकें",
          noVoiceMemo: "कोई वॉयस मेमो नहीं",
          recordVoiceMemo: "वॉयस मेमो रिकॉर्ड करें",
          stopRecording: "रिकॉर्डिंग रोकें",
          playRecording: "रिकॉर्डिंग चलाएं",
          startWork: "काम शुरू करें",
          endWork: "काम समाप्त करें",
          uploadPhotos: "फोटो अपलोड करें",
          writtenUpdate: "लिखित अपडेट",
          addNote: "प्रगति नोट जोड़ें...",
          submit: "जमा करें",
          submitting: "जमा हो रहा है...",
          recording: "रिकॉर्डिंग...",
          back: "वापस",
          selectDate: "तारीख चुनें",
          loading: "लोड हो रहा है...",
          done: "पूर्ण",
          noCompletedWork: "कोई पूर्ण कार्य नहीं",
          tapToStart: "काम शुरू करने के लिए टैप करें",
          tapToEnd: "काम समाप्त करने के लिए टैप करें",
          progressPhotos: "प्रगति फोटो",
          addPhotos: "अपने काम की फोटो जोड़ें",
          voiceNote: "वॉयस नोट",
          recordNote: "वॉयस नोट रिकॉर्ड करें",
        },
      };
      return translations[language]?.[key] || translations.en[key] || key;
    },
    [language],
  );

  useEffect(() => {
    fetchWorkOrders();
  }, []);

  useEffect(() => {
    if (projectId) {
      fetchCompletedWorkOrders(1, selectedDate);
    }
  }, [selectedDate, projectId]);

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollRef.current || loadingMore || !hasMore) return;

      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 100) {
        loadMoreCompleted();
      }
    };

    const scrollElement = scrollRef.current;
    if (scrollElement) {
      scrollElement.addEventListener("scroll", handleScroll);
      return () => scrollElement.removeEventListener("scroll", handleScroll);
    }
  }, [loadingMore, hasMore, page, projectId, selectedDate]);

  const fetchWorkOrders = async () => {
    setViewState("loading");
    try {
      const [assignedRes, inProgressRes] = await Promise.all([
        fetch("/api/labor-assignments?status=ASSIGNED"),
        fetch("/api/labor-assignments?status=IN_PROGRESS"),
      ]);

      if (!assignedRes.ok || !inProgressRes.ok) throw new Error("Failed");

      const assignedData = await assignedRes.json();
      const inProgressData = await inProgressRes.json();
      const assignments = [
        ...(assignedData.data?.items || []),
        ...(inProgressData.data?.items || []),
      ];

      if (assignments.length === 0) {
        setViewState("list");
        return;
      }

      const currentProjectId = assignments[0].projectId;
      setProjectId(currentProjectId);

      const [openRes, inProgressWoRes] = await Promise.all([
        fetch(`/api/work-orders?projectId=${currentProjectId}&status=OPEN`),
        fetch(
          `/api/work-orders?projectId=${currentProjectId}&status=IN_PROGRESS`,
        ),
      ]);

      if (!openRes.ok || !inProgressWoRes.ok) throw new Error("Failed");

      const openData = await openRes.json();
      const inProgressWoData = await inProgressWoRes.json();
      setWorkOrders([
        ...(openData.data?.items || []),
        ...(inProgressWoData.data?.items || []),
      ]);

      await fetchCompletedWorkOrders(1, selectedDate);
      setViewState("list");
    } catch (err) {
      console.error("Error:", err);
      setViewState("list");
    }
  };

  const fetchCompletedWorkOrders = async (pageNum: number, date?: string) => {
    if (!projectId) return;

    try {
      const dateFilter = date ? `&updatedAt=${date}` : "";
      const res = await fetch(
        `/api/work-orders?projectId=${projectId}&status=DONE&page=${pageNum}&limit=10${dateFilter}`,
      );

      if (!res.ok) throw new Error("Failed");

      const data = await res.json();
      const items = data.data?.items || [];
      // Debug logging removed

      if (pageNum === 1) {
        setCompletedWorkOrders(items);
      } else {
        setCompletedWorkOrders((prev) => [...prev, ...items]);
      }

      setHasMore(items.length === 10);
      setPage(pageNum);
    } catch (err) {
      console.error("Error fetching completed work:", err);
    }
  };

  const loadMoreCompleted = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    await fetchCompletedWorkOrders(page + 1, selectedDate);
    setLoadingMore(false);
  };

  const openWorkOrder = async (wo: WorkOrder) => {
    // Always fetch fresh workorder data to get latest voiceMemoUrl and other fields
    try {
      const res = await fetch(`/api/work-orders/${wo.id}`);
      if (res.ok) {
        const response = await res.json();
        const data = response.data;
        setSelectedWorkOrder(data);
      } else {
        setSelectedWorkOrder(wo);
      }
    } catch (err) {
      setSelectedWorkOrder(wo);
    }

    // Fetch all progress updates with voice memos for this workorder
    try {
      const res = await fetch(
        `/api/progress-updates?workOrderId=${wo.id}&limit=50`,
      );
      if (res.ok) {
        const response = await res.json();
        const updates = response.data?.items || [];
        // Filter updates that have mediaUrl (voice memos)
        const memos: VoiceMemo[] = updates
          .filter((u: any) => u.mediaUrl)
          .map((u: any) => ({
            id: u.id,
            url: u.mediaUrl,
            authorName: u.author?.name || "Unknown",
            createdAt: u.createdAt,
            message: u.message,
          }));
        setVoiceMemos(memos);
      }
    } catch (err) {
      console.error("Error fetching voice memos:", err);
      setVoiceMemos([]);
    }

    // Only OPEN workorders go directly to end-work after starting
    if (wo.status === "OPEN") {
      try {
        await fetch(`/api/work-orders/${wo.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "IN_PROGRESS" }),
        });

        const today = new Date().toISOString().split("T")[0];
        const sessionRes = await fetch("/api/auth/session");
        const sessionData = await sessionRes.json();
        const laborUserId = sessionData?.user?.id;

        if (laborUserId) {
          await fetch("/api/attendance", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              projectId: wo.projectId,
              laborUserId: laborUserId,
              date: today,
              status: "PRESENT",
              checkInAt: new Date().toISOString(),
            }),
          });
        }

        // Update the selected work order status
        setSelectedWorkOrder((prev) =>
          prev ? { ...prev, status: "IN_PROGRESS" } : null,
        );
      } catch (err) {
        console.error("Error starting work:", err);
      }
      setViewState("end-work");
    } else {
      // For IN_PROGRESS, DONE, and other statuses, show detail view
      setViewState("detail");
    }
  };

  const toggleVoiceMemo = () => {
    if (!selectedWorkOrder?.voiceMemoUrl) return;
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      if (!audioRef.current) {
        audioRef.current = new Audio(selectedWorkOrder.voiceMemoUrl);
        audioRef.current.onended = () => setIsPlaying(false);
      }
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        stream.getTracks().forEach((track) => track.stop());

        try {
          const audioUrl = await uploadRecordedAudio(blob);
          setRecordedAudio(audioUrl);
        } catch (error) {
          console.error("Failed to upload audio:", error);
          // Fallback to local preview if upload fails
          const reader = new FileReader();
          reader.onload = () =>
            setRecordedAudio(
              typeof reader.result === "string" ? reader.result : null,
            );
          reader.readAsDataURL(blob);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const stopRecording = async () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const playRecording = () => {
    if (recordedAudio) new Audio(recordedAudio).play();
  };

  const uploadFile = async (file: File, bucket: string): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("bucket", bucket);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to upload file");
    }

    const data = await response.json();
    return data.url;
  };

  const handleStartWork = async () => {
    if (!selectedWorkOrder) return;
    setSubmitting(true);
    try {
      await fetch(`/api/work-orders/${selectedWorkOrder.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "IN_PROGRESS" }),
      });

      const today = new Date().toISOString().split("T")[0];
      // Get current user ID from the session
      const sessionRes = await fetch("/api/auth/session");
      const sessionData = await sessionRes.json();
      const laborUserId = sessionData?.user?.id;

      if (!laborUserId) {
        throw new Error("Not authenticated");
      }

      await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: selectedWorkOrder.projectId,
          laborUserId: laborUserId,
          date: today,
          status: "PRESENT",
          checkInAt: new Date().toISOString(),
        }),
      });

      // Update the work order status and navigate to end-work view
      setSelectedWorkOrder({ ...selectedWorkOrder, status: "IN_PROGRESS" });
      setViewState("end-work");
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const uploadedPhotos: string[] = [];
    for (const file of Array.from(files)) {
      try {
        const url = await uploadFile(file, "progress-photos");
        uploadedPhotos.push(url);
      } catch (error) {
        console.error("Failed to upload photo:", error);
      }
    }

    if (uploadedPhotos.length > 0) {
      setProgressPhotos((prev) => [...prev, ...uploadedPhotos]);
    }

    e.target.value = "";
  };

  const handleEndWork = async () => {
    if (!selectedWorkOrder) return;
    setSubmitting(true);
    try {
      // Get current user ID from the session
      const sessionRes = await fetch("/api/auth/session");
      const sessionData = await sessionRes.json();
      const laborUserId = sessionData?.user?.id;

      if (!laborUserId) {
        throw new Error("Not authenticated");
      }

      for (const photo of progressPhotos) {
        await fetch("/api/progress-updates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId: selectedWorkOrder.projectId,
            workOrderId: selectedWorkOrder.id,
            message: progressNote || "Progress photo",
            mediaUrl: photo,
          }),
        });
      }

      if (recordedAudio) {
        await fetch("/api/progress-updates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId: selectedWorkOrder.projectId,
            workOrderId: selectedWorkOrder.id,
            message: "Voice memo",
            mediaUrl: recordedAudio,
          }),
        });
        // Also update the workorder's voiceMemoUrl with the labor's voice memo
        await fetch(`/api/work-orders/${selectedWorkOrder.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ voiceMemoUrl: recordedAudio }),
        });
      }

      if (progressNote && progressPhotos.length === 0 && !recordedAudio) {
        await fetch("/api/progress-updates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId: selectedWorkOrder.projectId,
            workOrderId: selectedWorkOrder.id,
            message: progressNote,
          }),
        });
      }

      await fetch(`/api/work-orders/${selectedWorkOrder.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "DONE" }),
      });

      const today = new Date().toISOString().split("T")[0];
      await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: selectedWorkOrder.projectId,
          laborUserId: laborUserId,
          date: today,
          status: "PRESENT",
          checkOutAt: new Date().toISOString(),
        }),
      });

      setSelectedWorkOrder(null);
      setViewState("list");
      setProgressNote("");
      setProgressPhotos([]);
      setRecordedAudio(null);
      setVoiceMemos([]);
      fetchWorkOrders();
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const uploadRecordedAudio = async (audioBlob: Blob): Promise<string> => {
    const file = new File([audioBlob], `recording-${Date.now()}.webm`, {
      type: "audio/webm",
    });
    return await uploadFile(file, "voice-memos");
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(language === "hi" ? "hi-IN" : "en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const generateCalendarDays = () => {
    const today = new Date();
    const days = [];
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split("T")[0]);
    }
    return days;
  };

  if (viewState === "loading") {
    return (
      <div className="flex min-h-[80vh] items-center justify-center bg-gradient-to-b from-blue-50 to-white">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="mt-4 text-gray-600 font-medium">{t("loading")}</p>
        </div>
      </div>
    );
  }

  // List View
  if (viewState === "list") {
    return (
      <div
        ref={scrollRef}
        className="h-[calc(100vh-60px)] overflow-y-auto bg-gray-50"
      >
        <div className="p-4 md:p-6 lg:p-8 max-w-6xl mx-auto">
          {/* Compact Header with Date Selector */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                {language === "en" ? "Today's Work" : "आज का काम"}
              </h1>
              <p className="text-sm text-gray-500">
                {workOrders.length} {language === "en" ? "tasks" : "कार्य"}
              </p>
            </div>
            <button
              onClick={() => setShowCalendar(!showCalendar)}
              className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl shadow-sm border border-gray-200 hover:bg-gray-50 transition-all text-sm font-medium"
            >
              <span>📅</span>
              <span className="text-gray-700">
                {selectedDate === new Date().toISOString().split("T")[0]
                  ? language === "en"
                    ? "Today"
                    : "आज"
                  : formatDate(selectedDate)}
              </span>
              <svg
                className={`w-4 h-4 text-gray-400 transition-transform ${showCalendar ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>

          {/* Calendar Dropdown */}
          {showCalendar && (
            <Card className="mb-4 p-3 bg-white shadow-lg rounded-xl border-0 animate-in slide-in-from-top-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-600">
                  {t("selectDate")}
                </span>
                <button
                  onClick={() => {
                    setSelectedDate(new Date().toISOString().split("T")[0]);
                    setShowCalendar(false);
                  }}
                  className="text-xs text-blue-600 font-medium hover:text-blue-800"
                >
                  {t("today")}
                </button>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {generateCalendarDays().map((date) => (
                  <button
                    key={date}
                    onClick={() => {
                      setSelectedDate(date);
                      setShowCalendar(false);
                    }}
                    className={`p-2 text-xs rounded-lg font-medium transition-all ${
                      date === selectedDate
                        ? "bg-blue-600 text-white shadow-md"
                        : date === new Date().toISOString().split("T")[0]
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-50 hover:bg-blue-50 text-gray-700"
                    }`}
                  >
                    {new Date(date).getDate()}
                  </button>
                ))}
              </div>
            </Card>
          )}

          {/* Quick Stats - Compact */}
          <div className="grid grid-cols-3 gap-2 md:gap-4 mb-6">
            <div className="text-center p-3 md:p-4 bg-blue-50 rounded-xl">
              <p className="text-2xl md:text-3xl font-bold text-blue-600">
                {workOrders.filter((wo) => wo.status === "OPEN").length}
              </p>
              <p className="text-xs md:text-sm text-gray-600">{t("pending")}</p>
            </div>
            <div className="text-center p-3 md:p-4 bg-amber-50 rounded-xl">
              <p className="text-2xl md:text-3xl font-bold text-amber-600">
                {workOrders.filter((wo) => wo.status === "IN_PROGRESS").length}
              </p>
              <p className="text-xs md:text-sm text-gray-600">
                {t("inProgress")}
              </p>
            </div>
            <div className="text-center p-3 md:p-4 bg-green-50 rounded-xl">
              <p className="text-2xl md:text-3xl font-bold text-green-600">
                {completedWorkOrders.length}
              </p>
              <p className="text-xs md:text-sm text-gray-600">
                {t("completed")}
              </p>
            </div>
          </div>

          {/* Today's Work - Main Focus */}
          {workOrders.length > 0 && (
            <div className="mb-6">
              <h2 className="text-base md:text-lg font-bold text-gray-700 mb-4 flex items-center">
                <span className="w-2.5 h-2.5 bg-blue-600 rounded-full mr-2"></span>
                {t("todayWork")}
              </h2>
              <div className="grid gap-4 md:gap-5">
                {workOrders.map((wo, index) => (
                  <Card
                    key={wo.id}
                    className="p-4 md:p-5 cursor-pointer hover:shadow-lg transition-all duration-300 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-0.5"
                    onClick={() => openWorkOrder(wo)}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                              wo.status === "OPEN"
                                ? "bg-blue-500"
                                : wo.status === "IN_PROGRESS"
                                  ? "bg-amber-500"
                                  : "bg-green-500"
                            }`}
                          ></span>
                          <h3 className="font-bold text-gray-900 text-base md:text-lg truncate">
                            {wo.title}
                          </h3>
                        </div>
                        {wo.project && (
                          <p className="text-xs md:text-sm text-gray-500 mb-2 flex items-center">
                            <svg
                              className="w-4 h-4 mr-1.5 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                              />
                            </svg>
                            <span className="truncate">{wo.project.name}</span>
                          </p>
                        )}
                        <p className="text-xs md:text-sm text-gray-600 line-clamp-2">
                          {wo.description}
                        </p>
                      </div>
                      <span
                        className={`self-start sm:self-auto px-2.5 py-1 text-xs font-semibold rounded-full flex-shrink-0 ${
                          wo.status === "OPEN"
                            ? "bg-blue-100 text-blue-700"
                            : wo.status === "IN_PROGRESS"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-green-100 text-green-700"
                        }`}
                      >
                        {wo.status === "OPEN"
                          ? t("pending")
                          : wo.status === "IN_PROGRESS"
                            ? t("inProgress")
                            : t("completed")}
                      </span>
                    </div>
                    {wo.voiceMemoUrl && (
                      <div className="mt-3 flex items-center text-blue-600 text-xs md:text-sm">
                        <svg
                          className="w-4 h-4 mr-1.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                          />
                        </svg>
                        {t("voiceMemo")}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Completed Work */}
          <div className="mb-6">
            <h2 className="text-base md:text-lg font-bold text-gray-700 mb-4 flex items-center">
              <span className="w-2.5 h-2.5 bg-green-600 rounded-full mr-2"></span>
              {t("completedWork")}
              <span className="ml-2 text-xs md:text-sm font-normal text-gray-500">
                {formatDate(selectedDate)}
              </span>
            </h2>

            {completedWorkOrders.length === 0 ? (
              <Card className="p-8 text-center bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="text-gray-400 mb-3">
                  <svg
                    className="w-16 h-16 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-gray-600 font-medium">
                  {t("noCompletedWork")}
                </p>
              </Card>
            ) : (
              <div className="grid gap-4 md:gap-5">
                {completedWorkOrders.map((wo, index) => (
                  <Card
                    key={wo.id}
                    className="p-4 md:p-5 cursor-pointer hover:shadow-lg transition-all duration-300 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-0.5"
                    onClick={() => openWorkOrder(wo)}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-green-500 flex-shrink-0"></span>
                          <h3 className="font-bold text-gray-800 text-base truncate">
                            {wo.title}
                          </h3>
                        </div>
                        {wo.project && (
                          <p className="text-xs md:text-sm text-gray-500 mb-2 truncate">
                            {wo.project.name}
                          </p>
                        )}
                        <p className="text-xs md:text-sm text-gray-500 line-clamp-2">
                          {wo.description}
                        </p>
                        <p className="text-xs text-gray-400 mt-2 flex items-center">
                          <svg
                            className="w-3.5 h-3.5 mr-1.5 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          {formatDate(wo.updatedAt)}
                        </p>
                      </div>
                      <span className="self-start sm:self-auto px-2.5 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700 flex-shrink-0">
                        {t("done")}
                      </span>
                    </div>
                  </Card>
                ))}

                {loadingMore && (
                  <div className="flex justify-center py-6">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* No work at all */}
          {workOrders.length === 0 && completedWorkOrders.length === 0 && (
            <Card className="p-12 text-center bg-white rounded-2xl border-0 shadow-lg">
              <div className="text-gray-300 mb-4">
                <svg
                  className="w-20 h-20 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <p className="text-gray-500 text-lg font-medium">{t("noWork")}</p>
              <p className="text-gray-400 text-sm mt-2">
                {language === "en"
                  ? "Check back later for new assignments"
                  : "नए कार्यों के लिए बाद में देखें"}
              </p>
            </Card>
          )}
        </div>
      </div>
    );
  }

  // Detail View
  if (viewState === "detail" && selectedWorkOrder) {
    return (
      <div className="min-h-[80vh] bg-gradient-to-b from-blue-50 to-white">
        <div className="p-4 md:p-6 pb-32 max-w-4xl mx-auto">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => {
              setSelectedWorkOrder(null);
              setViewState("list");
              setIsPlaying(false);
              audioRef.current?.pause();
            }}
            className="mb-4 -ml-2 text-gray-600 hover:text-gray-900"
          >
            <svg
              className="w-5 h-5 mr-1"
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
          <Card className="mb-6 p-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
              <span
                className={`w-4 h-4 rounded-full flex-shrink-0 ${
                  selectedWorkOrder.status === "OPEN"
                    ? "bg-blue-500"
                    : selectedWorkOrder.status === "IN_PROGRESS"
                      ? "bg-amber-500"
                      : "bg-green-500"
                }`}
              ></span>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                {selectedWorkOrder.title}
              </h2>
            </div>

            {selectedWorkOrder.project && (
              <div className="flex items-center text-gray-500 mb-4">
                <svg
                  className="w-5 h-5 mr-2 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                <span className="truncate">
                  {selectedWorkOrder.project.name}
                </span>
              </div>
            )}

            <p className="text-gray-700 text-base leading-relaxed">
              {selectedWorkOrder.description}
            </p>

            {/* Voice Memos - All (Contractor + Labor) */}
            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                  />
                </svg>
                {t("voiceMemo")}s
              </h3>

              {/* Contractor's voice memo (from workorder) */}
              {selectedWorkOrder.voiceMemoUrl && (
                <div className="mb-3">
                  <p className="text-xs font-medium text-gray-600 mb-2">
                    Contractor
                  </p>
                  <Button
                    onClick={() => {
                      setSelectedWorkOrder((prev) =>
                        prev
                          ? {
                              ...prev,
                              voiceMemoUrl: selectedWorkOrder.voiceMemoUrl,
                            }
                          : null,
                      );
                      if (audioRef.current) {
                        audioRef.current.pause();
                        setIsPlaying(false);
                      }
                      if (!selectedWorkOrder.voiceMemoUrl) return;
                      const audio = new Audio(selectedWorkOrder.voiceMemoUrl);
                      audioRef.current = audio;
                      audio.play();
                      setIsPlaying(true);
                      audio.onended = () => setIsPlaying(false);
                    }}
                    className={`w-full h-12 rounded-xl font-semibold transition-all ${
                      isPlaying &&
                      audioRef.current?.src === selectedWorkOrder.voiceMemoUrl
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    {isPlaying &&
                    audioRef.current?.src === selectedWorkOrder.voiceMemoUrl ? (
                      <>
                        <svg
                          className="w-5 h-5 mr-2"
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
                        {t("stop")}
                      </>
                    ) : (
                      <>
                        <svg
                          className="w-5 h-5 mr-2"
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
                        {t("play")}
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* Labor's voice memos (from progress updates) */}
              {voiceMemos.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-2">
                    Labor
                  </p>
                  <div className="space-y-2">
                    {voiceMemos.map((memo) => (
                      <div key={memo.id} className="flex items-center gap-2">
                        <Button
                          onClick={() => {
                            if (audioRef.current) {
                              audioRef.current.pause();
                              setIsPlaying(false);
                            }
                            const audio = new Audio(memo.url);
                            audioRef.current = audio;
                            audio.play();
                            setIsPlaying(true);
                            audio.onended = () => setIsPlaying(false);
                          }}
                          className="flex-1 h-10 rounded-lg font-medium transition-all bg-white border border-gray-200 hover:bg-gray-50"
                        >
                          {isPlaying && audioRef.current?.src === memo.url ? (
                            <>
                              <svg
                                className="w-4 h-4 mr-2"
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
                              {t("stop")}
                            </>
                          ) : (
                            <>
                              <svg
                                className="w-4 h-4 mr-2"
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
                              {t("play")}
                            </>
                          )}
                        </Button>
                        <span className="text-xs text-gray-500 truncate flex-1">
                          {memo.message || memo.authorName}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!selectedWorkOrder.voiceMemoUrl && voiceMemos.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-2">
                  {t("noVoiceMemo")}
                </p>
              )}
            </div>

            {/* Record Voice Memo */}
            <div className="mt-4 p-4 bg-gray-50 rounded-xl">
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                  />
                </svg>
                {t("recordVoiceMemo")}
              </h3>
              <div className="flex gap-2">
                {!isRecording && !recordedAudio && (
                  <Button
                    onClick={startRecording}
                    variant="outline"
                    className="flex-1 h-12 rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50"
                  >
                    <svg
                      className="w-5 h-5 mr-2 text-red-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="6" />
                    </svg>
                    {t("recordVoiceMemo")}
                  </Button>
                )}
                {isRecording && (
                  <Button
                    onClick={stopRecording}
                    className="flex-1 h-12 rounded-xl bg-red-500 hover:bg-red-600 animate-pulse"
                  >
                    <span className="w-3 h-3 bg-white rounded-full mr-2"></span>
                    {t("recording")}
                  </Button>
                )}
                {recordedAudio && !isRecording && (
                  <Button
                    onClick={playRecording}
                    variant="outline"
                    className="flex-1 h-12 rounded-xl border-2 border-green-300 hover:bg-green-50"
                  >
                    <svg
                      className="w-5 h-5 mr-2 text-green-600"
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
                    {t("playRecording")}
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Bottom Button */}
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-lg">
            {selectedWorkOrder.status === "OPEN" && (
              <Button
                onClick={handleStartWork}
                disabled={submitting}
                className="w-full h-14 text-lg font-bold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl shadow-lg"
              >
                {submitting ? (
                  <div className="flex items-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    {t("submitting")}
                  </div>
                ) : (
                  <>
                    <svg
                      className="w-6 h-6 mr-2"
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
                    {t("startWork")}
                  </>
                )}
              </Button>
            )}
            {selectedWorkOrder.status === "IN_PROGRESS" && (
              <Button
                onClick={() => setViewState("end-work")}
                className="w-full h-14 text-lg font-bold bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-xl shadow-lg"
              >
                <svg
                  className="w-6 h-6 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {t("endWork")}
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // End Work View
  if (viewState === "end-work" && selectedWorkOrder) {
    return (
      <div className="min-h-[80vh] bg-gradient-to-b from-red-50 to-white">
        <div className="p-4 md:p-6 pb-32 max-w-4xl mx-auto">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => setViewState("detail")}
            className="mb-4 -ml-2 text-gray-600 hover:text-gray-900"
          >
            <svg
              className="w-5 h-5 mr-1"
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

          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="w-3 h-3 bg-red-500 rounded-full mr-3"></span>
            {t("endWork")}
          </h2>

          {/* Upload Photos */}
          <Card className="mb-6 p-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
            <h3 className="text-base font-semibold text-gray-700 mb-4 flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {t("uploadPhotos")}
            </h3>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-500 transition-colors">
              <Input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                id="photo-upload"
              />
              <label htmlFor="photo-upload" className="cursor-pointer">
                <svg
                  className="w-12 h-12 mx-auto text-gray-400 mb-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                <p className="text-gray-600 font-medium">{t("addPhotos")}</p>
              </label>
            </div>
            {progressPhotos.length > 0 && (
              <div className="mt-4 grid grid-cols-3 md:grid-cols-4 gap-3">
                {progressPhotos.map((photo, idx) => (
                  <div key={idx} className="relative group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt=""
                      className="h-20 md:h-24 w-full rounded-xl object-cover shadow-md"
                    />
                    <button
                      onClick={() =>
                        setProgressPhotos((prev) =>
                          prev.filter((_, i) => i !== idx),
                        )
                      }
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Written Update */}
          <Card className="mb-6 p-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
            <h3 className="text-base font-semibold text-gray-700 mb-4 flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              {t("writtenUpdate")}
            </h3>
            <Textarea
              value={progressNote}
              onChange={(e) => setProgressNote(e.target.value)}
              placeholder={t("addNote")}
              rows={4}
              className="rounded-xl border-2 border-gray-200 focus:border-blue-500"
            />
          </Card>

          {/* Submit Button */}
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-lg">
            <Button
              onClick={handleEndWork}
              disabled={submitting}
              className="w-full h-14 text-lg font-bold bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-xl shadow-lg"
            >
              {submitting ? (
                <div className="flex items-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  {t("submitting")}
                </div>
              ) : (
                <>
                  <svg
                    className="w-6 h-6 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {t("submit")}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
