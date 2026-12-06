// Edit these values to update the live app defaults for everyone opening the link.
// Placeholders {domain}, {userEmail}, and {userName} are filled dynamically
// from the Display Email Address and Account Name set in Customize.
window.APP_CONFIG = {
  appName: "Dummymail",
  accountName: "Demo User",
  accountEmail: "user@example.com",
  // Set a file path/URL (e.g. "./logo.png") or leave empty to use the default mail icon.
  logoUrl: "",
  accentColor: "#0f6cbd",
  folders: [
    { id: "inbox", label: "Inbox" },
    { id: "drafts", label: "Drafts" },
    { id: "sent", label: "Sent" },
    { id: "archive", label: "Archive" },
    { id: "trash", label: "Trash" },
    { id: "junk", label: "Junk" }
  ],
  emails: [
    {
      id: "msg-1",
      folder: "inbox",
      unread: true,
      sender: "Alex Rivera",
      senderEmail: "alex.rivera@{domain}",
      to: "{userEmail}",
      time: "10:42 AM",
      subject: "Weekly sync agenda",
      preview: "Hi, I added two items to the agenda for Thursday morning.",
      body: "Hi {userName},\n\nI added two items to the agenda for Thursday morning:\n1. Timeline review\n2. Resource allocation\n\nLet me know if you want to add anything else before the meeting.\n\nBest,\nAlex"
    },
    {
      id: "msg-2",
      folder: "inbox",
      unread: true,
      sender: "Priya Patel",
      senderEmail: "priya.patel@{domain}",
      to: "{userEmail}",
      time: "9:15 AM",
      subject: "Updated project schedule",
      preview: "Sharing the latest milestone dates for next week.",
      body: "Hi {userName},\n\nHere are the updated milestone dates for next week. Please review and confirm your availability by Friday.\n\nThanks,\nPriya"
    },
    {
      id: "msg-3",
      folder: "inbox",
      unread: false,
      sender: "IT Support",
      senderEmail: "support@{domain}",
      to: "{userEmail}",
      time: "Yesterday",
      subject: "Scheduled maintenance window",
      preview: "Routine system updates will run this Sunday from 2:00 AM to 4:00 AM.",
      body: "Hello,\n\nRoutine system updates will take place this Sunday from 2:00 AM to 4:00 AM. No action is required on your end.\n\nRegards,\nIT Support"
    },
    {
      id: "msg-4",
      folder: "sent",
      unread: false,
      sender: "{userName}",
      senderEmail: "{userEmail}",
      to: "jordan.lee@{domain}",
      time: "Yesterday",
      subject: "Re: Q4 planning notes",
      preview: "Thanks Jordan, I reviewed the notes and everything looks good.",
      body: "Hi Jordan,\n\nThanks for sending over the planning notes. Everything looks good from my side—let's finalize tomorrow.\n\nBest,\n{userName}"
    },
    {
      id: "msg-5",
      folder: "drafts",
      unread: false,
      sender: "{userName}",
      senderEmail: "{userEmail}",
      to: "operations@{domain}",
      time: "Dec 4",
      subject: "Draft: Team update",
      preview: "Quick summary of this week's progress and next steps...",
      body: "Hi team,\n\nQuick summary of this week's progress and next steps...\n\n[Draft]"
    },
    {
      id: "msg-6",
      folder: "archive",
      unread: false,
      sender: "HR Team",
      senderEmail: "hr@{domain}",
      to: "{userEmail}",
      time: "Nov 28",
      subject: "Holiday calendar reminder",
      preview: "A quick reminder of upcoming office holidays for next month.",
      body: "Hi {userName},\n\nPlease check the updated holiday calendar on the internal portal.\n\nBest,\nHR Team"
    },
    {
      id: "msg-7",
      folder: "trash",
      unread: false,
      sender: "Facilities",
      senderEmail: "facilities@{domain}",
      to: "{userEmail}",
      time: "Nov 22",
      subject: "Badge desk hours",
      preview: "The front badge desk will close early at 3:00 PM on Friday.",
      body: "Hello,\n\nThe front badge desk will close early at 3:00 PM this Friday.\n\nThanks,\nFacilities"
    },
    {
      id: "msg-8",
      folder: "junk",
      unread: false,
      sender: "Digest Bot",
      senderEmail: "digest@{domain}",
      to: "{userEmail}",
      time: "Nov 19",
      subject: "Automated weekly digest",
      preview: "Summary of automated notifications from last week.",
      body: "This is an automated summary digest for {userEmail}."
    }
  ]
};
