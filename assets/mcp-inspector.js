(function () {
  "use strict";
  var ENDPOINT = "https://b4e3xh3noc.execute-api.us-east-1.amazonaws.com/prod/mcp";
  var API_KEY = "w9lPxB7nHQ4jJeopddKs74dlJCmPteUF1rsHAANB";
  var statusEl = document.getElementById("mcp-status");
  var resultsEl = document.getElementById("mcp-results");
  var buttons = document.querySelectorAll("[data-mcp-tool]");
  if (!statusEl || !resultsEl || !buttons.length) return;

  function track(name, props) {
    try {
      if (window.amplitude && typeof window.amplitude.track === "function") {
        window.amplitude.track(name, props || {});
      }
    } catch (e) {}
  }
  track("MCP Inspector Viewed", { page: "/mcp/" });

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function entryCard(e) {
    var scope = e.scope ? '<p class="mcp-scope">' + esc(e.scope) + "</p>" : "";
    return '<div class="mcp-card"><p>' + esc(e.claim) + "</p>" + scope +
      '<p class="mcp-meta"><span class="mcp-label">' + esc(e.label) + "</span>" +
      '<a href="' + esc(e.source_url) + '">Read it in context</a></p></div>';
  }

  function render(result) {
    var sc = result.structuredContent || {};
    if (sc.refused) {
      var text = (result.content && result.content[0] && result.content[0].text) || "";
      resultsEl.innerHTML = '<div class="mcp-card mcp-refused"><p>' + esc(text) + "</p></div>";
      return "refused";
    }
    if (sc.essays) {
      var items = sc.essays.map(function (e) {
        var date = e.date ? " (" + esc(e.date) + ")" : "";
        return '<li><a href="' + esc(e.url) + '">' + esc(e.title) + "</a>" + date + "</li>";
      }).join("");
      resultsEl.innerHTML = '<div class="mcp-card"><ul>' + items + "</ul></div>";
      return "served";
    }
    resultsEl.innerHTML = (sc.entries || []).map(entryCard).join("");
    return "served";
  }

  var seq = 0;
  function run(btn) {
    var tool = btn.getAttribute("data-mcp-tool");
    var topic = btn.getAttribute("data-mcp-topic");
    var args = {};
    if (topic) args.topic = topic;
    seq += 1;
    var mine = seq;
    buttons.forEach(function (b) { b.disabled = true; });
    statusEl.textContent = "Calling " + tool + "…";
    resultsEl.innerHTML = "";
    fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": API_KEY,
        "MCP-Protocol-Version": "2025-03-26"
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: mine,
        method: "tools/call",
        params: { name: tool, arguments: args }
      })
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (data) {
      if (mine !== seq) return;
      if (data.error) throw new Error(data.error.message || "error");
      var outcome = render(data.result);
      statusEl.textContent = outcome === "refused"
        ? "The endpoint refused: that is outside the published record."
        : "Served by " + tool + ", with sources.";
      track("MCP Sample Run", { tool_name: tool, outcome_class: outcome });
    }).catch(function () {
      if (mine !== seq) return;
      statusEl.textContent = "The call did not complete. The endpoint may be rate-limited; try again in a moment.";
      track("MCP Sample Run", { tool_name: tool, outcome_class: "error" });
    }).then(function () {
      buttons.forEach(function (b) { b.disabled = false; });
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { run(b); });
  });
})();
