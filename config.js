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
    { name: "Facilities", handle: "facilities", color: "#7e8694" },
    { name: "Team Updates via Ops", handle: "updates", color: "#4ea8de" },
    { name: "Events Committee", handle: "events", color: "#e07a9b" }
  ];

  const inboxCatalog = [
    ["Invitation: Weekly sync & roadmap", "I added two timeline items to Thursday's agenda—let me know if anything is missing.", "meeting", true, true],
    ["Re: Updated project schedule", "Thanks for sending the revised dates. Looks solid on my end.", "link", true, false],
    ["Calendar: Q4 planning session", "Calendar invite for our Q4 planning and budget review in Room 4B.", "calendar", true, true],
    ["[Ops] Server maintenance this Sunday", "Routine patching runs 2:00 AM–4:00 AM Sunday. No downtime expected.", "none", false, false],
    ["Quick question on the Q4 deck", "Did you get a chance to check slide 7 numbers before tomorrow's call?", "link", true, false],
    ["Fwd: Client onboarding checklist", "Forwarding the updated checklist from Morgan so everyone has the latest PDF.", "link", false, true],
    ["Invitation: Design review walkthrough", "Join us for a 30-minute walkthrough of the mobile flow updates.", "meeting", true, false],
    ["Action required: Annual security refresher", "Please complete the 15-minute module before Friday at 5:00 PM.", "link", true, true],
    ["Re: Team lunch next Wednesday", "Most people voted for the Mediterranean spot on 4th Street.", "none", false, false],
    ["Calendar: Room 4B strategy sync", "Updated room location for tomorrow's 2:00 PM session.", "calendar", true, false],
    ["Draft notes from sprint retrospective", "Captured the main action items and owner assignments in the shared doc.", "link", false, false],
    ["Reminder: Timesheets due Friday", "Submit your hours in the time portal before end of day Friday.", "link", true, false],
    ["Invitation: Cross-team standup", "Recurring Tuesday/Thursday sync for engineering and operations.", "meeting", true, false],
    ["Updated travel & expense guidelines", "Minor updates to meal per-diem rates effective next month.", "link", false, false],
    ["Package ready at front desk", "Your replacement docking cable arrived and is waiting at reception.", "none", false, false],
    ["Monthly engagement snapshot", "Weekly active usage rose 14% compared to last month—full chart linked.", "link", false, true],
    ["Calendar: Data workshop session", "Reserved your seat for Tuesday afternoon's hands-on workshop.", "calendar", true, false],
    ["Re: Shared milestone tracker", "Added my estimates for Phase 2 and flagged two dependencies.", "link", true, false],
    ["Badge access renewal window", "Annual badge verification opens Monday; confirm via the portal.", "link", false, false],
    ["Invitation: Vendor contract sync", "Quick 30-minute call to walk through the final legal redlines.", "meeting", true, true],
    ["Holiday rotation coverage plan", "Sign up for your preferred on-call slot in the rotation sheet.", "link", true, false],
    ["Two-minute workplace survey", "Share quick feedback on office amenities before Thursday.", "link", false, false],
    ["Calendar: Release readiness check", "Final pre-release sign-off with QA and release engineering.", "calendar", true, false],
    ["December office supply order", "Reply or add items to the sheet if your team needs desk supplies.", "link", false, false],
    ["Parking permit renewal notice", "Permits expire on the 31st—renew online to keep gate access.", "link", true, false],
    ["[Announcements] Winter town hall", "Save the date for our end-of-year town hall and Q&A.", "calendar", false, false],
    ["Re: Database index tuning", "Query latency dropped by half after applying the composite index.", "none", false, false],
    ["Fwd: Updated brand color tokens", "Passing along the latest dark-mode palette specs from design.", "link", true, false],
    ["Invitation: Architecture office hours", "Drop in with any API or schema questions during Thursday office hours.", "meeting", false, false],
    ["Coffee machine maintenance (Floor 3)", "Technician will service the Floor 3 machine tomorrow morning.", "none", false, false],
    ["Re: Interview panel availability", "Can you cover the 1:30 PM technical screen on Wednesday?", "none", true, false],
    ["Quarterly OKR check-in template", "Copy the template doc before next week's leadership review.", "link", false, false],
    ["Calendar: New hire welcome coffee", "Casual welcome coffee for our two new team members on Monday.", "calendar", false, false],
    ["Expense report approved", "Your reimbursement from last week's trip has been approved.", "none", false, false],
    ["Invitation: Documentation cleanup sprint", "Let's spend 45 minutes tidying up outdated onboarding pages.", "meeting", false, false],
    ["Printer toner replaced on Floor 2", "The hallway printer is back online and ready for use.", "none", false, false],
    ["Re: API rate limit questions", "Confirmed the burst cap is 120 requests/min per client key.", "link", true, false],
    ["Year-end PTO reminder", "Remember to submit any remaining December time-off requests early.", "link", false, false],
    ["[Other] Automated build summary", "Nightly checks passed across all 14 modules in 3m 42s.", "link", false, false],
    ["[Digest] Weekly internal bulletin", "Top announcements, upcoming workshops, and policy updates.", "link", true, false],
    ["Receipt: Conference pass confirmation", "Your registration confirmation and receipt are attached below.", "none", false, false],
    ["[Alerts] New shared folder access", "You were granted edit access to 'Q4 Operations Shared'.", "link", false, false],
    ["Newsletter: Engineering notes", "Highlights from this week's tech talks and tooling demos.", "link", false, false],
    ["[Alerts] Password expiry in 21 days", "No immediate action needed; update anytime in account settings.", "link", false, false],
    ["Survey results: Fall offsite", "Thanks to everyone who voted—recap slides are now posted.", "link", false, false],
    ["[Digest] Community volunteer day", "Signups are open for next month's local volunteer afternoon.", "link", true, false],
    ["System notice: VPN client v4.2", "Recommended update available in the self-service app catalog.", "link", false, false],
    ["[Digest] Cafeteria menu this week", "Updated daily specials and allergen notes for the main cafe.", "none", false, false],
    ["Booking confirmed: Room 2C", "Your room reservation for Friday 10:00 AM is confirmed.", "calendar", false, false],
    ["[Alerts] Calendar sync status", "All recurring series synced cleanly with zero conflicts.", "none", false, false],
    ["[Digest] Library & training credits", "Check your remaining annual learning stipend before year-end.", "link", false, false],
    ["Automated backup report", "All workspace snapshots verified successfully overnight.", "none", false, false],
    ["[Other] Alumni panel recording", "Watch the 40-minute panel replay in the internal media hub.", "link", false, false],
    ["[Other] Transit pass reload reminder", "Auto-reload runs on the 1st of each month unless paused.", "none", false, false],
    ["Welcome to the quarterly digest", "Archived summary of October team highlights and launches.", "link", false, false]
  ];

  const timeBuckets = [
    { group: "Today", times: ["11:48 AM", "10:42 AM", "9:55 AM", "9:15 AM", "8:30 AM", "8:04 AM"] },
    { group: "Yesterday", times: ["5:20 PM", "4:12 PM", "2:45 PM", "1:10 PM", "11:05 AM", "9:38 AM", "8:50 AM"] },
    { group: "Last week", times: ["Fri", "Fri", "Fri", "Thu", "Thu", "Wed", "Wed", "Wed", "Tue", "Tue", "Mon", "Mon"] },
    { group: "Two weeks ago", times: ["Nov 28", "Nov 27", "Nov 26", "Nov 25", "Nov 24", "Nov 23", "Nov 22"] },
    { group: "Last month", times: ["Nov 20", "Nov 18", "Nov 16", "Nov 14", "Nov 12", "Nov 10", "Nov 8", "Nov 5", "Nov 3", "Nov 1"] }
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

  inboxCatalog.forEach(([subject, preview, kind, isUnread, isImportant], i) => {
    const sender = senders[i % senders.length];
    const isFocused = i < 38;
    let bucket = timeBuckets[4];
    let time = "";
    if (i < 6) {
      bucket = timeBuckets[0];
      time = bucket.times[i];
    } else if (i < 13) {
      bucket = timeBuckets[1];
      time = bucket.times[i - 6];
    } else if (i < 29) {
      bucket = timeBuckets[2];
      time = bucket.times[(i - 13) % bucket.times.length];
    } else if (i < 42) {
      bucket = timeBuckets[3];
      time = bucket.times[(i - 29) % bucket.times.length];
    } else {
      bucket = timeBuckets[4];
      time = bucket.times[(i - 42) % bucket.times.length];
    }

    const slug = subject.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const invite =
      kind === "meeting" || kind === "calendar"
        ? {
            type: kind,
            title: subject.replace(/^(Invitation|Calendar|\[Announcements\]):\s*/i, ""),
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

    const greeting = i % 3 === 0 ? "Hi {userName}," : i % 3 === 1 ? "Hello," : "Hi all,";
    const signoff = i % 2 === 0 ? "Best,\n" + sender.name : "Thanks,\n" + sender.name;

    emails.push({
      id: "msg-" + msgCounter++,
      folder: "inbox",
      tab: isFocused ? "focused" : "other",
      group: bucket.group,
      unread: isUnread,
      important: isImportant,
      hasAttachment: i % 3 === 0 || kind === "calendar",
      avatarColor: sender.color,
      sender: sender.name,
      senderEmail: sender.handle + "@{domain}",
      to: "{userEmail}",
      time,
      subject,
      preview,
      body: greeting + "\n\n" + preview + "\n\nLet me know if you need anything else from my side.\n\n" + signoff,
      invite,
      links
    });
  });

  // Sent messages (8 realistic outgoing threads)
  const sentSamples = [
    ["Re: Weekly sync & roadmap", "Sounds good—I will cover the rollout milestones first.", "10:15 AM", "Today"],
    ["Re: Quick question on the Q4 deck", "Yes, updated slide 7 with the final numbers this morning.", "Yesterday", "Yesterday"],
    ["Project status update", "Sharing a quick summary of what shipped this week.", "Fri", "Last week"],
    ["Re: Interview panel availability", "I can take the 1:30 PM Wednesday slot.", "Thu", "Last week"],
    ["Fwd: Travel policy update", "Passing along the updated guidelines for your trip next week.", "Wed", "Last week"],
    ["Re: Holiday rotation coverage plan", "Put my name down for the Tuesday morning window.", "Nov 26", "Two weeks ago"],
    ["Thank you & follow-up notes", "Great working with everyone on yesterday's launch.", "Nov 21", "Two weeks ago"],
    ["Re: Budget forecast check-in", "Confirmed—no changes needed on my cost center.", "Nov 15", "Last month"]
  ];
  sentSamples.forEach(([subject, preview, time, group], i) => {
    const peer = senders[(i + 1) % 8];
    const slug = subject.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    emails.push({
      id: "msg-" + msgCounter++,
      folder: "sent",
      tab: "focused",
      group,
      unread: false,
      important: false,
      hasAttachment: i % 3 === 0,
      avatarColor: peer.color,
      sender: "{userName}",
      senderEmail: "{userEmail}",
      to: peer.handle + "@{domain}",
      time,
      subject,
      preview,
      body: "Hi " + peer.name.split(" ")[0] + ",\n\n" + preview + "\n\nBest,\n{userName}",
      invite: null,
      links: i % 2 === 0 ? [{ label: "Open reference link", url: "https://portal.{domain}/docs/" + slug }] : []
    });
  });

  // Drafts (3 realistic drafts)
  [
    ["Draft: Weekly team summary", "Quick recap of this week's milestones and blockers...", "operations@{domain}", "9:40 AM", "Today"],
    ["Draft: Follow-up questions", "Two quick questions before tomorrow's review...", "alex.rivera@{domain}", "Wed", "Last week"],
    ["Draft: Workshop materials", "Attaching the starter dataset and slide outline...", "priya.patel@{domain}", "Nov 24", "Two weeks ago"]
  ].forEach(([subject, preview, to, time, group], i) => {
    emails.push({
      id: "msg-" + msgCounter++,
      folder: "drafts",
      tab: "focused",
      group,
      unread: false,
      important: false,
      hasAttachment: i === 2,
      avatarColor: senders[(i + 4) % 8].color,
      sender: "{userName}",
      senderEmail: "{userEmail}",
      to,
      time,
      subject,
      preview,
      body: preview + "\n\n[Draft]",
      invite: null,
      links: []
    });
  });

  // Archive, Deleted, Conversation History, Junk
  const extraFolders = [
    ["archive", senders[9], "Holiday calendar reminder", "Check the updated holiday schedule on the internal portal.", "Nov 28", false],
    ["archive", senders[3], "Q3 wrap-up presentation", "Final slide deck and Q&A notes from Q3.", "Nov 24", false],
    ["archive", senders[5], "Onboarding welcome packet", "Links to team channels, handbook, and tools.", "Nov 18", false],
    ["archive", senders[1], "Signed project charter", "Keeping a copy of the signed charter for reference.", "Nov 11", false],
    ["archive", senders[6], "October expense summary", "All October receipts have been reconciled.", "Nov 4", false],
    ["deleted", senders[11], "Badge desk early closure", "The front badge desk closed at 3:00 PM Friday.", "Nov 27", false],
    ["deleted", senders[8], "Resolved: Floor 3 printer notice", "Maintenance completed and queue cleared.", "Nov 22", false],
    ["deleted", senders[13], "RSVP reminder: Fall mixer", "Registration closed yesterday afternoon.", "Nov 16", false],
    ["deleted", senders[10], "Old room booking confirmation", "Cancelled reservation for Room 2A.", "Nov 9", false],
    ["history", senders[0], "Chat transcript: Tuesday sync", "Saved notes from Tuesday's quick check-in.", "Yesterday", false],
    ["history", senders[2], "Chat transcript: API schema thread", "Discussion on pagination field names.", "Nov 25", false],
    ["history", senders[4], "Chat transcript: Release checklist", "Confirmed sign-off order with QA.", "Nov 19", false],
    ["junk", { name: "Digest Bot", handle: "digest", color: "#7e8694" }, "Automated weekly digest", "Summary of automated portal notifications for {userEmail}.", "Thu", true],
    ["junk", { name: "Alerts Bot", handle: "alerts", color: "#7e8694" }, "Daily activity summary", "Automated daily activity digest for {userEmail}.", "Tue", true],
    ["junk", { name: "System Mailer", handle: "noreply", color: "#7e8694" }, "Archive cleanup notice", "Automated retention notification for {userEmail}.", "Nov 23", false],
    ["junk", { name: "Survey Bot", handle: "surveys", color: "#7e8694" }, "Reminder: Optional tool feedback", "Automated reminder sent to {userEmail}.", "Nov 14", true]
  ];

  extraFolders.forEach(([folder, sender, subject, body, time, unread], idx) => {
    emails.push({
      id: "msg-" + msgCounter++,
      folder,
      tab: "focused",
      group: time === "Yesterday" ? "Yesterday" : time === "Thu" || time === "Tue" ? "Last week" : "Older",
      unread,
      important: false,
      hasAttachment: idx % 3 === 0,
      avatarColor: sender.color,
      sender: sender.name,
      senderEmail: sender.handle + "@{domain}",
      to: "{userEmail}",
      time,
      subject,
      preview: body,
      body,
      invite: null,
      links: idx % 4 === 0 ? [{ label: "Open portal link", url: "https://portal.{domain}/items/" + (idx + 1) }] : []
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
