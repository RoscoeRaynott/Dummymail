(function () {
  const STORAGE_KEY = "dummymail_custom_overrides_v1";
  const DEFAULT_ICON_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>';
  const DEFAULT_ORG_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 8v2h20V8L12 3zm-7 9v7H3v2h18v-2h-2v-7h-2v7h-3v-7h-4v7H7v-7H5z"/></svg>';
  const PAPERCLIP_SVG =
    '<svg class="flag-attach" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 6v11.5a4 4 0 0 1-8 0V5a2.5 2.5 0 0 1 5 0v10.5a1 1 0 0 1-2 0V6H10v9.5a2.5 2.5 0 0 0 5 0V5a4 4 0 0 0-8 0v12.5a5.5 5.5 0 0 0 11 0V6h-1.5z"/></svg>';

  const FOLDER_ICONS = {
    inbox: '<svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5v-3h3.56c.69 1.19 1.97 2 3.44 2s2.75-.81 3.44-2H19v3zm0-5h-4.99c0 1.1-.9 2-2 2s-2-.9-2-2H5V5h14v9z"/></svg>',
    sent: '<svg viewBox="0 0 24 24"><path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"/></svg>',
    drafts: '<svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
    archive: '<svg viewBox="0 0 24 24"><path d="M20.54 5.23 19.15 3.55C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM6.24 5h11.52l.81.97H5.44l.8-.97zM5 19V8h14v11H5zm8.45-9h-2.9v3H8l4 4 4-4h-2.55v-3z"/></svg>',
    deleted: '<svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
    history: '<svg viewBox="0 0 24 24"><path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z"/></svg>',
    junk: '<svg viewBox="0 0 24 24"><path d="M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10zm-8-1c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-1-5h2V9h-2v3z"/></svg>'
  };

  const baseConfig = window.APP_CONFIG || {};
  let customOverrides = loadOverrides();
  const readStateOverrides = {};
  const folderOverrides = {};
  const tabOverrides = {};
  const flagOverrides = {};
  const rsvpOverrides = {};
  const todayMidnight = new Date();
  todayMidnight.setHours(0, 0, 0, 0);

  let state = {
    activeFolder: "inbox",
    activeTab: "focused",
    unreadOnly: false,
    activeBottomView: "mail",
    searchQuery: "",
    selectedEmailId: null,
    showDetailHeaders: false,
    selectionMode: false,
    selectedIds: new Set(),
    pendingLogoUrl: null,
    pendingInstLogoUrl: null,
    calViewYear: todayMidnight.getFullYear(),
    calViewMonth: todayMidnight.getMonth(),
    calSelectedDateKey: toDateKey(todayMidnight)
  };

  const els = {
    topBar: document.getElementById("top-bar"),
    headerFolderTitle: document.getElementById("header-folder-title"),
    selectionHeader: document.getElementById("selection-header"),
    selCloseBtn: document.getElementById("sel-close-btn"),
    selCountLabel: document.getElementById("sel-count-label"),
    selAllBtn: document.getElementById("sel-all-btn"),
    selAllLabel: document.getElementById("sel-all-label"),
    selectionBar: document.getElementById("selection-bar"),
    selFlagBtn: document.getElementById("sel-flag-btn"),
    selReadBtn: document.getElementById("sel-read-btn"),
    selMoveBtn: document.getElementById("sel-move-btn"),
    selDeleteBtn: document.getElementById("sel-delete-btn"),
    selArchiveBtn: document.getElementById("sel-archive-btn"),
    selTabBtn: document.getElementById("sel-tab-btn"),
    selMoreBtn: document.getElementById("sel-more-btn"),
    bottomNav: document.querySelector(".bottom-nav"),
    moveModal: document.getElementById("move-modal"),
    moveCloseBtn: document.getElementById("move-close-btn"),
    moveFolderList: document.getElementById("move-folder-list"),
    headerLogo: document.getElementById("header-logo"),
    notifBtn: document.getElementById("notif-btn"),
    searchBar: document.getElementById("search-bar"),
    searchInput: document.getElementById("search-input"),
    searchToggleBtn: document.getElementById("search-toggle-btn"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    filterStrip: document.getElementById("filter-strip"),
    inboxTabsWrap: document.getElementById("inbox-tabs"),
    segTabs: Array.from(document.querySelectorAll(".seg-tab")),
    filterToggleBtn: document.getElementById("filter-toggle-btn"),
    listView: document.getElementById("list-view"),
    emailGroups: document.getElementById("email-groups"),
    emptyState: document.getElementById("empty-state"),
    emptyIcon: document.getElementById("empty-icon"),
    emptyTitle: document.getElementById("empty-title"),
    emptyDesc: document.getElementById("empty-desc"),
    calendarView: document.getElementById("calendar-view"),
    calPrevBtn: document.getElementById("cal-prev-btn"),
    calNextBtn: document.getElementById("cal-next-btn"),
    calMonthLabel: document.getElementById("cal-month-label"),
    calTodayBtn: document.getElementById("cal-today-btn"),
    calGrid: document.getElementById("cal-grid"),
    calAgendaTitle: document.getElementById("cal-agenda-title"),
    calAccountLabel: document.getElementById("cal-account-label"),
    calAgendaList: document.getElementById("cal-agenda-list"),
    eventModal: document.getElementById("event-modal"),
    eventModalTitle: document.getElementById("event-modal-title"),
    eventModalBody: document.getElementById("event-modal-body"),
    eventCloseBtn: document.getElementById("event-close-btn"),
    detailView: document.getElementById("detail-view"),
    detailBackBtn: document.getElementById("detail-back-btn"),
    detailUnreadBtn: document.getElementById("detail-unread-btn"),
    detailDeleteBtn: document.getElementById("detail-delete-btn"),
    detailSubject: document.getElementById("detail-subject"),
    detailAvatar: document.getElementById("detail-avatar"),
    detailSender: document.getElementById("detail-sender"),
    detailTime: document.getElementById("detail-time"),
    detailRecipient: document.getElementById("detail-recipient"),
    detailHeadersToggle: document.getElementById("detail-headers-toggle"),
    detailHeadersCard: document.getElementById("detail-headers-card"),
    detailContent: document.getElementById("detail-content"),
    detailInvite: document.getElementById("detail-invite"),
    detailLinks: document.getElementById("detail-links"),
    drawer: document.getElementById("drawer"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    railAvatarText: document.getElementById("rail-avatar-text"),
    railLogoWrap: document.getElementById("rail-logo-wrap"),
    railUserBtn: document.getElementById("rail-user-btn"),
    railLogoBtn: document.getElementById("rail-logo-btn"),
    railAddBtn: document.getElementById("rail-add-btn"),
    railHomeBtn: document.getElementById("rail-home-btn"),
    drawerAppName: document.getElementById("drawer-app-name"),
    drawerEmail: document.getElementById("drawer-email"),
    drawerEditBtn: document.getElementById("drawer-edit-btn"),
    favoritesList: document.getElementById("favorites-list"),
    folderList: document.getElementById("folder-list"),
    menuBtn: document.getElementById("menu-btn"),
    navMailBtn: document.getElementById("nav-mail-btn"),
    navCalendarBtn: document.getElementById("nav-calendar-btn"),
    navCustomizeBtn: document.getElementById("nav-customize-btn"),
    customizeModal: document.getElementById("customize-modal"),
    customizeCloseBtn: document.getElementById("customize-close-btn"),
    customizeForm: document.getElementById("customize-form"),
    inputAppName: document.getElementById("input-app-name"),
    inputInstitutionName: document.getElementById("input-institution-name"),
    inputAccountName: document.getElementById("input-account-name"),
    inputAccountEmail: document.getElementById("input-account-email"),
    inputLogoFile: document.getElementById("input-logo-file"),
    modalLogoPreview: document.getElementById("modal-logo-preview"),
    clearLogoBtn: document.getElementById("clear-logo-btn"),
    inputInstLogoFile: document.getElementById("input-inst-logo-file"),
    modalInstLogoPreview: document.getElementById("modal-inst-logo-preview"),
    clearInstLogoBtn: document.getElementById("clear-inst-logo-btn"),
    resetConfigBtn: document.getElementById("reset-config-btn"),
    copyConfigBtn: document.getElementById("copy-config-btn"),
    composeBtn: document.getElementById("compose-btn"),
    composeModal: document.getElementById("compose-modal"),
    composeCloseBtn: document.getElementById("compose-close-btn"),
    composeDismissBtn: document.getElementById("compose-dismiss-btn"),
    composeAttachBtn: document.getElementById("compose-attach-btn"),
    composeSendBtn: document.getElementById("compose-send-btn"),
    composeFormatBtn: document.getElementById("compose-format-btn"),
    composeCalendarBtn: document.getElementById("compose-calendar-btn"),
    composeOrgLogo: document.getElementById("compose-org-logo"),
    composeFromSubtitle: document.getElementById("compose-from-subtitle"),
    composeTo: document.getElementById("compose-to"),
    composeSubject: document.getElementById("compose-subject"),
    composeBody: document.getElementById("compose-body"),
    toast: document.getElementById("toast")
  };

  function loadOverrides() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveOverrides(next) {
    customOverrides = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage limits in private browsing.
    }
  }

  function getEmailDomain(email) {
    const raw = String(email || "").trim();
    const atIndex = raw.lastIndexOf("@");
    if (atIndex === -1) return "example.com";
    const domain = raw.slice(atIndex + 1).trim();
    return domain || "example.com";
  }

  function toDateKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function addDays(baseDate, offset) {
    const copy = new Date(baseDate.getTime());
    copy.setDate(copy.getDate() + offset);
    return copy;
  }

  function addWorkdays(baseDate, workdayOffset) {
    const cursor = new Date(baseDate.getTime());
    const offset = Number(workdayOffset || 0);
    if (offset >= 0) {
      while (cursor.getDay() === 0 || cursor.getDay() === 6) {
        cursor.setDate(cursor.getDate() + 1);
      }
      let remaining = offset;
      while (remaining > 0) {
        cursor.setDate(cursor.getDate() + 1);
        if (cursor.getDay() !== 0 && cursor.getDay() !== 6) {
          remaining -= 1;
        }
      }
      return cursor;
    }

    let remaining = Math.abs(offset);
    while (remaining > 0) {
      cursor.setDate(cursor.getDate() - 1);
      if (cursor.getDay() !== 0 && cursor.getDay() !== 6) {
        remaining -= 1;
      }
    }
    return cursor;
  }

  function formatDayHeading(dateObj) {
    const key = toDateKey(dateObj);
    const todayKey = toDateKey(todayMidnight);
    const tomorrowKey = toDateKey(addDays(todayMidnight, 1));
    const label = dateObj.toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric"
    });
    if (key === todayKey) return label + " • Today";
    if (key === tomorrowKey) return label + " • Tomorrow";
    return label;
  }

  function parseYmd(ymd) {
    const parts = String(ymd || "2026-12-06").split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return new Date(2026, 11, 6);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function formatRelativeDateMeta(dateObj, slotIndex) {
    const diffDays = Math.round((todayMidnight.getTime() - dateObj.getTime()) / 86400000);
    const todayTimes = ["11:28 AM", "10:14 AM", "9:22 AM", "8:35 AM"];
    const yesterdayTimes = ["4:50 PM", "2:35 PM", "11:15 AM", "9:08 AM"];
    if (diffDays <= 0) {
      return { group: "Today", time: todayTimes[slotIndex % todayTimes.length] };
    }
    if (diffDays === 1) {
      return { group: "Yesterday", time: yesterdayTimes[slotIndex % yesterdayTimes.length] };
    }
    if (diffDays <= 6) {
      return {
        group: "Last week",
        time: dateObj.toLocaleDateString(undefined, { weekday: "short" })
      };
    }
    return {
      group: diffDays <= 14 ? "Two weeks ago" : "Older",
      time: dateObj.toLocaleDateString(undefined, { month: "short", day: "numeric" })
    };
  }

  function generateDailyIncomingEmails(tokens) {
    const anchorDate = parseYmd(baseConfig.dailyStartDate || "2026-12-06");
    if (todayMidnight.getTime() <= anchorDate.getTime()) return [];

    const templates = Array.isArray(baseConfig.dailyTemplates) ? baseConfig.dailyTemplates : [];
    const senders = Array.isArray(baseConfig.dailySenders) ? baseConfig.dailySenders : [];
    if (templates.length === 0 || senders.length === 0) return [];

    const dayBatches = [];
    const cursor = addDays(anchorDate, 1);
    let workdayCount = 0;

    while (cursor.getTime() <= todayMidnight.getTime()) {
      const dow = cursor.getDay();
      if (dow !== 0 && dow !== 6) {
        workdayCount += 1;
        const dayBatch = [];
        const perDay = workdayCount % 2 === 0 ? 4 : 3;
        const dateKey = toDateKey(cursor);

        for (let slot = 0; slot < perDay; slot++) {
          const tplIdx = (workdayCount * 3 + slot) % templates.length;
          const senderIdx = (workdayCount * 5 + slot * 2) % senders.length;
          const [subject, preview, kind, tab, important] = templates[tplIdx];
          const sender = senders[senderIdx];
          const meta = formatRelativeDateMeta(cursor, slot);
          const id = "daily-" + dateKey + "-" + slot;
          const slug = subject.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          const meetingDay = addWorkdays(cursor, 2 + (slot % 3));
          const meetingWhen =
            meetingDay.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }) +
            " • " +
            (slot % 2 === 0 ? "10:00 AM - 10:45 AM" : "2:00 PM - 2:30 PM");

          const invite =
            kind === "meeting"
              ? {
                  type: "meeting",
                  title: subject.replace(/^Invitation:\s*/i, ""),
                  when: meetingWhen,
                  location: "Virtual Team Meeting",
                  organizer: sender.handle + "@" + tokens.domain,
                  meetingUrl: "https://meet." + tokens.domain + "/" + slug
                }
              : null;

          const links =
            kind === "meeting" || kind === "general"
              ? [
                  {
                    label: kind === "meeting" ? "View meeting agenda" : "Open shared document",
                    url: "https://portal." + tokens.domain + "/docs/" + slug
                  }
                ]
              : [];

          let daySender = sender.name;
          let dayOnBehalf = "";
          let dayTo = tokens.userEmail;
          let dayToFull = tokens.userEmail;
          let dayCc = "";
          if (slot === 0 && workdayCount % 2 === 1) {
            daySender = sender.name + " via Team-all";
            dayTo = "team-all@" + tokens.domain;
            dayToFull = "team-all@" + tokens.domain + " (includes " + tokens.userEmail + ")";
          } else if (slot === 1) {
            dayOnBehalf = "Operations <operations@" + tokens.domain + ">";
            dayTo = "me, Alex, Jordan +2";
            dayToFull =
              tokens.userEmail +
              ", alex.rivera@" +
              tokens.domain +
              ", jordan.lee@" +
              tokens.domain +
              ", priya.patel@" +
              tokens.domain +
              ", morgan.chen@" +
              tokens.domain;
            dayCc = "leads@" + tokens.domain;
          }

          dayBatch.push({
            id,
            folder: "inbox",
            tab: tab || "focused",
            group: meta.group,
            unread: true,
            important: Boolean(important),
            hasAttachment: kind === "meeting" || slot % 3 === 0,
            avatarColor: sender.color,
            sender: daySender,
            senderEmail: sender.handle + "@" + tokens.domain,
            onBehalfOf: dayOnBehalf,
            to: dayTo,
            toFull: dayToFull,
            cc: dayCc,
            time: meta.time,
            subject,
            preview,
            body:
              "Hi " +
              tokens.userName +
              ",\n\n" +
              preview +
              "\n\nLet me know if you need anything else.\n\nBest,\n" +
              sender.name,
            invite,
            links
          });
        }

        const menus = Array.isArray(baseConfig.dailyCafeteriaMenus) ? baseConfig.dailyCafeteriaMenus : [];
        if (menus.length > 0) {
          const [cafeSubject, cafePreview, cafeExtra] = menus[workdayCount % menus.length];
          const cafeMeta = formatRelativeDateMeta(cursor, 3);
          dayBatch.push({
            id: "daily-" + dateKey + "-cafe",
            folder: "inbox",
            tab: "other",
            group: cafeMeta.group,
            unread: true,
            important: false,
            hasAttachment: false,
            avatarColor: "#50a88f",
            sender: "Cafeteria & Dining",
            senderEmail: "cafeteria@" + tokens.domain,
            onBehalfOf: "Campus Dining Services <dining@" + tokens.domain + ">",
            to: "all-staff@" + tokens.domain,
            toFull: "all-staff@" + tokens.domain + " (includes " + tokens.userEmail + ")",
            cc: "",
            time: cafeMeta.time === "8:35 AM" || cafeMeta.time === "9:08 AM" ? "8:15 AM" : cafeMeta.time,
            subject: cafeSubject,
            preview: cafePreview,
            body:
              "Good morning " +
              tokens.userName +
              ",\n\n" +
              cafePreview +
              "\n\n" +
              cafeExtra +
              "\n\nEnjoy your meal,\nCafeteria & Dining",
            invite: null,
            links: [{ label: "View full weekly menu", url: "https://portal." + tokens.domain + "/dining/menu" }]
          });
        }

        dayBatches.push(dayBatch);
      }
      cursor.setDate(cursor.getDate() + 1);
    }

    // Newest day first, newest slot within each day first
    const generated = [];
    for (let i = dayBatches.length - 1; i >= 0; i--) {
      dayBatches[i].forEach((item) => generated.push(item));
    }
    return generated;
  }

  function ageBaselineGroup(group, time, daysSinceAnchor) {
    if (daysSinceAnchor <= 0) return { group, time };
    if (group === "Today") {
      if (daysSinceAnchor === 1) return { group: "Yesterday", time };
      if (daysSinceAnchor <= 6) return { group: "Last week", time: "Dec 6" };
      return { group: "Older", time: "Dec 6" };
    }
    if (group === "Yesterday") {
      if (daysSinceAnchor <= 6) return { group: "Last week", time: "Dec 5" };
      return { group: "Older", time: "Dec 5" };
    }
    if (group === "Last week" && daysSinceAnchor > 6) {
      return { group: "Older", time };
    }
    return { group, time };
  }

  function applyPlaceholders(value, tokens) {
    return String(value || "")
      .replace(/\{domain\}/g, tokens.domain)
      .replace(/\{userEmail\}/g, tokens.userEmail)
      .replace(/\{userName\}/g, tokens.userName);
  }

  function getEffectiveConfig() {
    const appName = customOverrides.appName || baseConfig.appName || "Dummymail";
    const institutionName =
      customOverrides.institutionName || baseConfig.institutionName || "Demo Organization";
    const accountName = customOverrides.accountName || baseConfig.accountName || "Demo User";
    const accountEmail = customOverrides.accountEmail || baseConfig.accountEmail || "user@example.com";
    const domain = getEmailDomain(accountEmail);
    const tokens = { domain, userEmail: accountEmail, userName: accountName };
    const anchorDate = parseYmd(baseConfig.dailyStartDate || "2026-12-06");
    const daysSinceAnchor = Math.round((todayMidnight.getTime() - anchorDate.getTime()) / 86400000);
    const dailyEmails = generateDailyIncomingEmails(tokens);
    const rawEmails = Array.isArray(baseConfig.emails) ? baseConfig.emails : [];
    const combinedRaw = dailyEmails.concat(rawEmails);

    const emails = combinedRaw.map((email) => {
      const isDaily = String(email.id || "").startsWith("daily-");
      const aged = isDaily
        ? { group: email.group, time: email.time }
        : ageBaselineGroup(email.group, email.time, daysSinceAnchor);
      const unread = Object.prototype.hasOwnProperty.call(readStateOverrides, email.id)
        ? readStateOverrides[email.id]
        : Boolean(email.unread);
      const folder = Object.prototype.hasOwnProperty.call(folderOverrides, email.id)
        ? folderOverrides[email.id]
        : email.folder || "inbox";
      const tab = Object.prototype.hasOwnProperty.call(tabOverrides, email.id)
        ? tabOverrides[email.id]
        : email.tab || "focused";
      const flagged = Object.prototype.hasOwnProperty.call(flagOverrides, email.id)
        ? flagOverrides[email.id]
        : Boolean(email.flagged);
      const invite = email.invite
        ? {
            ...email.invite,
            title: applyPlaceholders(email.invite.title, tokens),
            when: applyPlaceholders(email.invite.when, tokens),
            location: applyPlaceholders(email.invite.location, tokens),
            organizer: applyPlaceholders(email.invite.organizer, tokens),
            meetingUrl: applyPlaceholders(email.invite.meetingUrl || "", tokens)
          }
        : null;
      const links = Array.isArray(email.links)
        ? email.links.map((lnk) => ({
            label: applyPlaceholders(lnk.label, tokens),
            url: applyPlaceholders(lnk.url, tokens)
          }))
        : [];
      return {
        ...email,
        group: aged.group,
        time: aged.time,
        folder,
        tab,
        flagged,
        unread,
        sender: applyPlaceholders(email.sender, tokens),
        senderEmail: applyPlaceholders(email.senderEmail, tokens),
        onBehalfOf: applyPlaceholders(email.onBehalfOf || "", tokens),
        to: applyPlaceholders(email.to || accountEmail, tokens),
        toFull: applyPlaceholders(email.toFull || email.to || accountEmail, tokens),
        cc: applyPlaceholders(email.cc || "", tokens),
        subject: applyPlaceholders(email.subject, tokens),
        preview: applyPlaceholders(email.preview, tokens),
        body: applyPlaceholders(email.body, tokens),
        invite,
        links
      };
    });

    const rawCal = Array.isArray(baseConfig.calendarEvents) ? baseConfig.calendarEvents : [];
    const calendarEvents = rawCal
      .map((ev) => {
        const evDate =
          ev.workdayOffset !== undefined
            ? addWorkdays(todayMidnight, ev.workdayOffset)
            : addDays(todayMidnight, Number(ev.dayOffset || 0));
        return {
          ...ev,
          dateObj: evDate,
          dateKey: toDateKey(evDate),
          organizerName: applyPlaceholders(ev.organizerName, tokens),
          organizerEmail: applyPlaceholders(ev.organizerEmail, tokens),
          meetingUrl: applyPlaceholders(ev.meetingUrl || "", tokens)
        };
      })
      .filter((ev) => {
        const day = ev.dateObj.getDay();
        return day !== 0 && day !== 6;
      });

    return {
      appName,
      institutionName,
      accountName,
      accountEmail,
      domain,
      logoUrl: customOverrides.logoUrl !== undefined ? customOverrides.logoUrl : baseConfig.logoUrl || "",
      institutionLogoUrl:
        customOverrides.institutionLogoUrl !== undefined
          ? customOverrides.institutionLogoUrl
          : baseConfig.institutionLogoUrl || "",
      accentColor: baseConfig.accentColor || "#3b8ef3",
      folders: Array.isArray(baseConfig.folders) ? baseConfig.folders : [],
      emails,
      calendarEvents
    };
  }

  function getInitials(name) {
    const parts = String(name || "U").trim().split(/\s+/);
    return (
      parts
        .slice(0, 2)
        .map((part) => part[0] || "")
        .join("")
        .toUpperCase() || "U"
    );
  }

  function renderLogoInto(container, logoUrl, altText, fallbackSvg = DEFAULT_ICON_SVG) {
    container.innerHTML = "";
    if (logoUrl) {
      const img = document.createElement("img");
      img.src = logoUrl;
      img.alt = altText;
      container.appendChild(img);
    } else {
      container.innerHTML = fallbackSvg;
    }
  }

  function getActiveFolderObj(cfg) {
    return cfg.folders.find((f) => f.id === state.activeFolder) || cfg.folders[0] || { id: "inbox", label: "Inbox" };
  }

  function getVisibleEmails(cfg) {
    const query = state.searchQuery.trim().toLowerCase();
    return cfg.emails.filter((email) => {
      if ((email.folder || "inbox") !== state.activeFolder) return false;
      if (state.activeFolder === "inbox" && (email.tab || "focused") !== state.activeTab) return false;
      if (state.unreadOnly && !email.unread) return false;
      if (!query) return true;
      return [email.sender, email.senderEmail, email.to, email.subject, email.body]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(query));
    });
  }

  function renderBranding(cfg) {
    document.title = cfg.appName;
    document.documentElement.style.setProperty("--accent", cfg.accentColor);

    const folderObj = getActiveFolderObj(cfg);
    els.headerFolderTitle.textContent =
      state.activeBottomView === "calendar" ? "Calendar" : folderObj.label;
    els.drawerAppName.textContent = cfg.institutionName || cfg.appName;
    els.drawerEmail.textContent = cfg.accountEmail;
    els.calAccountLabel.textContent = cfg.accountEmail;
    els.composeFromSubtitle.textContent = cfg.accountEmail + " ▾";

    if (cfg.logoUrl) {
      renderLogoInto(els.railUserBtn, cfg.logoUrl, cfg.appName + " logo");
    } else {
      els.railUserBtn.innerHTML = "";
      const span = document.createElement("span");
      span.textContent = getInitials(cfg.accountName);
      els.railUserBtn.appendChild(span);
    }

    const activeHeaderLogo = cfg.institutionLogoUrl || cfg.logoUrl;
    renderLogoInto(els.headerLogo, activeHeaderLogo, cfg.institutionName + " logo", DEFAULT_ORG_SVG);
    renderLogoInto(els.composeOrgLogo, activeHeaderLogo, cfg.institutionName + " logo", DEFAULT_ORG_SVG);
    renderLogoInto(els.railLogoWrap, cfg.institutionLogoUrl, cfg.institutionName + " logo", DEFAULT_ORG_SVG);
    els.emptyIcon.innerHTML = DEFAULT_ICON_SVG;
  }

  function createFolderRow(folder, cfg) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "folder-btn" + (folder.id === state.activeFolder ? " active" : "");

    const left = document.createElement("span");
    left.className = "folder-btn-left";
    left.innerHTML = FOLDER_ICONS[folder.id] || FOLDER_ICONS.history;
    const labelSpan = document.createElement("span");
    labelSpan.textContent = folder.label;
    left.appendChild(labelSpan);

    btn.appendChild(left);

    const unreadCount = cfg.emails.filter(
      (m) => (m.folder || "inbox") === folder.id && m.unread
    ).length;
    const totalCount = cfg.emails.filter((m) => (m.folder || "inbox") === folder.id).length;
    const count = unreadCount > 0 ? unreadCount : folder.id === "drafts" ? totalCount : 0;

    if (count > 0) {
      const badge = document.createElement("span");
      badge.className = "folder-count-badge" + (folder.id === "inbox" ? " primary" : "");
      badge.textContent = String(count);
      btn.appendChild(badge);
    }

    btn.addEventListener("click", () => {
      state.activeFolder = folder.id;
      state.activeBottomView = "mail";
      state.selectedEmailId = null;
      closeDrawer();
      render();
    });

    li.appendChild(btn);
    return li;
  }

  function renderFolders(cfg) {
    els.favoritesList.innerHTML = "";
    els.folderList.innerHTML = "";
    cfg.folders.forEach((folder) => {
      if (folder.favorite) {
        els.favoritesList.appendChild(createFolderRow(folder, cfg));
      }
      els.folderList.appendChild(createFolderRow(folder, cfg));
    });
  }

  function renderEmailList(cfg) {
    const emails = getVisibleEmails(cfg);
    els.emailGroups.innerHTML = "";

    if (emails.length === 0) {
      const folderObj = getActiveFolderObj(cfg);
      els.emptyState.classList.remove("hidden");
      els.emptyTitle.textContent = state.searchQuery
        ? "No matching messages"
        : "Nothing in " + folderObj.label;
      els.emptyDesc.textContent = state.searchQuery
        ? "Try another search term."
        : "Messages in this view will appear here.";
      return;
    }

    els.emptyState.classList.add("hidden");
    const grouped = {};
    emails.forEach((email) => {
      const key = email.group || "Recent";
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(email);
    });

    Object.keys(grouped).forEach((groupName) => {
      const header = document.createElement("div");
      header.className = "section-header";
      header.textContent = groupName;
      els.emailGroups.appendChild(header);

      const ul = document.createElement("ul");
      ul.className = "email-list";

      grouped[groupName].forEach((email) => {
        const li = document.createElement("li");
        li.className = "email-swipe-wrap";

        const bg = document.createElement("div");
        bg.className = "email-swipe-bg";

        const isSelected = state.selectionMode && state.selectedIds.has(email.id);
        const row = document.createElement("div");
        row.className =
          "email-item" +
          (email.unread ? " unread" : "") +
          (isSelected ? " selected-row" : "");

        const isOutgoing = state.activeFolder === "sent" || state.activeFolder === "drafts";
        const displayPeer = isOutgoing ? "To: " + (email.to || "Unknown") : email.sender || email.senderEmail || "Unknown";

        const avatar = document.createElement("div");
        avatar.className = "sender-avatar" + (isSelected ? " selected-check" : "");
        if (isSelected) {
          avatar.innerHTML =
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';
        } else {
          avatar.style.background = email.avatarColor || "#4fb3c8";
          avatar.textContent = getInitials(isOutgoing ? email.to : email.sender || email.senderEmail);
        }

        const body = document.createElement("div");
        body.className = "email-item-body";

        const top = document.createElement("div");
        top.className = "email-row-top";

        const sender = document.createElement("span");
        sender.className = "email-sender";
        sender.textContent = displayPeer;

        const time = document.createElement("span");
        time.className = "email-time";
        time.textContent = email.time || "";

        top.appendChild(sender);
        top.appendChild(time);

        const mid = document.createElement("div");
        mid.className = "email-row-mid";

        const subject = document.createElement("div");
        subject.className = "email-subject";
        subject.textContent = email.subject || "(No subject)";
        mid.appendChild(subject);

        if (email.important || email.hasAttachment || email.flagged) {
          const flags = document.createElement("span");
          flags.className = "email-flags";
          if (email.flagged) {
            const flg = document.createElement("span");
            flg.className = "flag-star";
            flg.textContent = "⚑";
            flags.appendChild(flg);
          }
          if (email.important) {
            const imp = document.createElement("span");
            imp.className = "flag-important";
            imp.textContent = "!";
            flags.appendChild(imp);
          }
          if (email.hasAttachment) {
            flags.insertAdjacentHTML("beforeend", PAPERCLIP_SVG);
          }
          mid.appendChild(flags);
        }

        const preview = document.createElement("div");
        preview.className = "email-preview";
        preview.textContent = email.preview || email.body || "";

        body.appendChild(top);
        body.appendChild(mid);
        body.appendChild(preview);

        row.appendChild(avatar);
        row.appendChild(body);

        let startX = 0;
        let startY = 0;
        let dx = 0;
        let isHorizontal = false;
        let ignoreGesture = false;
        let justSwiped = false;
        let longPressTimer = null;
        let longPressTriggered = false;

        function clearLongPress() {
          if (longPressTimer) {
            clearTimeout(longPressTimer);
            longPressTimer = null;
          }
        }

        function startLongPress() {
          clearLongPress();
          longPressTriggered = false;
          longPressTimer = setTimeout(() => {
            longPressTriggered = true;
            state.selectionMode = true;
            state.selectedIds.add(email.id);
            render();
          }, 420);
        }

        row.addEventListener("contextmenu", (e) => e.preventDefault());
        row.addEventListener("mousedown", (e) => {
          if (e.button !== 0 || state.selectionMode) return;
          startLongPress();
        });
        row.addEventListener("mouseup", clearLongPress);
        row.addEventListener("mouseleave", clearLongPress);

        row.addEventListener(
          "touchstart",
          (e) => {
            if (!e.touches || e.touches.length !== 1) return;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            dx = 0;
            isHorizontal = false;
            ignoreGesture = false;
            if (!state.selectionMode) startLongPress();
          },
          { passive: true }
        );

        row.addEventListener(
          "touchmove",
          (e) => {
            if (!e.touches || e.touches.length !== 1) return;
            const curX = e.touches[0].clientX;
            const curY = e.touches[0].clientY;
            const deltaX = curX - startX;
            const deltaY = curY - startY;

            if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
              clearLongPress();
            }

            if (state.selectionMode || ignoreGesture || longPressTriggered) return;

            if (!isHorizontal) {
              if (Math.abs(deltaY) > 10 && Math.abs(deltaY) > Math.abs(deltaX)) {
                ignoreGesture = true;
                return;
              }
              if (Math.abs(deltaX) > 12 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
                isHorizontal = true;
                row.classList.add("swiping");
              } else {
                return;
              }
            }

            dx = Math.max(-130, Math.min(130, deltaX));
            row.style.transform = "translateX(" + dx + "px)";

            if (dx > 0) {
              bg.className = "email-swipe-bg swipe-delete";
              bg.innerHTML =
                '<span class="email-swipe-action"><svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg><span>Delete</span></span>';
            } else {
              const nextLabel = email.unread ? "Mark read" : "Mark unread";
              bg.className = "email-swipe-bg swipe-read";
              bg.innerHTML =
                '<span class="email-swipe-action"><span>' +
                nextLabel +
                '</span><svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg></span>';
            }
          },
          { passive: true }
        );

        row.addEventListener("touchend", () => {
          clearLongPress();
          row.classList.remove("swiping");
          if (longPressTriggered) {
            justSwiped = true;
            setTimeout(() => {
              justSwiped = false;
            }, 250);
            return;
          }
          if (!isHorizontal || state.selectionMode) return;
          justSwiped = true;
          setTimeout(() => {
            justSwiped = false;
          }, 250);

          if (dx <= -64) {
            readStateOverrides[email.id] = !email.unread;
            row.style.transform = "translateX(0)";
            render();
            showToast(readStateOverrides[email.id] ? "Marked as unread" : "Marked as read");
            return;
          }
          if (dx >= 64) {
            if (email.folder === "deleted") {
              folderOverrides[email.id] = "__removed__";
              showToast("Deleted permanently");
            } else {
              folderOverrides[email.id] = "deleted";
              showToast("Moved to Deleted");
            }
            render();
            return;
          }
          row.style.transform = "translateX(0)";
          bg.className = "email-swipe-bg";
          bg.innerHTML = "";
        });

        row.addEventListener("click", () => {
          if (justSwiped || longPressTriggered) {
            longPressTriggered = false;
            return;
          }
          if (state.selectionMode) {
            if (state.selectedIds.has(email.id)) {
              state.selectedIds.delete(email.id);
              if (state.selectedIds.size === 0) {
                state.selectionMode = false;
              }
            } else {
              state.selectedIds.add(email.id);
            }
            render();
            return;
          }
          readStateOverrides[email.id] = false;
          state.selectedEmailId = email.id;
          state.showDetailHeaders = false;
          render();
        });

        li.appendChild(bg);
        li.appendChild(row);
        ul.appendChild(li);
      });

      els.emailGroups.appendChild(ul);
    });
  }

  function renderViews(cfg) {
    const isCalendar = state.activeBottomView === "calendar";
    els.navMailBtn.classList.toggle("active", !isCalendar);
    els.navCalendarBtn.classList.toggle("active", isCalendar);

    if (isCalendar) {
      exitSelectionMode(false);
      els.topBar.classList.remove("hidden");
      els.selectionHeader.classList.add("hidden");
      els.selectionBar.classList.add("hidden");
      els.bottomNav.classList.remove("hidden");
      els.detailView.classList.add("hidden");
      els.listView.classList.add("hidden");
      els.filterStrip.classList.add("hidden");
      els.calendarView.classList.remove("hidden");
      els.composeBtn.classList.add("hidden");
      renderCalendar(cfg);
      return;
    }

    els.calendarView.classList.add("hidden");
    const email = cfg.emails.find((m) => m.id === state.selectedEmailId);

    if (!email) {
      const selecting = state.selectionMode && state.selectedIds.size > 0;
      els.detailView.classList.add("hidden");
      els.listView.classList.remove("hidden");

      els.topBar.classList.toggle("hidden", selecting);
      els.filterStrip.classList.toggle("hidden", selecting);
      els.selectionHeader.classList.toggle("hidden", !selecting);
      els.selectionBar.classList.toggle("hidden", !selecting);
      els.bottomNav.classList.toggle("hidden", selecting);
      els.composeBtn.classList.toggle("hidden", selecting);
      els.inboxTabsWrap.classList.toggle("hidden", state.activeFolder !== "inbox");

      if (selecting) {
        const visible = getVisibleEmails(cfg);
        const allSelected =
          visible.length > 0 && visible.every((item) => state.selectedIds.has(item.id));
        els.selCountLabel.textContent = state.selectedIds.size + " Selected";
        els.selAllLabel.textContent = allSelected ? "Deselect all" : "Select all";
      }
      return;
    }

    els.topBar.classList.remove("hidden");
    els.selectionHeader.classList.add("hidden");
    els.selectionBar.classList.add("hidden");
    els.bottomNav.classList.remove("hidden");
    els.listView.classList.add("hidden");
    els.filterStrip.classList.add("hidden");
    els.composeBtn.classList.add("hidden");
    els.detailView.classList.remove("hidden");

    els.detailSubject.textContent = email.subject || "(No subject)";
    els.detailAvatar.style.background = email.avatarColor || "#4fb3c8";
    els.detailAvatar.textContent = getInitials(email.sender || email.senderEmail);
    els.detailSender.textContent = email.onBehalfOf
      ? (email.sender || "Sender") + " on behalf of " + email.onBehalfOf.replace(/\s*<[^>]+>/, "")
      : email.sender || email.senderEmail || "Unknown";
    els.detailTime.textContent = email.time || "";

    const shortTo = email.to === cfg.accountEmail ? "me" : email.to || "me";
    els.detailRecipient.textContent =
      "To: " + shortTo + (email.cc ? " • Cc: " + email.cc : "");
    els.detailHeadersToggle.textContent = state.showDetailHeaders ? "Hide ▴" : "Details ▾";
    renderDetailHeadersCard(email, cfg);
    els.detailContent.textContent = email.body || "";

    renderDetailInvite(email);
    renderDetailLinks(email);
  }

  function renderDetailHeadersCard(email, cfg) {
    els.detailHeadersCard.innerHTML = "";
    if (!state.showDetailHeaders) {
      els.detailHeadersCard.classList.add("hidden");
      return;
    }
    els.detailHeadersCard.classList.remove("hidden");
    const rows = [
      ["From", (email.sender || "") + (email.senderEmail ? " <" + email.senderEmail + ">" : "")],
      email.onBehalfOf ? ["On behalf of", email.onBehalfOf] : null,
      ["To", email.toFull || email.to || cfg.accountEmail],
      email.cc ? ["Cc", email.cc] : null,
      ["Date", (email.group ? email.group + ", " : "") + (email.time || "")]
    ].filter(Boolean);

    rows.forEach(([key, val]) => {
      const row = document.createElement("div");
      row.className = "header-detail-row";
      const k = document.createElement("span");
      k.className = "header-detail-key";
      k.textContent = key;
      const v = document.createElement("span");
      v.className = "header-detail-val";
      v.textContent = val;
      row.appendChild(k);
      row.appendChild(v);
      els.detailHeadersCard.appendChild(row);
    });
  }

  function renderDetailInvite(email) {
    els.detailInvite.innerHTML = "";
    if (!email.invite) {
      els.detailInvite.classList.add("hidden");
      return;
    }

    els.detailInvite.classList.remove("hidden");
    const inv = email.invite;

    const badge = document.createElement("span");
    badge.className = "invite-badge";
    badge.textContent = inv.type === "meeting" ? "Team Meeting Invite" : "Calendar Invite";

    const title = document.createElement("div");
    title.className = "invite-title";
    title.textContent = inv.title;

    const when = document.createElement("div");
    when.className = "invite-meta";
    when.textContent = inv.when;

    const where = document.createElement("div");
    where.className = "invite-meta";
    where.textContent = inv.location + " • Organizer: " + inv.organizer;

    els.detailInvite.appendChild(badge);
    els.detailInvite.appendChild(title);
    els.detailInvite.appendChild(when);
    els.detailInvite.appendChild(where);

    if (inv.meetingUrl) {
      const joinBtn = document.createElement("button");
      joinBtn.type = "button";
      joinBtn.className = "join-meeting-btn";
      joinBtn.textContent = "Join Team Meeting";
      joinBtn.addEventListener("click", () => {
        showToast("Demo meeting link: " + inv.meetingUrl);
      });
      els.detailInvite.appendChild(joinBtn);
    }

    const rsvpRow = document.createElement("div");
    rsvpRow.className = "invite-actions";
    ["Accept", "Tentative", "Decline"].forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rsvp-btn" + (rsvpOverrides[email.id] === choice ? " active" : "");
      btn.textContent = choice;
      btn.addEventListener("click", () => {
        rsvpOverrides[email.id] = choice;
        renderDetailInvite(email);
        showToast("RSVP: " + choice);
      });
      rsvpRow.appendChild(btn);
    });
    els.detailInvite.appendChild(rsvpRow);
  }

  function renderDetailLinks(email) {
    els.detailLinks.innerHTML = "";
    if (!email.links || email.links.length === 0) {
      els.detailLinks.classList.add("hidden");
      return;
    }

    els.detailLinks.classList.remove("hidden");
    email.links.forEach((lnk) => {
      const a = document.createElement("a");
      a.className = "email-link-chip";
      a.href = "#";
      const label = document.createElement("span");
      label.textContent = lnk.label;
      const urlSpan = document.createElement("span");
      urlSpan.className = "email-link-url";
      urlSpan.textContent = lnk.url;
      a.appendChild(label);
      a.appendChild(urlSpan);
      a.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Demo link: " + lnk.url);
      });
      els.detailLinks.appendChild(a);
    });
  }

  function renderCalendar(cfg) {
    const viewDate = new Date(state.calViewYear, state.calViewMonth, 1);
    els.calMonthLabel.textContent = viewDate.toLocaleDateString(undefined, {
      month: "long",
      year: "numeric"
    });

    const eventsByDate = {};
    cfg.calendarEvents.forEach((ev) => {
      if (!eventsByDate[ev.dateKey]) eventsByDate[ev.dateKey] = [];
      eventsByDate[ev.dateKey].push(ev);
    });

    const firstWeekday = viewDate.getDay();
    const gridStart = addDays(viewDate, -firstWeekday);
    const todayKey = toDateKey(todayMidnight);
    els.calGrid.innerHTML = "";

    for (let i = 0; i < 42; i++) {
      const cellDate = addDays(gridStart, i);
      const key = toDateKey(cellDate);
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cal-cell";
      if (cellDate.getMonth() !== state.calViewMonth) cell.classList.add("outside");
      if (key === todayKey) cell.classList.add("today");
      if (key === state.calSelectedDateKey) cell.classList.add("selected");

      const num = document.createElement("span");
      num.className = "cal-num";
      num.textContent = String(cellDate.getDate());
      cell.appendChild(num);

      const dots = document.createElement("span");
      dots.className = "cal-dots";
      const dayEvents = eventsByDate[key] || [];
      dayEvents.slice(0, 3).forEach((ev) => {
        const dot = document.createElement("span");
        dot.className = "cal-dot";
        if (key !== state.calSelectedDateKey) {
          dot.style.background = ev.color || "var(--accent)";
        }
        dots.appendChild(dot);
      });
      cell.appendChild(dots);

      cell.addEventListener("click", () => {
        state.calSelectedDateKey = key;
        state.calViewYear = cellDate.getFullYear();
        state.calViewMonth = cellDate.getMonth();
        renderCalendar(cfg);
      });
      els.calGrid.appendChild(cell);
    }

    renderCalendarAgenda(cfg, eventsByDate);
  }

  function renderCalendarAgenda(cfg, eventsByDate) {
    const selectedEvents = eventsByDate[state.calSelectedDateKey] || [];
    const upcomingEvents = cfg.calendarEvents.filter(
      (ev) => ev.dateKey >= state.calSelectedDateKey
    );
    const listToShow = upcomingEvents.length > 0 ? upcomingEvents : cfg.calendarEvents;

    els.calAgendaTitle.textContent =
      selectedEvents.length > 0 ? "Agenda" : "Upcoming schedule";
    els.calAgendaList.innerHTML = "";

    if (selectedEvents.length === 0) {
      const notice = document.createElement("div");
      notice.className = "cal-empty-day";
      notice.textContent = "No events on selected day — showing upcoming schedule below.";
      els.calAgendaList.appendChild(notice);
    }

    const grouped = {};
    listToShow.forEach((ev) => {
      if (!grouped[ev.dateKey]) grouped[ev.dateKey] = [];
      grouped[ev.dateKey].push(ev);
    });

    const todayKey = toDateKey(todayMidnight);
    Object.keys(grouped)
      .sort()
      .forEach((dateKey) => {
        const dayWrap = document.createElement("div");
        dayWrap.className = "cal-day-group";

        const firstEv = grouped[dateKey][0];
        const heading = document.createElement("div");
        heading.className = "cal-day-title" + (dateKey === todayKey ? " is-today" : "");
        heading.textContent = formatDayHeading(firstEv.dateObj);
        dayWrap.appendChild(heading);

        grouped[dateKey].forEach((ev) => {
          const item = document.createElement("div");
          item.className = "cal-agenda-item";

          const bar = document.createElement("div");
          bar.className = "cal-agenda-bar";
          bar.style.background = ev.color || "var(--accent)";

          const times = document.createElement("div");
          times.className = "cal-agenda-times";
          const start = document.createElement("strong");
          start.textContent = ev.startTime;
          const end = document.createElement("span");
          end.textContent = ev.endTime;
          times.appendChild(start);
          times.appendChild(end);

          const info = document.createElement("div");
          info.className = "cal-agenda-info";
          const title = document.createElement("div");
          title.className = "cal-title";
          title.textContent = ev.title;
          const loc = document.createElement("div");
          loc.className = "cal-loc";
          loc.textContent = ev.location + " • " + ev.organizerEmail;
          info.appendChild(title);
          info.appendChild(loc);

          item.appendChild(bar);
          item.appendChild(times);
          item.appendChild(info);
          item.addEventListener("click", () => openEventModal(ev, cfg));
          dayWrap.appendChild(item);
        });

        els.calAgendaList.appendChild(dayWrap);
      });
  }

  function openEventModal(ev, cfg) {
    els.eventModalTitle.textContent = ev.title;
    els.eventModalBody.innerHTML = "";

    const timeLine = document.createElement("div");
    timeLine.className = "invite-meta";
    timeLine.textContent =
      formatDayHeading(ev.dateObj) + " • " + ev.startTime + " - " + ev.endTime;

    const recLine = document.createElement("div");
    recLine.className = "invite-meta";
    recLine.textContent = "Recurrence: " + (ev.recurrence || "One-time");

    const locLine = document.createElement("div");
    locLine.className = "invite-meta";
    locLine.textContent = "Location: " + ev.location;

    const orgLine = document.createElement("div");
    orgLine.className = "invite-meta";
    orgLine.textContent =
      "Organizer: " + ev.organizerName + " (" + ev.organizerEmail + ")";

    const attLine = document.createElement("div");
    attLine.className = "invite-meta";
    attLine.textContent = "Attendee: " + cfg.accountEmail;

    els.eventModalBody.appendChild(timeLine);
    els.eventModalBody.appendChild(recLine);
    els.eventModalBody.appendChild(locLine);
    els.eventModalBody.appendChild(orgLine);
    els.eventModalBody.appendChild(attLine);

    if (ev.meetingUrl) {
      const joinBtn = document.createElement("button");
      joinBtn.type = "button";
      joinBtn.className = "join-meeting-btn";
      joinBtn.textContent = "Join Team Meeting";
      joinBtn.addEventListener("click", () => {
        showToast("Demo meeting link: " + ev.meetingUrl);
      });
      els.eventModalBody.appendChild(joinBtn);
    }

    const rsvpRow = document.createElement("div");
    rsvpRow.className = "invite-actions";
    ["Accept", "Tentative", "Decline"].forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rsvp-btn" + (rsvpOverrides[ev.id] === choice ? " active" : "");
      btn.textContent = choice;
      btn.addEventListener("click", () => {
        rsvpOverrides[ev.id] = choice;
        openEventModal(ev, cfg);
        showToast("RSVP: " + choice);
      });
      rsvpRow.appendChild(btn);
    });
    els.eventModalBody.appendChild(rsvpRow);

    els.eventModal.classList.remove("hidden");
  }

  function render() {
    const cfg = getEffectiveConfig();
    renderBranding(cfg);
    renderFolders(cfg);
    renderEmailList(cfg);
    renderViews(cfg);
  }

  function exitSelectionMode(shouldRender = true) {
    state.selectionMode = false;
    state.selectedIds.clear();
    if (shouldRender) render();
  }

  function openMoveModal() {
    const cfg = getEffectiveConfig();
    els.moveFolderList.innerHTML = "";
    cfg.folders.forEach((folder) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "folder-btn";
      const left = document.createElement("span");
      left.className = "folder-btn-left";
      left.innerHTML = FOLDER_ICONS[folder.id] || FOLDER_ICONS.history;
      const lbl = document.createElement("span");
      lbl.textContent = folder.label;
      left.appendChild(lbl);
      btn.appendChild(left);
      btn.addEventListener("click", () => {
        const count = state.selectedIds.size;
        state.selectedIds.forEach((id) => {
          folderOverrides[id] = folder.id;
        });
        els.moveModal.classList.add("hidden");
        exitSelectionMode();
        showToast("Moved " + count + " to " + folder.label);
      });
      li.appendChild(btn);
      els.moveFolderList.appendChild(li);
    });
    els.moveModal.classList.remove("hidden");
  }

  function openDrawer() {
    els.drawer.classList.add("open");
    els.drawerBackdrop.classList.remove("hidden");
  }

  function closeDrawer() {
    els.drawer.classList.remove("open");
    els.drawerBackdrop.classList.add("hidden");
  }

  function openCustomizeModal() {
    const cfg = getEffectiveConfig();
    els.inputAppName.value = cfg.appName;
    els.inputInstitutionName.value = cfg.institutionName;
    els.inputAccountName.value = cfg.accountName;
    els.inputAccountEmail.value = cfg.accountEmail;
    els.inputLogoFile.value = "";
    els.inputInstLogoFile.value = "";
    state.pendingLogoUrl = cfg.logoUrl;
    state.pendingInstLogoUrl = cfg.institutionLogoUrl;
    renderLogoInto(els.modalLogoPreview, state.pendingLogoUrl, "App logo preview");
    renderLogoInto(els.modalInstLogoPreview, state.pendingInstLogoUrl, "Institution logo preview", DEFAULT_ORG_SVG);
    els.customizeModal.classList.remove("hidden");
  }

  function closeCustomizeModal() {
    els.customizeModal.classList.add("hidden");
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.remove("hidden");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 2200);
  }

  function buildConfigFileText() {
    const cfg = getEffectiveConfig();
    const exported = {
      appName: els.inputAppName.value.trim() || cfg.appName,
      institutionName: els.inputInstitutionName.value.trim() || cfg.institutionName,
      accountName: els.inputAccountName.value.trim() || cfg.accountName,
      accountEmail: els.inputAccountEmail.value.trim() || cfg.accountEmail,
      logoUrl: state.pendingLogoUrl !== null ? state.pendingLogoUrl : cfg.logoUrl,
      institutionLogoUrl:
        state.pendingInstLogoUrl !== null ? state.pendingInstLogoUrl : cfg.institutionLogoUrl,
      accentColor: cfg.accentColor,
      dailyStartDate: baseConfig.dailyStartDate || "2026-12-06",
      dailySenders: Array.isArray(baseConfig.dailySenders) ? baseConfig.dailySenders : [],
      dailyTemplates: Array.isArray(baseConfig.dailyTemplates) ? baseConfig.dailyTemplates : [],
      dailyCafeteriaMenus: Array.isArray(baseConfig.dailyCafeteriaMenus)
        ? baseConfig.dailyCafeteriaMenus
        : [],
      folders: cfg.folders,
      emails: Array.isArray(baseConfig.emails) ? baseConfig.emails : [],
      calendarEvents: Array.isArray(baseConfig.calendarEvents) ? baseConfig.calendarEvents : []
    };
    return "window.APP_CONFIG = " + JSON.stringify(exported, null, 2) + ";\n";
  }

  els.menuBtn.addEventListener("click", openDrawer);
  els.drawerBackdrop.addEventListener("click", closeDrawer);

  els.notifBtn.addEventListener("click", () => {
    showToast("No new notifications");
  });

  els.navMailBtn.addEventListener("click", () => {
    state.activeBottomView = "mail";
    state.selectedEmailId = null;
    closeDrawer();
    render();
  });

  els.navCalendarBtn.addEventListener("click", () => {
    state.activeBottomView = "calendar";
    state.selectedEmailId = null;
    closeDrawer();
    render();
  });

  els.navCustomizeBtn.addEventListener("click", openCustomizeModal);
  els.railUserBtn.addEventListener("click", () => {
    closeDrawer();
    openCustomizeModal();
  });
  els.railLogoBtn.addEventListener("click", () => {
    closeDrawer();
    openCustomizeModal();
  });
  els.railAddBtn.addEventListener("click", () => {
    closeDrawer();
    openCustomizeModal();
  });
  els.railHomeBtn.addEventListener("click", () => {
    state.activeFolder = "inbox";
    state.activeBottomView = "mail";
    state.selectedEmailId = null;
    closeDrawer();
    render();
  });
  els.drawerEditBtn.addEventListener("click", () => {
    closeDrawer();
    openCustomizeModal();
  });
  els.customizeCloseBtn.addEventListener("click", closeCustomizeModal);

  els.searchToggleBtn.addEventListener("click", () => {
    els.searchBar.classList.toggle("hidden");
    if (!els.searchBar.classList.contains("hidden")) {
      els.searchInput.focus();
    }
  });

  els.searchClearBtn.addEventListener("click", () => {
    state.searchQuery = "";
    els.searchInput.value = "";
    els.searchBar.classList.add("hidden");
    render();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    render();
  });

  els.segTabs.forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      state.activeTab = tabBtn.dataset.tab;
      els.segTabs.forEach((b) => {
        const active = b === tabBtn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      render();
    });
  });

  els.filterToggleBtn.addEventListener("click", () => {
    state.unreadOnly = !state.unreadOnly;
    els.filterToggleBtn.classList.toggle("active", state.unreadOnly);
    els.filterToggleBtn.setAttribute("aria-pressed", String(state.unreadOnly));
    els.filterToggleBtn.textContent = state.unreadOnly ? "Unread" : "Filter";
    render();
  });

  els.detailBackBtn.addEventListener("click", () => {
    state.selectedEmailId = null;
    state.showDetailHeaders = false;
    render();
  });

  els.detailHeadersToggle.addEventListener("click", () => {
    state.showDetailHeaders = !state.showDetailHeaders;
    render();
  });

  els.detailUnreadBtn.addEventListener("click", () => {
    const cfg = getEffectiveConfig();
    const email = cfg.emails.find((m) => m.id === state.selectedEmailId);
    if (email) {
      readStateOverrides[email.id] = !email.unread;
      state.selectedEmailId = null;
      render();
      showToast(readStateOverrides[email.id] ? "Marked as unread" : "Marked as read");
    }
  });

  els.detailDeleteBtn.addEventListener("click", () => {
    const cfg = getEffectiveConfig();
    const email = cfg.emails.find((m) => m.id === state.selectedEmailId);
    if (email) {
      folderOverrides[email.id] = email.folder === "deleted" ? "__removed__" : "deleted";
      state.selectedEmailId = null;
      render();
      showToast(email.folder === "deleted" ? "Deleted permanently" : "Moved to Deleted");
    }
  });

  els.inputLogoFile.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.pendingLogoUrl = String(reader.result || "");
      renderLogoInto(els.modalLogoPreview, state.pendingLogoUrl, "Uploaded logo");
    };
    reader.readAsDataURL(file);
  });

  els.clearLogoBtn.addEventListener("click", () => {
    state.pendingLogoUrl = "";
    els.inputLogoFile.value = "";
    renderLogoInto(els.modalLogoPreview, "", "Default icon");
  });

  els.inputInstLogoFile.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.pendingInstLogoUrl = String(reader.result || "");
      renderLogoInto(els.modalInstLogoPreview, state.pendingInstLogoUrl, "Uploaded institution logo", DEFAULT_ORG_SVG);
    };
    reader.readAsDataURL(file);
  });

  els.clearInstLogoBtn.addEventListener("click", () => {
    state.pendingInstLogoUrl = "";
    els.inputInstLogoFile.value = "";
    renderLogoInto(els.modalInstLogoPreview, "", "Default institution icon", DEFAULT_ORG_SVG);
  });

  els.customizeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    saveOverrides({
      appName: els.inputAppName.value.trim() || "Dummymail",
      institutionName: els.inputInstitutionName.value.trim() || "Demo Organization",
      accountName: els.inputAccountName.value.trim() || "Demo User",
      accountEmail: els.inputAccountEmail.value.trim() || "user@example.com",
      logoUrl: state.pendingLogoUrl || "",
      institutionLogoUrl: state.pendingInstLogoUrl || ""
    });
    closeCustomizeModal();
    render();
    showToast("Updated app settings");
  });

  els.resetConfigBtn.addEventListener("click", () => {
    saveOverrides({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    closeCustomizeModal();
    render();
    showToast("Reset to config.js defaults");
  });

  els.copyConfigBtn.addEventListener("click", async () => {
    const text = buildConfigFileText();
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied config.js text");
    } catch {
      showToast("Clipboard unavailable here");
    }
  });

  els.composeBtn.addEventListener("click", () => {
    els.composeModal.classList.remove("hidden");
  });
  els.composeCloseBtn.addEventListener("click", () => {
    els.composeModal.classList.add("hidden");
  });
  els.composeDismissBtn.addEventListener("click", () => {
    els.composeTo.value = "";
    els.composeSubject.value = "";
    els.composeBody.value = "";
    els.composeModal.classList.add("hidden");
    showToast("Draft discarded");
  });
  els.composeSendBtn.addEventListener("click", () => {
    showToast("Demo mode: sending is disabled");
  });
  els.composeAttachBtn.addEventListener("click", () => {
    showToast("Demo mode: attachments disabled");
  });
  els.composeFormatBtn.addEventListener("click", () => {
    showToast("Formatting options");
  });
  els.composeCalendarBtn.addEventListener("click", () => {
    showToast("Demo mode: calendar insert disabled");
  });

  els.calPrevBtn.addEventListener("click", () => {
    state.calViewMonth -= 1;
    if (state.calViewMonth < 0) {
      state.calViewMonth = 11;
      state.calViewYear -= 1;
    }
    state.calSelectedDateKey = toDateKey(new Date(state.calViewYear, state.calViewMonth, 1));
    render();
  });

  els.calNextBtn.addEventListener("click", () => {
    state.calViewMonth += 1;
    if (state.calViewMonth > 11) {
      state.calViewMonth = 0;
      state.calViewYear += 1;
    }
    state.calSelectedDateKey = toDateKey(new Date(state.calViewYear, state.calViewMonth, 1));
    render();
  });

  els.calTodayBtn.addEventListener("click", () => {
    state.calViewYear = todayMidnight.getFullYear();
    state.calViewMonth = todayMidnight.getMonth();
    state.calSelectedDateKey = toDateKey(todayMidnight);
    render();
  });

  els.eventCloseBtn.addEventListener("click", () => {
    els.eventModal.classList.add("hidden");
  });

  els.selCloseBtn.addEventListener("click", () => exitSelectionMode(true));

  els.selAllBtn.addEventListener("click", () => {
    const cfg = getEffectiveConfig();
    const visible = getVisibleEmails(cfg);
    const allSelected =
      visible.length > 0 && visible.every((item) => state.selectedIds.has(item.id));
    if (allSelected) {
      state.selectedIds.clear();
      state.selectionMode = false;
    } else {
      visible.forEach((item) => state.selectedIds.add(item.id));
    }
    render();
  });

  els.selFlagBtn.addEventListener("click", () => {
    const cfg = getEffectiveConfig();
    const selected = cfg.emails.filter((m) => state.selectedIds.has(m.id));
    const shouldFlag = selected.some((m) => !m.flagged);
    selected.forEach((m) => {
      flagOverrides[m.id] = shouldFlag;
    });
    exitSelectionMode();
    showToast(shouldFlag ? "Flagged selected" : "Cleared flags");
  });

  els.selReadBtn.addEventListener("click", () => {
    const cfg = getEffectiveConfig();
    const selected = cfg.emails.filter((m) => state.selectedIds.has(m.id));
    const markUnread = selected.every((m) => !m.unread);
    selected.forEach((m) => {
      readStateOverrides[m.id] = markUnread;
    });
    exitSelectionMode();
    showToast(markUnread ? "Marked unread" : "Marked read");
  });

  els.selMoveBtn.addEventListener("click", openMoveModal);
  els.moveCloseBtn.addEventListener("click", () => {
    els.moveModal.classList.add("hidden");
  });

  els.selDeleteBtn.addEventListener("click", () => {
    const count = state.selectedIds.size;
    state.selectedIds.forEach((id) => {
      folderOverrides[id] = state.activeFolder === "deleted" ? "__removed__" : "deleted";
    });
    exitSelectionMode();
    showToast("Deleted " + count + (count === 1 ? " conversation" : " conversations"));
  });

  els.selArchiveBtn.addEventListener("click", () => {
    const count = state.selectedIds.size;
    state.selectedIds.forEach((id) => {
      folderOverrides[id] = "archive";
    });
    exitSelectionMode();
    showToast("Archived " + count + (count === 1 ? " conversation" : " conversations"));
  });

  els.selTabBtn.addEventListener("click", () => {
    const nextTab = state.activeTab === "focused" ? "other" : "focused";
    const count = state.selectedIds.size;
    state.selectedIds.forEach((id) => {
      tabOverrides[id] = nextTab;
    });
    exitSelectionMode();
    showToast("Moved " + count + " to " + (nextTab === "focused" ? "Focused" : "Other"));
  });

  els.selMoreBtn.addEventListener("click", () => {
    showToast(state.selectedIds.size + " selected • choose an action");
  });

  render();
})();
