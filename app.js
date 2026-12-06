(function () {
  const STORAGE_KEY = "dummymail_custom_overrides_v1";
  const DEFAULT_ICON_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>';

  const baseConfig = window.APP_CONFIG || {};
  let customOverrides = loadOverrides();
  const readStateOverrides = {};
  let state = {
    activeFolder: "inbox",
    filter: "all",
    searchQuery: "",
    selectedEmailId: null,
    pendingLogoUrl: null
  };

  const els = {
    themeMeta: document.getElementById("theme-color-meta"),
    headerFolderTitle: document.getElementById("header-folder-title"),
    headerAppName: document.getElementById("header-app-name"),
    headerLogo: document.getElementById("header-logo"),
    accountBtn: document.getElementById("account-btn"),
    accountAvatarText: document.getElementById("account-avatar-text"),
    accountEmailBadge: document.getElementById("account-email-badge"),
    searchBar: document.getElementById("search-bar"),
    searchInput: document.getElementById("search-input"),
    searchToggleBtn: document.getElementById("search-toggle-btn"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    filterStrip: document.getElementById("filter-strip"),
    filterPills: Array.from(document.querySelectorAll(".filter-pill")),
    listView: document.getElementById("list-view"),
    emailList: document.getElementById("email-list"),
    emptyState: document.getElementById("empty-state"),
    emptyIcon: document.getElementById("empty-icon"),
    emptyTitle: document.getElementById("empty-title"),
    emptyDesc: document.getElementById("empty-desc"),
    detailView: document.getElementById("detail-view"),
    detailBackBtn: document.getElementById("detail-back-btn"),
    detailUnreadBtn: document.getElementById("detail-unread-btn"),
    detailSubject: document.getElementById("detail-subject"),
    detailAvatar: document.getElementById("detail-avatar"),
    detailSender: document.getElementById("detail-sender"),
    detailTime: document.getElementById("detail-time"),
    detailRecipient: document.getElementById("detail-recipient"),
    detailContent: document.getElementById("detail-content"),
    drawer: document.getElementById("drawer"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    drawerLogo: document.getElementById("drawer-logo"),
    drawerAppName: document.getElementById("drawer-app-name"),
    drawerEmail: document.getElementById("drawer-email"),
    folderList: document.getElementById("folder-list"),
    menuBtn: document.getElementById("menu-btn"),
    navMailBtn: document.getElementById("nav-mail-btn"),
    navFoldersBtn: document.getElementById("nav-folders-btn"),
    navCustomizeBtn: document.getElementById("nav-customize-btn"),
    drawerCustomizeBtn: document.getElementById("drawer-customize-btn"),
    customizeModal: document.getElementById("customize-modal"),
    customizeCloseBtn: document.getElementById("customize-close-btn"),
    customizeForm: document.getElementById("customize-form"),
    inputAppName: document.getElementById("input-app-name"),
    inputAccountName: document.getElementById("input-account-name"),
    inputAccountEmail: document.getElementById("input-account-email"),
    inputLogoFile: document.getElementById("input-logo-file"),
    modalLogoPreview: document.getElementById("modal-logo-preview"),
    clearLogoBtn: document.getElementById("clear-logo-btn"),
    resetConfigBtn: document.getElementById("reset-config-btn"),
    copyConfigBtn: document.getElementById("copy-config-btn"),
    composeBtn: document.getElementById("compose-btn"),
    composeModal: document.getElementById("compose-modal"),
    composeCloseBtn: document.getElementById("compose-close-btn"),
    composeDismissBtn: document.getElementById("compose-dismiss-btn"),
    composeFrom: document.getElementById("compose-from"),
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

  function applyPlaceholders(value, tokens) {
    return String(value || "")
      .replace(/\{domain\}/g, tokens.domain)
      .replace(/\{userEmail\}/g, tokens.userEmail)
      .replace(/\{userName\}/g, tokens.userName);
  }

  function getEffectiveConfig() {
    const appName = customOverrides.appName || baseConfig.appName || "Dummymail";
    const accountName = customOverrides.accountName || baseConfig.accountName || "Demo User";
    const accountEmail = customOverrides.accountEmail || baseConfig.accountEmail || "user@example.com";
    const domain = getEmailDomain(accountEmail);
    const tokens = {
      domain,
      userEmail: accountEmail,
      userName: accountName
    };
    const rawEmails = Array.isArray(baseConfig.emails) ? baseConfig.emails : [];
    const emails = rawEmails.map((email) => {
      const unread =
        Object.prototype.hasOwnProperty.call(readStateOverrides, email.id)
          ? readStateOverrides[email.id]
          : Boolean(email.unread);
      return {
        ...email,
        unread,
        sender: applyPlaceholders(email.sender, tokens),
        senderEmail: applyPlaceholders(email.senderEmail, tokens),
        to: applyPlaceholders(email.to || accountEmail, tokens),
        subject: applyPlaceholders(email.subject, tokens),
        preview: applyPlaceholders(email.preview, tokens),
        body: applyPlaceholders(email.body, tokens)
      };
    });

    return {
      appName,
      accountName,
      accountEmail,
      domain,
      logoUrl:
        customOverrides.logoUrl !== undefined
          ? customOverrides.logoUrl
          : baseConfig.logoUrl || "",
      accentColor: baseConfig.accentColor || "#0f6cbd",
      folders: Array.isArray(baseConfig.folders) ? baseConfig.folders : [],
      emails
    };
  }

  function getInitials(name) {
    const parts = String(name || "U").trim().split(/\s+/);
    return parts
      .slice(0, 2)
      .map((part) => part[0] || "")
      .join("")
      .toUpperCase() || "U";
  }

  function renderLogoInto(container, logoUrl, altText) {
    container.innerHTML = "";
    if (logoUrl) {
      const img = document.createElement("img");
      img.src = logoUrl;
      img.alt = altText;
      container.appendChild(img);
    } else {
      container.innerHTML = DEFAULT_ICON_SVG;
    }
  }

  function getActiveFolderObj(cfg) {
    return cfg.folders.find((f) => f.id === state.activeFolder) || cfg.folders[0] || { id: "inbox", label: "Inbox" };
  }

  function getVisibleEmails(cfg) {
    const query = state.searchQuery.trim().toLowerCase();
    return cfg.emails.filter((email) => {
      if ((email.folder || "inbox") !== state.activeFolder) return false;
      if (state.filter === "unread" && !email.unread) return false;
      if (!query) return true;
      return [email.sender, email.senderEmail, email.subject, email.body]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(query));
    });
  }

  function renderBranding(cfg) {
    document.title = cfg.appName;
    document.documentElement.style.setProperty("--accent", cfg.accentColor);
    if (els.themeMeta) els.themeMeta.setAttribute("content", cfg.accentColor);

    const folderObj = getActiveFolderObj(cfg);
    els.headerFolderTitle.textContent = folderObj.label;
    els.headerAppName.textContent = cfg.appName;
    els.drawerAppName.textContent = cfg.appName;
    els.drawerEmail.textContent = cfg.accountEmail;
    els.accountEmailBadge.textContent = cfg.accountEmail;
    els.accountAvatarText.textContent = getInitials(cfg.accountName);
    els.composeFrom.value = cfg.accountEmail;

    renderLogoInto(els.headerLogo, cfg.logoUrl, cfg.appName + " logo");
    renderLogoInto(els.drawerLogo, cfg.logoUrl, cfg.appName + " logo");
    els.emptyIcon.innerHTML = DEFAULT_ICON_SVG;
  }

  function renderFolders(cfg) {
    els.folderList.innerHTML = "";
    cfg.folders.forEach((folder) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "folder-btn" + (folder.id === state.activeFolder ? " active" : "");

      const count = cfg.emails.filter((m) => (m.folder || "inbox") === folder.id).length;
      const labelSpan = document.createElement("span");
      labelSpan.textContent = folder.label;
      const countSpan = document.createElement("span");
      countSpan.className = "folder-count";
      countSpan.textContent = count > 0 ? String(count) : "";

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);
      btn.addEventListener("click", () => {
        state.activeFolder = folder.id;
        state.selectedEmailId = null;
        closeDrawer();
        render();
      });
      li.appendChild(btn);
      els.folderList.appendChild(li);
    });
  }

  function renderEmailList(cfg) {
    const emails = getVisibleEmails(cfg);
    els.emailList.innerHTML = "";

    if (emails.length === 0) {
      const folderObj = getActiveFolderObj(cfg);
      els.emptyState.classList.remove("hidden");
      els.emptyTitle.textContent = state.searchQuery
        ? "No matching messages"
        : "Nothing in " + folderObj.label;
      els.emptyDesc.textContent = state.searchQuery
        ? "Try another search term."
        : "Messages you add later will appear here.";
      return;
    }

    els.emptyState.classList.add("hidden");
    emails.forEach((email) => {
      const li = document.createElement("li");
      li.className = "email-item" + (email.unread ? " unread" : "");

      const isOutgoing = state.activeFolder === "sent" || state.activeFolder === "drafts";
      const displayPeer = isOutgoing ? "To: " + (email.to || "Unknown") : email.sender || email.senderEmail || "Unknown";

      const avatar = document.createElement("div");
      avatar.className = "sender-avatar";
      avatar.textContent = getInitials(isOutgoing ? email.to : email.sender || email.senderEmail);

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

      const subject = document.createElement("div");
      subject.className = "email-subject";
      subject.textContent = email.subject || "(No subject)";

      const preview = document.createElement("div");
      preview.className = "email-preview";
      preview.textContent = email.preview || email.body || "";

      body.appendChild(top);
      body.appendChild(subject);
      body.appendChild(preview);

      li.appendChild(avatar);
      li.appendChild(body);
      li.addEventListener("click", () => {
        readStateOverrides[email.id] = false;
        state.selectedEmailId = email.id;
        render();
      });

      els.emailList.appendChild(li);
    });
  }

  function renderDetail(cfg) {
    const email = cfg.emails.find((m) => m.id === state.selectedEmailId);
    if (!email) {
      els.detailView.classList.add("hidden");
      els.listView.classList.remove("hidden");
      els.filterStrip.classList.remove("hidden");
      return;
    }

    els.listView.classList.add("hidden");
    els.filterStrip.classList.add("hidden");
    els.detailView.classList.remove("hidden");

    els.detailSubject.textContent = email.subject || "(No subject)";
    els.detailAvatar.textContent = getInitials(email.sender || email.senderEmail);
    els.detailSender.textContent = email.sender || email.senderEmail || "Unknown";
    els.detailTime.textContent = email.time || "";
    els.detailRecipient.textContent =
      (email.senderEmail ? email.senderEmail + " -> " : "") +
      "To: " +
      (email.to || cfg.accountEmail);
    els.detailContent.textContent = email.body || "";
  }

  function render() {
    const cfg = getEffectiveConfig();
    renderBranding(cfg);
    renderFolders(cfg);
    renderEmailList(cfg);
    renderDetail(cfg);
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
    els.inputAccountName.value = cfg.accountName;
    els.inputAccountEmail.value = cfg.accountEmail;
    els.inputLogoFile.value = "";
    state.pendingLogoUrl = cfg.logoUrl;
    renderLogoInto(els.modalLogoPreview, state.pendingLogoUrl, "Logo preview");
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
      accountName: els.inputAccountName.value.trim() || cfg.accountName,
      accountEmail: els.inputAccountEmail.value.trim() || cfg.accountEmail,
      logoUrl: state.pendingLogoUrl !== null ? state.pendingLogoUrl : cfg.logoUrl,
      accentColor: cfg.accentColor,
      folders: cfg.folders,
      emails: Array.isArray(baseConfig.emails) ? baseConfig.emails : []
    };
    return "window.APP_CONFIG = " + JSON.stringify(exported, null, 2) + ";\n";
  }

  // Event bindings
  els.menuBtn.addEventListener("click", openDrawer);
  els.navFoldersBtn.addEventListener("click", openDrawer);
  els.drawerBackdrop.addEventListener("click", closeDrawer);

  els.navMailBtn.addEventListener("click", () => {
    state.selectedEmailId = null;
    closeDrawer();
    render();
  });

  els.accountBtn.addEventListener("click", openCustomizeModal);
  els.navCustomizeBtn.addEventListener("click", openCustomizeModal);
  els.drawerCustomizeBtn.addEventListener("click", () => {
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

  els.filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      state.filter = pill.dataset.filter;
      els.filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
      render();
    });
  });

  els.detailBackBtn.addEventListener("click", () => {
    state.selectedEmailId = null;
    render();
  });

  els.detailUnreadBtn.addEventListener("click", () => {
    const cfg = getEffectiveConfig();
    const email = cfg.emails.find((m) => m.id === state.selectedEmailId);
    if (email) {
      readStateOverrides[email.id] = true;
      state.selectedEmailId = null;
      render();
      showToast("Marked as unread");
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

  els.customizeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    saveOverrides({
      appName: els.inputAppName.value.trim() || "Dummymail",
      accountName: els.inputAccountName.value.trim() || "Demo User",
      accountEmail: els.inputAccountEmail.value.trim() || "user@example.com",
      logoUrl: state.pendingLogoUrl || ""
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
    els.composeModal.classList.add("hidden");
  });

  render();
})();
