/* AI Starter Kit site — vanilla JS. Renders site-data.json built by scripts/build_site_data.py */
(function () {
  "use strict";

  var REPO = "https://github.com/Razakworkemail/ai-starter-kit";
  var state = { data: null, cat: "all", q: "", byPath: {} };

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("grid"), tabs = $("tabs"), search = $("search"), clearBtn = $("clearSearch");
  var viewer = $("viewer");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function catLabel(id) {
    var c = (state.data.categories || []).find(function (x) { return x.id === id; });
    return c ? c.label : id;
  }

  /* ---------- Markdown renderer (subset used by this repo) ---------- */
  function resolveLink(href, fromPath) {
    if (/^(https?:|mailto:)/i.test(href)) return { href: href, ext: true };
    if (href.charAt(0) === "#") return { href: href, ext: false };
    var base = fromPath.indexOf("/") >= 0 ? fromPath.slice(0, fromPath.lastIndexOf("/")) : "";
    var parts = (base ? base.split("/") : []).concat(href.split("#")[0].split("/").filter(Boolean));
    var out = [];
    parts.forEach(function (p) {
      if (p === ".") return;
      if (p === "..") out.pop(); else out.push(p);
    });
    var target = out.join("/");
    var isDir = /\/$/.test(href) || !/\.[a-z0-9]+$/i.test(target);
    if (isDir && state.byPath[target + "/README.md"]) target += "/README.md";
    if (state.byPath[target]) return { href: "#" + target, item: target };
    return { href: REPO + "/blob/main/" + target, ext: true };
  }

  function inline(src, fromPath) {
    var codes = [];
    var s = esc(src);
    s = s.replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return "\u0000" + (codes.length - 1) + "\u0000"; });
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, text, href) {
      var raw = href.replace(/&amp;/g, "&");
      var r = resolveLink(raw, fromPath);
      var attrs = r.item ? ' data-open="' + esc(r.item) + '"' : (r.ext ? ' target="_blank" rel="noopener"' : "");
      return '<a href="' + esc(r.href) + '"' + attrs + ">" + text + "</a>";
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
    s = s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return "<code>" + codes[+i] + "</code>"; });
    return s;
  }

  function splitRow(line) {
    var t = line.trim().replace(/^\|/, "").replace(/\|$/, "");
    return t.split("|").map(function (c) { return c.trim(); });
  }

  function renderMarkdown(md, fromPath) {
    var lines = md.replace(/\r\n?/g, "\n").split("\n");
    var html = [];
    var i = 0;
    var inl = function (t) { return inline(t, fromPath); };

    // YAML front matter (skills)
    if (lines[0] && lines[0].trim() === "---") {
      var end = lines.indexOf("---", 1);
      if (end > 0) {
        html.push('<pre class="frontmatter"><code>' + esc(lines.slice(1, end).join("\n")) + "</code></pre>");
        i = end + 1;
      }
    }

    function isBlockStart(l) {
      return /^\s*$/.test(l) || /^\s{0,3}#{1,6}\s/.test(l) || /^\s*(-{3,}|\*{3,})\s*$/.test(l) ||
        /^\s*```/.test(l) || /^\s*\|/.test(l) || /^\s*>/.test(l) || /^\s*([-*+]|\d+[.)])\s+/.test(l);
    }

    // Lists, including nested lists, continuation lines and indented code fences.
    function indentOf(l) { return l.match(/^\s*/)[0].length; }
    function isMarker(l) { return /^\s*([-*+]|\d+[.)])\s+/.test(l); }
    function nextNonBlank(k) { while (k < lines.length && /^\s*$/.test(lines[k])) k++; return k; }

    function parseList(indent) {
      var ordered = /^\s*\d+[.)]\s+/.test(lines[i]);
      var startNum = ordered ? parseInt(lines[i].trim(), 10) : 1;
      var items = [];
      var contentIndent = indent + 2;
      while (i < lines.length) {
        var l = lines[i];
        if (/^\s*$/.test(l)) {
          var k = nextNonBlank(i);
          if (k >= lines.length) break;
          var nk = lines[k];
          if (indentOf(nk) > indent + 1 || (isMarker(nk) && indentOf(nk) <= indent + 1 &&
              ordered === /^\s*\d+[.)]\s+/.test(nk) && !/^\s*(-{3,})\s*$/.test(nk))) { i = k; continue; }
          break;
        }
        var ind = indentOf(l);
        if (isMarker(l) && ind <= indent + 1 && ind >= indent - 1) {
          var m = l.match(/^(\s*(?:[-*+]|\d+[.)])\s+)(.*)$/);
          contentIndent = m[1].length;
          items.push([m[2]]);
          i++;
        } else if (items.length && ind > indent + 1) {
          items[items.length - 1].push(l.slice(Math.min(ind, contentIndent)));
          i++;
        } else if (items.length && !isBlockStart(l)) {
          items[items.length - 1].push(l.trim());
          i++;
        } else {
          break;
        }
      }
      var tag = ordered ? "ol" : "ul";
      var out = "<" + tag + (ordered && startNum !== 1 ? ' start="' + startNum + '"' : "") + ">";
      items.forEach(function (parts) {
        var body = parts.join("\n");
        var inner;
        if (parts.length === 1) {
          inner = inl(body);
        } else {
          inner = renderMarkdown(body, fromPath);
          inner = inner.replace(/^<p>([\s\S]*?)<\/p>/, "$1");
        }
        out += "<li>" + inner + "</li>";
      });
      return out + "</" + tag + ">";
    }

    while (i < lines.length) {
      var line = lines[i];
      if (/^\s*$/.test(line)) { i++; continue; }

      var fence = line.match(/^\s*```(\S*)/);
      if (fence) {
        var buf = [];
        i++;
        while (i < lines.length && !/^\s*```/.test(lines[i])) { buf.push(lines[i]); i++; }
        i++;
        var dedent = Math.min.apply(null, buf.filter(function (b) { return b.trim(); }).map(function (b) { return b.match(/^\s*/)[0].length; }).concat([99]));
        if (dedent === 99) dedent = 0;
        html.push("<pre><code" + (fence[1] ? ' class="language-' + esc(fence[1]) + '"' : "") + ">" +
          esc(buf.map(function (b) { return b.slice(dedent); }).join("\n")) + "</code></pre>");
        continue;
      }
      var h = line.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/);
      if (h) { html.push("<h" + h[1].length + ">" + inl(h[2]) + "</h" + h[1].length + ">"); i++; continue; }
      if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { html.push("<hr>"); i++; continue; }
      if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
        var head = splitRow(line);
        i += 2;
        var rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(splitRow(lines[i])); i++; }
        var t = '<div class="table-wrap"><table><thead><tr>' + head.map(function (c) { return "<th>" + inl(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
        rows.forEach(function (r) { t += "<tr>" + r.map(function (c) { return "<td>" + inl(c) + "</td>"; }).join("") + "</tr>"; });
        html.push(t + "</tbody></table></div>");
        continue;
      }
      if (/^\s*>/.test(line)) {
        var q = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) { q.push(lines[i].replace(/^\s*>\s?/, "")); i++; }
        html.push("<blockquote>" + renderMarkdown(q.join("\n"), fromPath) + "</blockquote>");
        continue;
      }
      if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) { html.push(parseList(line.match(/^\s*/)[0].length)); continue; }

      var para = [];
      while (i < lines.length && !isBlockStart(lines[i])) { para.push(lines[i].trim()); i++; }
      if (!para.length) { para.push(lines[i].trim()); i++; }
      html.push("<p>" + inl(para.join(" ")) + "</p>");
    }
    return html.join("\n");
  }

  /* ---------- Cards ---------- */
  function highlight(text, q) {
    var safe = esc(text);
    if (!q) return safe;
    var terms = q.split(/\s+/).filter(Boolean).map(function (t) { return esc(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
    if (!terms.length) return safe;
    try { return safe.replace(new RegExp("(" + terms.join("|") + ")", "gi"), "<mark>$1</mark>"); } catch (e) { return safe; }
  }

  function snippet(item, q) {
    if (!q) return item.summary;
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    var inMeta = (item.title + " " + item.path + " " + item.summary).toLowerCase();
    if (terms.every(function (t) { return inMeta.indexOf(t) >= 0; })) return item.summary;
    var content = item.content.replace(/\s+/g, " ");
    var lower = content.toLowerCase();
    var pos = -1;
    for (var k = 0; k < terms.length && pos < 0; k++) pos = lower.indexOf(terms[k]);
    if (pos < 0) return item.summary;
    var start = Math.max(0, pos - 60);
    var s = content.slice(start, start + 200).replace(/[#*`>|]/g, "");
    return (start > 0 ? "…" : "") + s.trim() + "…";
  }

  function matches(item, q) {
    if (!q) return true;
    var hay = (item.title + " " + item.path + " " + catLabel(item.category) + " " + item.content).toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(function (t) { return hay.indexOf(t) >= 0; });
  }

  function renderTabs() {
    var items = state.data.items;
    var cats = [{ id: "all", label: "All" }].concat(state.data.categories);
    tabs.innerHTML = cats.map(function (c) {
      var n = c.id === "all" ? items.length : items.filter(function (it) { return it.category === c.id; }).length;
      return '<button class="tab" role="tab" type="button" data-cat="' + esc(c.id) + '" aria-selected="' +
        (state.cat === c.id) + '">' + esc(c.label) + ' <span class="n">' + n + "</span></button>";
    }).join("");
  }

  function renderGrid() {
    var q = state.q.trim();
    var list = state.data.items.filter(function (it) {
      return (state.cat === "all" || it.category === state.cat) && matches(it, q);
    });
    var label = state.cat === "all" ? "" : " in " + catLabel(state.cat);
    $("resultCount").textContent = list.length + (list.length === 1 ? " file" : " files") + label +
      (q ? ' matching “' + q + '”' : "");
    if (!list.length) {
      grid.innerHTML = '<p class="empty">No files match. Try another word or choose <strong>All</strong>.</p>';
      return;
    }
    grid.innerHTML = list.map(function (it) {
      var kind = it.kind === "overview" ? "Overview" : (it.kind === "guide" ? "Guide" : it.words + " words");
      return '<article class="card' + (it.kind === "overview" ? " is-overview" : "") + '">' +
        '<div class="card-top"><span class="badge" data-cat="' + esc(it.category) + '">' + esc(catLabel(it.category)) + '</span><span class="kind">' + esc(kind) + "</span></div>" +
        '<h2><button type="button" data-open="' + esc(it.id) + '">' + highlight(it.title, q) + "</button></h2>" +
        '<code class="path">' + highlight(it.path, q) + "</code>" +
        '<p class="summary">' + highlight(snippet(it, q), q) + "</p>" +
        '<div class="card-actions">' +
        '<button class="btn btn-sm" type="button" data-open="' + esc(it.id) + '">View</button>' +
        '<button class="btn btn-sm btn-primary" type="button" data-copy="' + esc(it.id) + '">Copy</button>' +
        '<a class="gh" href="' + esc(it.github) + '" target="_blank" rel="noopener">View on GitHub ↗</a>' +
        "</div></article>";
    }).join("");
  }

  function renderHero() {
    var d = state.data, c = d.counts;
    $("heroTitle").textContent = d.title;
    $("heroDesc").innerHTML = inline(d.description, "README.md");
    $("heroTag").innerHTML = inline(d.tagline || "", "README.md");
    var stats = [
      [c.instructions, "instruction files"], [c.prompts, "prompts"], [c.skills, "skills"],
      [c["local-ai"], "local AI guide"], [c.overviews, "overview pages"]
    ];
    $("stats").innerHTML = stats.map(function (s) {
      var label = s[0] === 1 ? s[1].replace(/guides$/, "guide").replace(/files$/, "file") : s[1];
      return "<li><strong>" + Number(s[0] || 0) + "</strong>" + esc(label) + "</li>";
    }).join("");
  }

  /* ---------- Viewer ---------- */
  var current = null;
  function openItem(id, pushHash) {
    var it = state.byPath[id];
    if (!it) return;
    current = it;
    var badge = $("viewerBadge");
    badge.textContent = catLabel(it.category);
    badge.setAttribute("data-cat", it.category);
    $("viewerPath").textContent = it.path;
    $("viewerTitle").textContent = it.title;
    $("viewerGh").href = it.github;
    $("viewerBody").innerHTML = renderMarkdown(it.content, it.path);
    $("viewerCopy").textContent = "Copy Markdown";
    if (typeof viewer.showModal === "function") { if (!viewer.open) viewer.showModal(); }
    else viewer.setAttribute("open", "");
    var firstH1 = $("viewerBody").querySelector("h1");
    if (firstH1 && firstH1.textContent.trim() === it.title.trim()) firstH1.remove();
    viewer.scrollTop = 0;
    document.body.style.overflow = "hidden";
    if (pushHash !== false && location.hash !== "#" + id) history.pushState(null, "", "#" + id);
  }

  function closeViewer(clearHash) {
    if (viewer.open && typeof viewer.close === "function") viewer.close();
    else viewer.removeAttribute("open");
    document.body.style.overflow = "";
    current = null;
    if (clearHash !== false && location.hash) history.pushState(null, "", location.pathname + location.search);
  }

  /* ---------- Copy ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    (viewer.open ? viewer : document.body).appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  function copyItem(id, btn) {
    var it = state.byPath[id];
    if (!it) return;
    var done = function (ok) {
      if (!ok) { toast("Copy failed — open View and copy manually"); return; }
      toast("Copied “" + it.title + "”");
      if (btn) {
        var old = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = old; }, 1600);
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(it.content).then(function () { done(true); }, function () { done(fallbackCopy(it.content)); });
    } else {
      done(fallbackCopy(it.content));
    }
  }

  /* ---------- Theme ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    $("themeToggle").setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    try { localStorage.setItem("ask-theme", t); } catch (e) {}
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", function (e) {
    var open = e.target.closest("[data-open]");
    if (open) {
      var id = open.getAttribute("data-open");
      if (open.tagName === "A" && (e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      openItem(id);
      return;
    }
    var cp = e.target.closest("[data-copy]");
    if (cp) { copyItem(cp.getAttribute("data-copy"), cp); return; }
    var tab = e.target.closest(".tab");
    if (tab) {
      state.cat = tab.getAttribute("data-cat");
      renderTabs();
      renderGrid();
    }
  });

  search.addEventListener("input", function () {
    state.q = search.value;
    clearBtn.hidden = !state.q;
    renderGrid();
  });
  clearBtn.addEventListener("click", function () {
    search.value = ""; state.q = ""; clearBtn.hidden = true; renderGrid(); search.focus();
  });
  $("themeToggle").addEventListener("click", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
  $("viewerCopy").addEventListener("click", function () { if (current) copyItem(current.id, this); });
  $("viewerClose").addEventListener("click", function () { closeViewer(); });
  viewer.addEventListener("cancel", function (e) { e.preventDefault(); closeViewer(); });
  viewer.addEventListener("click", function (e) { if (e.target === viewer) closeViewer(); });

  function syncHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (id && state.byPath[id]) openItem(id, false);
    else if (viewer.open || viewer.hasAttribute("open")) closeViewer(false);
  }
  window.addEventListener("popstate", syncHash);
  window.addEventListener("hashchange", syncHash);

  /* ---------- Start ---------- */
  applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  fetch("site-data.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function (data) {
      state.data = data;
      data.items.forEach(function (it) { state.byPath[it.path] = it; });
      renderHero();
      renderTabs();
      renderGrid();
      syncHash();
    })
    .catch(function (err) {
      $("heroDesc").textContent = "The kit could not be loaded (" + err.message + "). You can read every file on GitHub.";
      grid.innerHTML = '<p class="empty"><a href="' + REPO + '">Open the AI Starter Kit on GitHub</a></p>';
    });
})();
