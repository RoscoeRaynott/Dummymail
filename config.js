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
    ["Invitation: Weekly Sync & Roadmap Review", "Recurring weekly invite for our Thursday roadmap and milestone sync (Nov–Jan).", "meeting", true, true, { senderIdx: 1, title: "Weekly Sync & Roadmap Review", when: "Weekly • 11:00 AM - 11:45 AM", location: "Conference Room 4B", meetingUrl: "https://meet.{domain}/weekly-sync" }],
    ["Re: Updated project schedule", "Thanks for sending the revised dates. Looks solid on my end.", "link", true, false],
    ["Invitation: Morning Standup (Mon / Wed / Fri)", "Recurring team standup series for November, December, and January.", "meeting", true, true, { senderIdx: 0, title: "Morning Standup", when: "Mon / Wed / Fri • 9:30 AM - 10:00 AM", location: "Virtual Team Meeting", meetingUrl: "https://meet.{domain}/standup" }],
    ["[Ops] Server maintenance Wednesday night", "Routine patching runs 11:00 PM–1:00 AM Wednesday. No daytime impact expected.", "none", false, false],
    ["Quick question on the Q4 deck", "Did you get a chance to check slide 7 numbers before tomorrow's call?", "link", true, false],
    ["Fwd: Client onboarding checklist", "Forwarding the updated checklist from Morgan so everyone has the latest PDF.", "link", false, true],
    ["Invitation: Design Walkthrough", "Biweekly 45-minute walkthrough of the mobile flow and UI updates.", "meeting", true, false, { senderIdx: 5, title: "Design Walkthrough", when: "Biweekly • 1:30 PM - 2:15 PM", location: "Virtual Team Meeting", meetingUrl: "https://meet.{domain}/design-walkthrough" }],
    ["Action required: Annual security refresher", "Please complete the 15-minute module before Friday at 5:00 PM.", "link", true, true],
    ["Re: Team lunch next Wednesday", "Most people voted for the Mediterranean spot on 4th Street.", "none", false, false],
    ["Calendar: Monthly Budget & Resource Review", "Monthly series scheduled in Boardroom A across Nov, Dec, and Jan.", "calendar", true, false, { senderIdx: 10, title: "Monthly Budget & Resource Review", when: "Monthly • 1:00 PM - 2:00 PM", location: "Boardroom A", meetingUrl: "" }],
    ["Draft notes from sprint retrospective", "Captured the main action items and owner assignments in the shared doc.", "link", false, false],
    ["Reminder: Timesheets due Friday", "Submit your hours in the time portal before end of day Friday.", "link", true, false],
    ["Invitation: Sprint Planning", "Biweekly sprint planning series for engineering and product teams.", "meeting", true, false, { senderIdx: 4, title: "Sprint Planning", when: "Biweekly • 10:00 AM - 11:00 AM", location: "Virtual Team Meeting", meetingUrl: "https://meet.{domain}/sprint-planning" }],
    ["Updated travel & expense guidelines", "Minor updates to meal per-diem rates effective next month.", "link", false, false],
    ["Package ready at front desk", "Your replacement docking cable arrived and is waiting at reception.", "none", false, false],
    ["Monthly engagement snapshot", "Weekly active usage rose 14% compared to last month—full chart linked.", "link", false, true],
    ["Calendar: Team Lunch & Learn", "Monthly lunch & learn series in the Commons Lounge (Nov–Jan).", "calendar", true, false, { senderIdx: 9, title: "Team Lunch & Learn", when: "Monthly • 12:00 PM - 1:00 PM", location: "Commons Lounge", meetingUrl: "" }],
    ["Re: Shared milestone tracker", "Added my estimates for Phase 2 and flagged two dependencies.", "link", true, false],
    ["Badge access renewal window", "Annual badge verification opens Monday; confirm via the portal.", "link", false, false],
    ["Invitation: Cross-Team Architecture Sync", "Weekly technical architecture sync across platform teams.", "meeting", true, true, { senderIdx: 6, title: "Cross-Team Architecture Sync", when: "Weekly • 3:30 PM - 4:15 PM", location: "Virtual Team Meeting", meetingUrl: "https://meet.{domain}/arch-sync" }],
    ["Holiday rotation coverage plan", "Sign up for your preferred on-call slot in the rotation sheet.", "link", true, false],
    ["Two-minute workplace survey", "Share quick feedback on office amenities before Thursday.", "link", false, false],
    ["Invitation: Release Readiness Check", "Weekly pre-release sign-off with QA and release engineering.", "meeting", true, false, { senderIdx: 7, title: "Release Readiness Check", when: "Weekly • 4:00 PM - 4:30 PM", location: "Virtual Team Meeting", meetingUrl: "https://meet.{domain}/release-check" }],
    ["December office supply order", "Reply or add items to the sheet if your team needs desk supplies.", "link", false, false],
    ["Parking permit renewal notice", "Permits expire on the 31st—renew online to keep gate access.", "link", true, false],
    ["Invitation: All-Hands Briefing", "Monthly company all-hands briefing series (Nov, Dec, and Jan).", "meeting", false, false, { senderIdx: 10, title: "All-Hands Briefing", when: "Monthly • 11:00 AM - 12:00 PM", location: "Main Auditorium / Stream", meetingUrl: "https://meet.{domain}/all-hands" }],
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
    { group: "Two weeks ago", times: ["Nov 27", "Nov 26", "Nov 25", "Nov 24", "Nov 23", "Nov 20", "Nov 19"] },
    { group: "Last month", times: ["Nov 18", "Nov 17", "Nov 16", "Nov 13", "Nov 12", "Nov 11", "Nov 10", "Nov 9", "Nov 6", "Nov 4"] }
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

  inboxCatalog.forEach(([subject, preview, kind, isUnread, isImportant, customInvite], i) => {
    const sender =
      customInvite && customInvite.senderIdx !== undefined
        ? senders[customInvite.senderIdx]
        : senders[i % senders.length];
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
    let displaySender = sender.name;
    let onBehalfOf = "";
    let toSummary = "{userEmail}";
    let toFull = "{userEmail}";
    let ccFull = "";

    if (i % 5 === 1) {
      const groupList = i % 2 === 1 ? "Eng-all" : "Team-updates";
      const listHandle = groupList.toLowerCase();
      displaySender = sender.name + " via " + groupList;
      toSummary = listHandle + "@{domain}";
      toFull = listHandle + "@{domain} (includes {userEmail})";
    } else if (i % 7 === 2) {
      onBehalfOf = "Operations <operations@{domain}>";
      toSummary = "me, Alex, Priya +3";
      toFull =
        "{userEmail}, alex.rivera@{domain}, priya.patel@{domain}, morgan.chen@{domain}, daniel.kim@{domain}, elena.ortiz@{domain}";
      ccFull = "leads@{domain}";
    } else if (i % 4 === 3) {
      toSummary = "me, " + senders[(i + 1) % 8].name.split(" ")[0] + ", +2 others";
      toFull =
        "{userEmail}, " +
        senders[(i + 1) % 8].handle +
        "@{domain}, " +
        senders[(i + 2) % 8].handle +
        "@{domain}, " +
        senders[(i + 3) % 8].handle +
        "@{domain}";
    }

    const invite =
      kind === "meeting" || kind === "calendar"
        ? {
            type: kind,
            title: customInvite
              ? customInvite.title
              : subject.replace(/^(Invitation|Calendar|\[Announcements\]):\s*/i, ""),
            when: customInvite ? customInvite.when : meetingSlots[i % meetingSlots.length],
            location: customInvite
              ? customInvite.location
              : kind === "meeting"
              ? "Virtual Team Meeting"
              : "Conference Room 4B",
            organizer: sender.handle + "@{domain}",
            meetingUrl: customInvite
              ? customInvite.meetingUrl
              : kind === "meeting"
              ? "https://meet.{domain}/" + slug
              : ""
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
      sender: displaySender,
      senderEmail: sender.handle + "@{domain}",
      onBehalfOf,
      to: toSummary,
      toFull,
      cc: ccFull,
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
    ["Thank you & follow-up notes", "Great working with everyone on yesterday's launch.", "Nov 20", "Two weeks ago"],
    ["Re: Budget forecast check-in", "Confirmed—no changes needed on my cost center.", "Nov 13", "Last month"]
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
    ["archive", senders[9], "Holiday calendar reminder", "Check the updated holiday schedule on the internal portal.", "Nov 27", false],
    ["archive", senders[3], "Q3 wrap-up presentation", "Final slide deck and Q&A notes from Q3.", "Nov 24", false],
    ["archive", senders[5], "Onboarding welcome packet", "Links to team channels, handbook, and tools.", "Nov 18", false],
    ["archive", senders[1], "Signed project charter", "Keeping a copy of the signed charter for reference.", "Nov 11", false],
    ["archive", senders[6], "October expense summary", "All October receipts have been reconciled.", "Nov 4", false],
    ["deleted", senders[11], "Badge desk early closure", "The front badge desk closed at 3:00 PM Friday.", "Nov 27", false],
    ["deleted", senders[8], "Resolved: Floor 3 printer notice", "Maintenance completed and queue cleared.", "Nov 20", false],
    ["deleted", senders[13], "RSVP reminder: Fall mixer", "Registration closed yesterday afternoon.", "Nov 16", false],
    ["deleted", senders[10], "Old room booking confirmation", "Cancelled reservation for Room 2A.", "Nov 9", false],
    ["history", senders[0], "Chat transcript: Tuesday sync", "Saved notes from Tuesday's quick check-in.", "Yesterday", false],
    ["history", senders[2], "Chat transcript: API schema thread", "Discussion on pagination field names.", "Nov 25", false],
    ["history", senders[4], "Chat transcript: Release checklist", "Confirmed sign-off order with QA.", "Nov 19", false],
    ["junk", { name: "Digest Bot", handle: "digest", color: "#7e8694" }, "Automated weekly digest", "Summary of automated portal notifications for {userEmail}.", "Thu", true],
    ["junk", { name: "Alerts Bot", handle: "alerts", color: "#7e8694" }, "Daily activity summary", "Automated daily activity digest for {userEmail}.", "Tue", true],
    ["junk", { name: "System Mailer", handle: "noreply", color: "#7e8694" }, "Archive cleanup notice", "Automated retention notification for {userEmail}.", "Nov 23", false],
    ["junk", { name: "Survey Bot", handle: "surveys", color: "#7e8694" }, "Reminder: Optional tool feedback", "Automated reminder sent to {userEmail}.", "Nov 13", true]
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
      onBehalfOf: "",
      to: "{userEmail}",
      toFull: "{userEmail}",
      cc: "",
      time,
      subject,
      preview: body,
      body,
      invite: null,
      links: idx % 4 === 0 ? [{ label: "Open portal link", url: "https://portal.{domain}/items/" + (idx + 1) }] : []
    });
  });

  const calSeries = [
    {
      title: "Morning Standup",
      startTime: "9:30 AM",
      endTime: "10:00 AM",
      location: "Virtual Team Meeting",
      recurrence: "Mon / Wed / Fri",
      color: "#3b8ef3",
      organizer: senders[0],
      meetingUrl: "https://meet.{domain}/standup"
    },
    {
      title: "Weekly Sync & Roadmap Review",
      startTime: "11:00 AM",
      endTime: "11:45 AM",
      location: "Conference Room 4B",
      recurrence: "Weekly",
      color: "#4fb3c8",
      organizer: senders[1],
      meetingUrl: "https://meet.{domain}/weekly-sync"
    },
    {
      title: "1:1 with Manager",
      startTime: "10:00 AM",
      endTime: "10:30 AM",
      location: "Office 312 / Virtual",
      recurrence: "Weekly",
      color: "#50a88f",
      organizer: senders[3],
      meetingUrl: "https://meet.{domain}/one-on-one"
    },
    {
      title: "Design Walkthrough",
      startTime: "1:30 PM",
      endTime: "2:15 PM",
      location: "Virtual Team Meeting",
      recurrence: "Biweekly",
      color: "#8a75d6",
      organizer: senders[5],
      meetingUrl: "https://meet.{domain}/design-walkthrough"
    },
    {
      title: "Cross-Team Architecture Sync",
      startTime: "3:30 PM",
      endTime: "4:15 PM",
      location: "Virtual Team Meeting",
      recurrence: "Weekly",
      color: "#c27c5c",
      organizer: senders[6],
      meetingUrl: "https://meet.{domain}/arch-sync"
    },
    {
      title: "Sprint Planning",
      startTime: "10:00 AM",
      endTime: "11:00 AM",
      location: "Virtual Team Meeting",
      recurrence: "Biweekly",
      color: "#3b8ef3",
      organizer: senders[4],
      meetingUrl: "https://meet.{domain}/sprint-planning"
    },
    {
      title: "Release Readiness Check",
      startTime: "4:00 PM",
      endTime: "4:30 PM",
      location: "Virtual Team Meeting",
      recurrence: "Weekly",
      color: "#f25f5c",
      organizer: senders[7],
      meetingUrl: "https://meet.{domain}/release-check"
    },
    {
      title: "Monthly Budget & Resource Review",
      startTime: "1:00 PM",
      endTime: "2:00 PM",
      location: "Boardroom A",
      recurrence: "Monthly",
      color: "#d96ea7",
      organizer: senders[10],
      meetingUrl: ""
    },
    {
      title: "All-Hands Briefing",
      startTime: "11:00 AM",
      endTime: "12:00 PM",
      location: "Main Auditorium / Stream",
      recurrence: "Monthly",
      color: "#9c7bd1",
      organizer: senders[10],
      meetingUrl: "https://meet.{domain}/all-hands"
    },
    {
      title: "Team Lunch & Learn",
      startTime: "12:00 PM",
      endTime: "1:00 PM",
      location: "Commons Lounge",
      recurrence: "Monthly",
      color: "#68a377",
      organizer: senders[9],
      meetingUrl: ""
    }
  ];

  const calendarEvents = [];
  let calCounter = 1;
  // Cover ~8 weeks backward (Nov) through ~8 weeks forward (Jan) on weekdays only
  for (let w = -25; w <= 39; w++) {
    if (Math.abs(w) % 2 === 0) {
      const s = calSeries[0];
      calendarEvents.push({
        id: "cal-" + calCounter++,
        workdayOffset: w,
        startTime: s.startTime,
        endTime: s.endTime,
        title: s.title,
        location: s.location,
        recurrence: s.recurrence,
        color: s.color,
        organizerName: s.organizer.name,
        organizerEmail: s.organizer.handle + "@{domain}",
        meetingUrl: s.meetingUrl
      });
    }
    const mod5 = ((w % 5) + 5) % 5;
    if (mod5 === 0) {
      const s = calSeries[1];
      calendarEvents.push({
        id: "cal-" + calCounter++,
        workdayOffset: w,
        startTime: s.startTime,
        endTime: s.endTime,
        title: s.title,
        location: s.location,
        recurrence: s.recurrence,
        color: s.color,
        organizerName: s.organizer.name,
        organizerEmail: s.organizer.handle + "@{domain}",
        meetingUrl: s.meetingUrl
      });
    } else if (mod5 === 1) {
      const s = calSeries[2];
      calendarEvents.push({
        id: "cal-" + calCounter++,
        workdayOffset: w,
        startTime: s.startTime,
        endTime: s.endTime,
        title: s.title,
        location: s.location,
        recurrence: s.recurrence,
        color: s.color,
        organizerName: s.organizer.name,
        organizerEmail: s.organizer.handle + "@{domain}",
        meetingUrl: s.meetingUrl
      });
    } else if (mod5 === 2) {
      const s = Math.abs(w) % 10 < 5 ? calSeries[3] : calSeries[4];
      calendarEvents.push({
        id: "cal-" + calCounter++,
        workdayOffset: w,
        startTime: s.startTime,
        endTime: s.endTime,
        title: s.title,
        location: s.location,
        recurrence: s.recurrence,
        color: s.color,
        organizerName: s.organizer.name,
        organizerEmail: s.organizer.handle + "@{domain}",
        meetingUrl: s.meetingUrl
      });
    } else if (mod5 === 3) {
      const s = Math.abs(w) % 10 < 5 ? calSeries[5] : calSeries[9];
      calendarEvents.push({
        id: "cal-" + calCounter++,
        workdayOffset: w,
        startTime: s.startTime,
        endTime: s.endTime,
        title: s.title,
        location: s.location,
        recurrence: s.recurrence,
        color: s.color,
        organizerName: s.organizer.name,
        organizerEmail: s.organizer.handle + "@{domain}",
        meetingUrl: s.meetingUrl
      });
    } else if (mod5 === 4) {
      const s = calSeries[6];
      calendarEvents.push({
        id: "cal-" + calCounter++,
        workdayOffset: w,
        startTime: s.startTime,
        endTime: s.endTime,
        title: s.title,
        location: s.location,
        recurrence: s.recurrence,
        color: s.color,
        organizerName: s.organizer.name,
        organizerEmail: s.organizer.handle + "@{domain}",
        meetingUrl: s.meetingUrl
      });
    }
    if (w === -18 || w === 2 || w === 22) {
      const s = calSeries[7];
      calendarEvents.push({
        id: "cal-" + calCounter++,
        workdayOffset: w,
        startTime: s.startTime,
        endTime: s.endTime,
        title: s.title,
        location: s.location,
        recurrence: s.recurrence,
        color: s.color,
        organizerName: s.organizer.name,
        organizerEmail: s.organizer.handle + "@{domain}",
        meetingUrl: s.meetingUrl
      });
    }
    if (w === -12 || w === 8 || w === 28) {
      const s = calSeries[8];
      calendarEvents.push({
        id: "cal-" + calCounter++,
        workdayOffset: w,
        startTime: s.startTime,
        endTime: s.endTime,
        title: s.title,
        location: s.location,
        recurrence: s.recurrence,
        color: s.color,
        organizerName: s.organizer.name,
        organizerEmail: s.organizer.handle + "@{domain}",
        meetingUrl: s.meetingUrl
      });
    }
  }

  const dailyTemplates = [
    ["Invitation: Mid-week project sync", "Quick 30-minute sync to review open action items and blockers.", "meeting", "focused", true],
    ["Quick question about tomorrow's handoff", "Could you confirm whether the updated summary is ready to share?", "ask", "focused", false],
    ["[Ops] Weekly facilities & desk update", "Updated room booking guidelines and building hours for this week.", "general", "other", false],
    ["Can you take a look at the draft slides?", "Added two new charts on slides 4 and 5—let me know your thoughts.", "ask", "focused", false],
    ["Invitation: Product & engineering check-in", "Biweekly alignment call to walk through upcoming milestones.", "meeting", "focused", true],
    ["Reminder: Submit weekly status notes", "Please drop your bullet points in the shared status doc by 4:00 PM.", "general", "focused", false],
    ["Availability for a quick 15-min call?", "Are you free around 2:00 PM today or tomorrow morning to sync?", "ask", "focused", false],
    ["[Digest] Morning team announcements", "Today's highlights, upcoming workshops, and shared resource links.", "general", "other", false],
    ["Invitation: Q1 roadmap kickoff prep", "Pre-read and agenda for our upcoming planning discussion.", "meeting", "focused", false],
    ["Follow-up: Document sign-off needed", "Could you approve the updated onboarding doc when you have a minute?", "ask", "focused", true],
    ["Updated shared budget workbook", "Refreshed the Q4 actuals tab with yesterday's numbers.", "general", "focused", false],
    ["[Alerts] Weekly workspace summary", "Summary of shared folder updates and recent document activity.", "general", "other", false],
    ["Invitation: Design & UX feedback session", "Walkthrough of the latest mobile screen mockups and flow tweaks.", "meeting", "focused", false],
    ["Quick check on client timeline", "Are we still targeting Friday afternoon for sending the final pack?", "ask", "focused", false],
    ["New training session dates posted", "Added three optional afternoon workshops to the internal calendar.", "general", "focused", false],
    ["Invitation: Cross-team architecture review", "Open office hours to discuss integration details and timelines.", "meeting", "focused", false],
    ["Question regarding travel reimbursement", "Should I attach the itemized hotel receipt to the same expense form?", "ask", "focused", false],
    ["[Ops] Updated holiday office schedule", "Reminder of adjusted reception hours later this month.", "general", "other", false]
  ];

  const dailyCafeteriaMenus = [
    ["Today's Cafeteria Menu: Mediterranean Grain Bowl & Herb Chicken", "Hot bar: Herb-roasted chicken, lemon quinoa, roasted veggies. Soup: Tomato basil.", "Main Dining Hall open 7:30 AM–2:30 PM. Grill special: turkey avocado melt."],
    ["Today's Cafeteria Menu: Teriyaki Salmon & Sesame Noodles", "Hot bar: Glazed salmon, stir-fry bok choy, steamed jasmine rice. Soup: Miso tofu.", "Main Dining Hall open 7:30 AM–2:30 PM. Salad bar: crispy sesame ginger."],
    ["Today's Cafeteria Menu: Southwest Tacos & Black Bean Soup", "Hot bar: Grilled fajita chicken, charred peppers, cilantro rice. Soup: Black bean tortilla.", "Main Dining Hall open 7:30 AM–2:30 PM. Dessert counter: cinnamon churro bites."],
    ["Today's Cafeteria Menu: Baked Ziti & Garlic Focaccia", "Hot bar: Three-cheese baked ziti, roasted zucchini, Caesar salad. Soup: Minestrone.", "Main Dining Hall open 7:30 AM–2:30 PM. Deli special: caprese panini."],
    ["Today's Cafeteria Menu: Crispy Fish Sandwich & Chowder", "Hot bar: Crispy cod fillet, herb fries, garden slaw. Soup: New England corn chowder.", "Main Dining Hall open 7:30 AM–2:30 PM. Coffee bar: seasonal spiced latte."]
  ];

  window.APP_CONFIG = {
    appName: "Dummymail",
    institutionName: "Demo Organization",
    accountName: "Demo User",
    accountEmail: "user@example.com",
    logoUrl: "",
    institutionLogoUrl: "",
    accentColor: "#3b8ef3",
    dailyStartDate: "2026-12-06",
    dailySenders: senders,
    dailyTemplates,
    dailyCafeteriaMenus,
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
