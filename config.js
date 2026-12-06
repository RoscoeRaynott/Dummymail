// Edit these values to update the live app defaults for everyone opening the link.
// Placeholders {domain}, {userEmail}, and {userName} are filled dynamically
// from the Display Email Address and Account Name set in Customize.
(function () {
  const senders = [
    { name: "Alex Rivera", handle: "alex.rivera", color: "#4fb3c8" },
    { name: "Priya Patel", handle: "priya.patel", color: "#d96ea7" },
    { name: "Jordan Lee", handle: "jordan.lee", color: "#479ef5" },
    { name: "Morgan Chen", handle: "morgan.chen", color: "#50a88f" },
    { name: "Taylor Brooks", handle: "taylor.brooks", color: "#c27c5c" },
    { name: "Samira Khan", handle: "samira.khan", color: "#8a75d6" },
    { name: "Daniel Kim", handle: "daniel.kim", color: "#6384d2" },
    { name: "Elena Ortiz", handle: "elena.ortiz", color: "#d4885a" },
    { name: "IT Support", handle: "support", color: "#5b8bd9" },
    { name: "HR Team", handle: "hr", color: "#68a377" },
    { name: "Operations", handle: "operations", color: "#9c7bd1" },
    { name: "Facilities", handle: "facilities", color: "#7e8694" }
  ];

  const topics = [
    ["Invitation: Weekly sync & roadmap", "You are invited to our weekly team sync on Thursday morning.", "meeting"],
    ["Updated project schedule", "Sharing the latest milestone dates and shared tracker link.", "link"],
    ["Calendar: Q4 planning session", "Calendar invite for our Q4 planning and budget review.", "calendar"],
    ["Quarterly budget check-in", "Please review the updated forecast numbers in the shared sheet.", "link"],
    ["Team lunch poll", "Vote on the restaurant link for next Wednesday's team lunch.", "link"],
    ["Invitation: Design review meeting", "Join the design walkthrough call to review feedback.", "meeting"],
    ["New onboarding checklist", "We updated the onboarding guide in the internal handbook.", "link"],
    ["Calendar: Room 4B strategy sync", "Moved tomorrow's 2:00 PM session to Conference Room 4B.", "calendar"],
    ["Sprint retrospective notes", "Action items and recording link from yesterday's retrospective.", "link"],
    ["Reminder: timesheets due", "Submit your hours in the time portal before 5:00 PM Friday.", "link"],
    ["Invitation: Cross-team standup", "Recurring team meeting invite for Tuesday and Thursday.", "meeting"],
    ["Travel policy update", "Review the updated meal and lodging guidelines on the portal.", "link"],
    ["Equipment pickup notice", "Your replacement adapter is ready at the front desk.", "none"],
    ["Monthly metrics snapshot", "Traffic and completion rates are both up—see dashboard link.", "link"],
    ["Calendar: Data workshop session", "Reserved your seat for next Tuesday's afternoon workshop.", "calendar"],
    ["Follow-up from standup", "Sharing the link to the shared milestone tracking sheet.", "link"],
    ["Badge access renewal", "Complete annual badge verification via the facilities link.", "link"],
    ["Invitation: Vendor contract sync", "Quick 30-minute team meeting to review final redlines.", "meeting"],
    ["Holiday coverage plan", "Sign up for your preferred rotation slot in the schedule doc.", "link"],
    ["Feedback survey", "Share your thoughts using the 2-minute survey link below.", "link"],
    ["Calendar: Release readiness check", "Final pre-release sign-off meeting with engineering and QA.", "calendar"],
    ["Office supply order", "Add any team supply requests to the shared order form.", "link"],
    ["Parking permit reminder", "Renewal window closes at the end of the month—renew online.", "link"],
    ["Security training reminder", "Annual refresher module is open in the learning portal.", "link"]
  ];

  const timeGroups = [
    { group: "Today", times: ["11:48 AM", "10:42 AM", "9:55 AM", "9:15 AM", "8:30 AM"] },
    { group: "Yesterday", times: ["5:20 PM", "3:45 PM", "1:10 PM", "11:05 AM", "9:00 AM"] },
    { group: "Last week", times: ["Fri", "Fri", "Thu", "Thu", "Wed", "Wed", "Tue", "Tue", "Mon", "Mon"] },
    { group: "Two weeks ago", times: ["Nov 28", "Nov 27", "Nov 26", "Nov 25", "Nov 24", "Nov 23"] },
    { group: "Last month", times: ["Nov 20", "Nov 18", "Nov 15", "Nov 12", "Nov 10", "Nov 8", "Nov 5"] }
  ];

  const meetingSlots = [
    "Thu, Dec 10 • 10:00 AM - 10:45 AM",
    "Fri, Dec 11 • 2:00 PM - 2:30 PM",
    "Mon, Dec 14 • 11:00 AM - 12:00 PM",
    "Tue, Dec 15 • 3:30 PM - 4:15 PM",
    "Wed, Dec 16 • 9:30 AM - 10:00 AM"
  ];

  const emails = [];
  let msgCounter = 1;

  for (let i = 0; i < 55; i++) {
    const sender = senders[i % senders.length];
    const [subject, preview, kind] = topics[i % topics.length];
    const isFocused = i < 38;
    let groupObj = timeGroups[4];
    if (i < 6) groupObj = timeGroups[0];
    else if (i < 13) groupObj = timeGroups[1];
    else if (i < 29) groupObj = timeGroups[2];
    else if (i < 42) groupObj = timeGroups[3];

    const time = groupObj.times[i % groupObj.times.length];
    const suffix = i >= topics.length ? " (#" + (Math.floor(i / topics.length) + 1) + ")" : "";
    const slug = subject.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

    const invite =
      kind === "meeting" || kind === "calendar"
        ? {
            type: kind,
            title: subject.replace(/^(Invitation|Calendar):\s*/i, "") + suffix,
            when: meetingSlots[i % meetingSlots.length],
            location: kind === "meeting" ? "Virtual Team Meeting" : "Conference Room 4B",
            organizer: sender.handle + "@{domain}",
            meetingUrl: kind === "meeting" ? "https://meet.{domain}/" + slug : ""
          }
        : null;

    const links =
      kind === "link" || kind === "meeting"
        ? [
            {
              label: kind === "meeting" ? "View meeting agenda" : "Open shared document",
              url: "https://portal.{domain}/docs/" + slug
            }
          ]
        : [];

    emails.push({
      id: "msg-" + msgCounter++,
      folder: "inbox",
      tab: isFocused ? "focused" : "other",
      group: groupObj.group,
      unread: i < 51,
      important: i === 1 || i === 7 || i === 19,
      hasAttachment: i % 3 === 0,
      avatarColor: sender.color,
      sender: sender.name,
      senderEmail: sender.handle + "@{domain}",
      to: "{userEmail}",
      time,
      subject: subject + suffix,
      preview,
      body:
        "Hi {userName},\n\n" +
        preview +
        "\n\nPlease reply or respond to the invite if you need any updates from my side.\n\nBest,\n" +
        sender.name,
      invite,
      links
    });
  }

  // Sent messages
  for (let i = 0; i < 6; i++) {
    const peer = senders[(i + 2) % senders.length];
    const [subject, preview] = topics[(i + 3) % topics.length];
    const slug = subject.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    emails.push({
      id: "msg-" + msgCounter++,
      folder: "sent",
      tab: "focused",
      group: i < 2 ? "Today" : "Last week",
      unread: false,
      important: false,
      hasAttachment: i % 2 === 0,
      avatarColor: peer.color,
      sender: "{userName}",
      senderEmail: "{userEmail}",
      to: peer.handle + "@{domain}",
      time: i === 0 ? "10:15 AM" : i === 1 ? "Yesterday" : "Thu",
      subject: "Re: " + subject,
      preview: "Thanks " + peer.name.split(" ")[0] + ", " + preview.toLowerCase(),
      body:
        "Hi " +
        peer.name.split(" ")[0] +
        ",\n\nThanks for the note. " +
        preview +
        "\n\nBest,\n{userName}",
      invite: null,
      links: [{ label: "Open reference link", url: "https://portal.{domain}/docs/" + slug }]
    });
  }

  // Drafts
  emails.push(
    {
      id: "msg-" + msgCounter++,
      folder: "drafts",
      tab: "focused",
      group: "Today",
      unread: false,
      important: false,
      hasAttachment: false,
      avatarColor: "#8a75d6",
      sender: "{userName}",
      senderEmail: "{userEmail}",
      to: "operations@{domain}",
      time: "9:40 AM",
      subject: "Draft: Weekly team summary",
      preview: "Quick recap of this week's milestones and upcoming items...",
      body: "Hi team,\n\nQuick recap of this week's milestones and upcoming items...\n\n[Draft]",
      invite: null,
      links: []
    },
    {
      id: "msg-" + msgCounter++,
      folder: "drafts",
      tab: "focused",
      group: "Last week",
      unread: false,
      important: false,
      hasAttachment: false,
      avatarColor: "#4fb3c8",
      sender: "{userName}",
      senderEmail: "{userEmail}",
      to: "alex.rivera@{domain}",
      time: "Wed",
      subject: "Draft: Follow-up questions",
      preview: "A couple quick questions before tomorrow's session...",
      body: "Hi Alex,\n\nA couple quick questions before tomorrow's session...\n\n[Draft]",
      invite: null,
      links: []
    }
  );

  // Archive, Deleted, Conversation History, Junk
  const otherFolders = [
    { folder: "archive", sender: senders[9], subject: "Holiday calendar reminder", body: "Please check the updated holiday calendar on the internal portal.", unread: false },
    { folder: "archive", sender: senders[3], subject: "Q3 wrap-up deck", body: "Sharing the final Q3 presentation slides for reference.", unread: false },
    { folder: "deleted", sender: senders[11], subject: "Badge desk hours", body: "The front badge desk will close early at 3:00 PM this Friday.", unread: false },
    { folder: "deleted", sender: senders[8], subject: "Resolved: Printer maintenance", body: "The 3rd-floor printer maintenance is now complete.", unread: false },
    { folder: "history", sender: senders[0], subject: "Chat transcript: Tuesday sync", body: "Saved conversation notes from Tuesday's quick check-in.", unread: false },
    { folder: "junk", sender: { name: "Digest Bot", handle: "digest", color: "#7e8694" }, subject: "Automated weekly digest", body: "Summary of automated notifications for {userEmail}.", unread: true },
    { folder: "junk", sender: { name: "Alerts Bot", handle: "alerts", color: "#7e8694" }, subject: "Daily portal summary", body: "Automated daily activity summary for {userEmail}.", unread: true }
  ];

  otherFolders.forEach((item, idx) => {
    emails.push({
      id: "msg-" + msgCounter++,
      folder: item.folder,
      tab: "focused",
      group: "Older",
      unread: item.unread,
      important: false,
      hasAttachment: idx % 2 === 0,
      avatarColor: item.sender.color,
      sender: item.sender.name,
      senderEmail: item.sender.handle + "@{domain}",
      to: "{userEmail}",
      time: "Nov " + (25 - idx * 2),
      subject: item.subject,
      preview: item.body,
      body: item.body,
      invite: null,
      links: idx === 0 ? [{ label: "View holiday calendar", url: "https://portal.{domain}/calendar" }] : []
    });
  });

  const calendarEvents = [
    {
      id: "cal-1",
      dayOffset: 0,
      startTime: "9:30 AM",
      endTime: "10:00 AM",
      title: "Morning Standup",
      location: "Virtual Team Meeting",
      recurrence: "Every weekday",
      color: "#3b8ef3",
      organizerName: "Alex Rivera",
      organizerEmail: "alex.rivera@{domain}",
      meetingUrl: "https://meet.{domain}/standup"
    },
    {
      id: "cal-2",
      dayOffset: 0,
      startTime: "11:00 AM",
      endTime: "11:45 AM",
      title: "Weekly Sync & Roadmap Review",
      location: "Conference Room 4B",
      recurrence: "Weekly on Sunday",
      color: "#4fb3c8",
      organizerName: "Priya Patel",
      organizerEmail: "priya.patel@{domain}",
      meetingUrl: "https://meet.{domain}/weekly-sync"
    },
    {
      id: "cal-3",
      dayOffset: 0,
      startTime: "2:30 PM",
      endTime: "3:15 PM",
      title: "Project Milestone Check-in",
      location: "Virtual Team Meeting",
      recurrence: "One-time",
      color: "#8a75d6",
      organizerName: "Jordan Lee",
      organizerEmail: "jordan.lee@{domain}",
      meetingUrl: "https://meet.{domain}/milestone"
    },
    {
      id: "cal-4",
      dayOffset: 1,
      startTime: "10:00 AM",
      endTime: "10:30 AM",
      title: "1:1 with Manager",
      location: "Office 312 / Virtual",
      recurrence: "Weekly on Monday",
      color: "#50a88f",
      organizerName: "Morgan Chen",
      organizerEmail: "morgan.chen@{domain}",
      meetingUrl: "https://meet.{domain}/one-on-one"
    },
    {
      id: "cal-5",
      dayOffset: 1,
      startTime: "1:00 PM",
      endTime: "2:00 PM",
      title: "Q4 Budget & Resource Review",
      location: "Boardroom A",
      recurrence: "Monthly",
      color: "#d96ea7",
      organizerName: "Operations",
      organizerEmail: "operations@{domain}",
      meetingUrl: ""
    },
    {
      id: "cal-6",
      dayOffset: 2,
      startTime: "11:00 AM",
      endTime: "12:00 PM",
      title: "Design Walkthrough",
      location: "Virtual Team Meeting",
      recurrence: "Biweekly on Tuesday",
      color: "#3b8ef3",
      organizerName: "Samira Khan",
      organizerEmail: "samira.khan@{domain}",
      meetingUrl: "https://meet.{domain}/design-walkthrough"
    },
    {
      id: "cal-7",
      dayOffset: 2,
      startTime: "3:30 PM",
      endTime: "4:15 PM",
      title: "Cross-Team Architecture Sync",
      location: "Virtual Team Meeting",
      recurrence: "Weekly on Tuesday",
      color: "#c27c5c",
      organizerName: "Daniel Kim",
      organizerEmail: "daniel.kim@{domain}",
      meetingUrl: "https://meet.{domain}/arch-sync"
    },
    {
      id: "cal-8",
      dayOffset: 3,
      startTime: "12:00 PM",
      endTime: "1:00 PM",
      title: "Team Lunch & Learn",
      location: "Commons Lounge",
      recurrence: "Monthly",
      color: "#68a377",
      organizerName: "HR Team",
      organizerEmail: "hr@{domain}",
      meetingUrl: ""
    },
    {
      id: "cal-9",
      dayOffset: 4,
      startTime: "10:00 AM",
      endTime: "10:45 AM",
      title: "Sprint Planning",
      location: "Virtual Team Meeting",
      recurrence: "Biweekly on Thursday",
      color: "#3b8ef3",
      organizerName: "Taylor Brooks",
      organizerEmail: "taylor.brooks@{domain}",
      meetingUrl: "https://meet.{domain}/sprint-planning"
    },
    {
      id: "cal-10",
      dayOffset: 4,
      startTime: "4:00 PM",
      endTime: "4:30 PM",
      title: "Release Readiness Check",
      location: "Virtual Team Meeting",
      recurrence: "Weekly on Thursday",
      color: "#f25f5c",
      organizerName: "Elena Ortiz",
      organizerEmail: "elena.ortiz@{domain}",
      meetingUrl: "https://meet.{domain}/release-check"
    },
    {
      id: "cal-11",
      dayOffset: 5,
      startTime: "10:30 AM",
      endTime: "11:15 AM",
      title: "All-Hands Briefing",
      location: "Main Auditorium / Stream",
      recurrence: "Monthly",
      color: "#9c7bd1",
      organizerName: "Operations",
      organizerEmail: "operations@{domain}",
      meetingUrl: "https://meet.{domain}/all-hands"
    },
    {
      id: "cal-12",
      dayOffset: 7,
      startTime: "9:30 AM",
      endTime: "10:00 AM",
      title: "Morning Standup",
      location: "Virtual Team Meeting",
      recurrence: "Every weekday",
      color: "#3b8ef3",
      organizerName: "Alex Rivera",
      organizerEmail: "alex.rivera@{domain}",
      meetingUrl: "https://meet.{domain}/standup"
    },
    {
      id: "cal-13",
      dayOffset: 10,
      startTime: "2:00 PM",
      endTime: "3:00 PM",
      title: "Data Workshop Session",
      location: "Training Room 2",
      recurrence: "One-time",
      color: "#4fb3c8",
      organizerName: "Priya Patel",
      organizerEmail: "priya.patel@{domain}",
      meetingUrl: "https://meet.{domain}/workshop"
    },
    {
      id: "cal-14",
      dayOffset: 14,
      startTime: "11:00 AM",
      endTime: "12:00 PM",
      title: "Year-End Wrap-Up",
      location: "Virtual Team Meeting",
      recurrence: "Annual",
      color: "#50a88f",
      organizerName: "Morgan Chen",
      organizerEmail: "morgan.chen@{domain}",
      meetingUrl: "https://meet.{domain}/wrap-up"
    }
  ];

  window.APP_CONFIG = {
    appName: "Dummymail",
    institutionName: "Demo Organization",
    accountName: "Demo User",
    accountEmail: "user@example.com",
    logoUrl: "",
    institutionLogoUrl: "",
    accentColor: "#3b8ef3",
    folders: [
      { id: "inbox", label: "Inbox", favorite: true },
      { id: "sent", label: "Sent", favorite: true },
      { id: "drafts", label: "Drafts", favorite: true },
      { id: "archive", label: "Archive", favorite: false },
      { id: "deleted", label: "Deleted", favorite: false },
      { id: "history", label: "Conversation History", favorite: false },
      { id: "junk", label: "Junk", favorite: false }
    ],
    emails,
    calendarEvents
  };
})();
