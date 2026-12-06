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
    ["Weekly sync agenda", "I added two items to the agenda for Thursday morning."],
    ["Updated project schedule", "Sharing the latest milestone dates for next week."],
    ["Q4 planning notes", "Please review the attached summary before Friday."],
    ["Quarterly budget check-in", "Can you confirm the updated forecast numbers?"],
    ["Team lunch poll", "Vote on the spot for next Wednesday's team lunch."],
    ["Document review request", "Could you take a quick look at section 3 today?"],
    ["New onboarding checklist", "We updated the onboarding steps for new hires."],
    ["Conference room change", "Tomorrow's 2 PM review moved to Room 4B."],
    ["Sprint retrospective notes", "Here are the action items we agreed on yesterday."],
    ["Reminder: timesheets due", "Please submit your hours before 5:00 PM Friday."],
    ["Design feedback", "Left a few comments on the latest layout draft."],
    ["Travel policy update", "Minor updates to meal and lodging guidelines."],
    ["Equipment pickup notice", "Your replacement adapter is ready at the front desk."],
    ["Monthly metrics snapshot", "Traffic and completion rates are both up this month."],
    ["Workshop registration open", "Seats are open for next Tuesday's data workshop."],
    ["Follow-up from standup", "Sharing the link to the shared tracking sheet."],
    ["Badge access renewal", "Annual badge verification starts next Monday."],
    ["Vendor contract renewal", "Legal sent over the redlined copy for review."],
    ["Holiday coverage plan", "Let's finalize who is on rotation next week."],
    ["Feedback survey", "Takes two minutes—share your thoughts by Thursday."],
    ["Release readiness check", "All sign-offs are complete except final QA notes."],
    ["Office supply order", "Let me know if your team needs anything added."],
    ["Parking permit reminder", "Renewal window closes at the end of the month."],
    ["Security training reminder", "Annual refresher module is open in the portal."]
  ];

  const timeGroups = [
    { group: "Today", times: ["11:48 AM", "10:42 AM", "9:55 AM", "9:15 AM", "8:30 AM"] },
    { group: "Yesterday", times: ["5:20 PM", "3:45 PM", "1:10 PM", "11:05 AM", "9:00 AM"] },
    { group: "Last week", times: ["Fri", "Fri", "Thu", "Thu", "Wed", "Wed", "Tue", "Tue", "Mon", "Mon"] },
    { group: "Two weeks ago", times: ["Nov 28", "Nov 27", "Nov 26", "Nov 25", "Nov 24", "Nov 23"] },
    { group: "Last month", times: ["Nov 20", "Nov 18", "Nov 15", "Nov 12", "Nov 10", "Nov 8", "Nov 5"] }
  ];

  const emails = [];
  let msgCounter = 1;

  // 55 Inbox messages (38 Focused, 17 Other) for realistic scrolling
  for (let i = 0; i < 55; i++) {
    const sender = senders[i % senders.length];
    const [subject, preview] = topics[i % topics.length];
    const isFocused = i < 38;
    let groupObj = timeGroups[4];
    if (i < 6) groupObj = timeGroups[0];
    else if (i < 13) groupObj = timeGroups[1];
    else if (i < 29) groupObj = timeGroups[2];
    else if (i < 42) groupObj = timeGroups[3];

    const time = groupObj.times[i % groupObj.times.length];
    const suffix = i >= topics.length ? " (#" + (Math.floor(i / topics.length) + 1) + ")" : "";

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
        "\n\nPlease reply if you have any questions or need any updates from my side.\n\nBest,\n" +
        sender.name
    });
  }

  // Sent messages
  for (let i = 0; i < 6; i++) {
    const peer = senders[(i + 2) % senders.length];
    const [subject, preview] = topics[(i + 3) % topics.length];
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
        "\n\nBest,\n{userName}"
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
      body: "Hi team,\n\nQuick recap of this week's milestones and upcoming items...\n\n[Draft]"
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
      body: "Hi Alex,\n\nA couple quick questions before tomorrow's session...\n\n[Draft]"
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
      body: item.body
    });
  });

  window.APP_CONFIG = {
    appName: "Dummymail",
    institutionName: "Demo Organization",
    accountName: "Demo User",
    accountEmail: "user@example.com",
    // Main app / personal logo (e.g. "./logo.png") or leave empty for default icon.
    logoUrl: "",
    // Institution logo shown next to Inbox and on the drawer rail (e.g. "./institution.png").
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
    emails
  };
})();
