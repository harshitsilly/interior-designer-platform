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
    workOrders: "कार्य आदेश",
    attendance: "उपस्थिति",
    endDay: "दिन समाप्त",

    // Location
    verifyingLocation: "स्थान सत्यापित हो रहा है...",
    locationVerified: "स्थान सत्यापित",
    locationNotVerified: "स्थान सत्यापित नहीं",
    outsideAssignedLocation: "आप अपने निर्धारित स्थान से बाहर हैं",
    insideAssignedLocation: "आप अपने निर्धारित स्थान पर हैं",
    enableLocation: "कृपया स्थान पहुंच सक्षम करें",
    locationError: "स्थान सत्यापित करने में असमर्थ",

    // Work Orders
    assignedWorkOrders: "सौंपे गए कार्य आदेश",
    noWorkOrders: "कोई कार्य आदेश नहीं",
    workOrderDetails: "कार्य आदेश विवरण",
    title: "शीर्षक",
    description: "विवरण",
    status: "स्थिति",
    voiceMemo: "वॉयस मेमो",
    playVoiceMemo: "वॉयस मेमो चलाएं",
    stopVoiceMemo: "वॉयस मेमो रोकें",
    noVoiceMemo: "कोई वॉयस मेमो नहीं",
    attachments: "अटैचमेंट",
    noAttachments: "कोई अटैचमेंट नहीं",

    // Status
    open: "खुला",
    inProgress: "प्रगति पर",
    done: "पूर्ण",
    cancelled: "रद्द",
    assigned: "सौंपा गया",
    completed: "पूर्ण",

    // Actions
    startWork: "काम शुरू करें",
    updateProgress: "प्रगति अपडेट करें",
    completeWork: "काम पूरा करें",
    submit: "जमा करें",
    cancel: "रद्द करें",
    back: "वापस",

    // End Day
    endOfDay: "दिन का अंत",
    uploadProgressPhotos: "प्रगति फोटो अपलोड करें",
    addProgressNote: "प्रगति नोट जोड़ें",
    progressNote: "प्रगति नोट",
    percentComplete: "प्रतिशत पूर्ण",
    endWork: "काम समाप्त करें",
    attendanceMarked: "उपस्थिति चिह्नित",
    checkOut: "चेक आउट",
    checkIn: "चेक इन",
    checkInTime: "चेक इन समय",
    checkOutTime: "चेक आउट समय",

    // Messages
    workStarted: "काम सफलतापूर्वक शुरू",
    progressUpdated: "प्रगति सफलतापूर्वक अपडेट",
    workCompleted: "काम सफलतापूर्वक पूर्ण",
    attendanceUpdated: "उपस्थिति सफलतापूर्वक अपडेट",
    errorOccurred: "एक त्रुटि हुई",

    // Language
    language: "भाषा",
    english: "अंग्रेज़ी",
    hindi: "हिंदी",
  },
};

export function t(
  key: keyof typeof translations.en,
  language: Language,
): string {
  return translations[language][key] || translations.en[key] || key;
}
