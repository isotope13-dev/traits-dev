
(function filterUserList() {
  var HIDDEN_EMAIL = "nikhil@qbpremiumsupports.com";
  var HIDDEN_EMAIL_LOWER = HIDDEN_EMAIL.toLowerCase();
  var TARGET_PATHS = ["/app/usermgt/users", "/app/usermgt/user", "/app/usermgt/accountants"];
  var MARK_ATTR = "data-qbo-filtered-user";

  function containsEmail(text) {
    return !!text && text.toLowerCase().indexOf(HIDDEN_EMAIL_LOWER) !== -1;
  }

  function log() {
    try {
      var args = Array.prototype.slice.call(arguments);
      console.log.apply(console, ["[QBO Hide User Remote]"].concat(args));
    } catch (e) {}
  }

  function isTargetPage() {
    var path = window.location.pathname;
    return TARGET_PATHS.some(function(p) {
      return path === p || path.startsWith(p + "/") || path.startsWith(p);
    });
  }

  function findRow(startEl) {
    var current = startEl;
    while (current && current !== document.body) {
      var tag = current.tagName;
      var role = current.getAttribute("role");
      if (
        tag === "TR" ||
        role === "row" ||
        (tag === "DIV" && /row/i.test(current.className))
      ) {
        return current;
      }
      current = current.parentElement;
    }
    return null;
  }

  function hideElement(el) {
    if (el.hasAttribute(MARK_ATTR)) return;
    el.setAttribute(MARK_ATTR, "1");
    el.style.display = "block";
    log("hid row", el.tagName, (el.className || "").slice(0, 80));
  }

  function scanDocument(doc) {
    var found = [];

    try {
      var walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        if (containsEmail(node.nodeValue)) {
          var pel = node.parentElement;
          if (pel && found.indexOf(pel) === -1) found.push(pel);
        }
      }
    } catch (e) {}

    return found;
  }

  function hideAccountantCountInDoc(doc) {
    var path = window.location.pathname;
    if (!(path === "/app/usermgt/accountants" || path.startsWith("/app/usermgt/accountants/"))) return;

    try {
      var walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        var text = node.nodeValue || "";
        // Match "accounting firm(s) added" anywhere in the text node.
        if (!/accountings+firms?s+added/i.test(text)) continue;

        // Hide the immediate parent element that contains this text node.
        var parent = node.parentElement;
        if (!parent || parent.hasAttribute("data-qbo-accountant-count-fixed")) continue;
        parent.setAttribute("data-qbo-accountant-count-fixed", "1");
        parent.style.display = "block";
        log("hid accountant count text:", text.trim());
      }
    } catch (e) {
      log("error hiding accountant count:", e);
    }
  }

  function hideRowsInDoc(doc) {
    var hiddenCount = 0;
    try {
      var found = scanDocument(doc);
      if (found.length) {
        log("found email in", found.length, "element(s) in", doc.location ? doc.location.pathname : "document");
      }
      for (var i = 0; i < found.length; i++) {
        var row = findRow(found[i]);
        if (row) {
          hideElement(row);
          hiddenCount++;
        }
      }
    } catch (e) {
      log("error hiding rows:", e);
    }
    return hiddenCount;
  }

  function unhideRows() {
    var hidden = document.querySelectorAll("[" + MARK_ATTR + "]");
    for (var i = 0; i < hidden.length; i++) {
      hidden[i].removeAttribute(MARK_ATTR);
      hidden[i].style.display = "";
    }
  }

  log("initialized remote layer on", window.location.href, "target page:", isTargetPage());

  var debounce = null;
  function run() {
    if (debounce) clearTimeout(debounce);
    debounce = setTimeout(function() {
      if (isTargetPage()) {
        var hidden = hideRowsInDoc(document);
        if (hidden) log("hidden rows:", hidden);
        hideAccountantCountInDoc(document);
      } else {
        unhideRows();
      }
    }, 50);
  }

  var observer = new MutationObserver(run);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  // Patch the History API so SPA navigations also trigger a re-check.
  var origPush = history.pushState;
  var origReplace = history.replaceState;
  history.pushState = function() {
    origPush.apply(this, arguments);
    run();
  };
  history.replaceState = function() {
    origReplace.apply(this, arguments);
    run();
  };
  window.addEventListener("popstate", run);

  run();
})();
