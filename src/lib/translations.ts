export type Language = "en" | "hi";

export const translations = {
  en: {
    // Navigation
    home: "Home",
    workOrders: "Work Orders",
    attendance: "Attendance",
    endDay: "End Day",

    // Location
    verifyingLocation: "Verifying location...",
    locationVerified: "Location Verified",
    locationNotVerified: "Location Not Verified",
    outsideAssignedLocation: "You are outside your assigned location",
    insideAssignedLocation: "You are at your assigned location",
    enableLocation: "Please enable location access",
    locationError: "Unable to verify location",

    // Work Orders
    assignedWorkOrders: "Assigned Work Orders",
    noWorkOrders: "No work orders assigned",
    workOrderDetails: "Work Order Details",
    title: "Title",
    description: "Description",
    status: "Status",
    voiceMemo: "Voice Memo",
    playVoiceMemo: "Play Voice Memo",
    stopVoiceMemo: "Stop Voice Memo",
    noVoiceMemo: "No voice memo attached",
    attachments: "Attachments",
    noAttachments: "No attachments",

    // Status
    open: "Open",
    inProgress: "In Progress",
    done: "Done",
    cancelled: "Cancelled",
    assigned: "Assigned",
    completed: "Completed",

    // Actions
    startWork: "Start Work",
    updateProgress: "Update Progress",
    completeWork: "Complete Work",
    submit: "Submit",
    cancel: "Cancel",
    back: "Back",

    // End Day
    endOfDay: "End of Day",
    uploadProgressPhotos: "Upload Progress Photos",
    addProgressNote: "Add Progress Note",
    progressNote: "Progress Note",
    percentComplete: "Percent Complete",
    endWork: "End Work",
    attendanceMarked: "Attendance Marked",
    checkOut: "Check Out",
    checkIn: "Check In",
    checkInTime: "Check In Time",
    checkOutTime: "Check Out Time",

    // Messages
    workStarted: "Work started successfully",
    progressUpdated: "Progress updated successfully",
    workCompleted: "Work completed successfully",
    attendanceUpdated: "Attendance updated successfully",
    errorOccurred: "An error occurred",

    // Language
    language: "Language",
    english: "English",
    hindi: "Hindi",
  },
  hi: {
    // Navigation
    home: "होम",
    workOrders: "काम",
    attendance: "हाज़िरी",
    endDay: "शिफ़्ट खत्म करें",

    // Location
    verifyingLocation: "स्थान जाँच रहे हैं…",
    locationVerified: "स्थान सही है",
    locationNotVerified: "स्थान की पुष्टि नहीं हुई",
    outsideAssignedLocation: "आप साइट से बाहर हैं",
    insideAssignedLocation: "आप साइट पर हैं",
    enableLocation: "लोकेशन चालू करें",
    locationError: "स्थान जाँचने में दिक्कत हुई",

    // Work Orders
    assignedWorkOrders: "आपका काम",
    noWorkOrders: "कोई काम नहीं",
    workOrderDetails: "काम की जानकारी",
    title: "काम का नाम",
    description: "विवरण",
    status: "स्थिति",
    voiceMemo: "आवाज़ का नोट",
    playVoiceMemo: "रिकॉर्डिंग सुनें",
    stopVoiceMemo: "रोकें",
    noVoiceMemo: "रिकॉर्डिंग नहीं है",
    attachments: "फ़ाइलें",
    noAttachments: "कोई फ़ाइल नहीं",

    // Status
    open: "शुरू करना है",
    inProgress: "काम जारी है",
    done: "पूरा हुआ",
    cancelled: "रद्द हुआ",
    assigned: "सौंपा गया",
    completed: "पूरा हुआ",

    // Actions
    startWork: "काम शुरू करें",
    updateProgress: "प्रगति दर्ज करें",
    completeWork: "काम पूरा करें",
    submit: "भेजें",
    cancel: "रद्द करें",
    back: "वापस",

    // End Day
    endOfDay: "शिफ़्ट खत्म करें",
    uploadProgressPhotos: "काम की फ़ोटो जोड़ें",
    addProgressNote: "जानकारी जोड़ें",
    progressNote: "काम की जानकारी",
    percentComplete: "कितना काम हुआ (%)",
    endWork: "शिफ़्ट खत्म करें",
    attendanceMarked: "हाज़िरी लग गई",
    checkOut: "जाने का समय दर्ज करें",
    checkIn: "हाज़िरी लगाएँ",
    checkInTime: "आने का समय",
    checkOutTime: "जाने का समय",

    // Messages
    workStarted: "काम शुरू हुआ",
    progressUpdated: "प्रगति दर्ज हुई",
    workCompleted: "काम पूरा हुआ",
    attendanceUpdated: "हाज़िरी दर्ज हुई",
    errorOccurred: "कुछ गलत हुआ। फिर कोशिश करें।",

    // Language
    language: "भाषा",
    english: "अंग्रेज़ी",
    hindi: "हिन्दी",
  },
};

export function t(
  key: keyof typeof translations.en,
  language: Language,
): string {
  return translations[language][key] || translations.en[key] || key;
}
