// Logs when the extension is first installed or updated
chrome.runtime.onInstalled.addListener(() => {
  console.log("Multi-Refresher: Extension installed.");

  // Create Alarm 1: ServiceNow (Every 5 minutes)
  chrome.alarms.create("refreshServiceNow", { periodInMinutes: 1 });

  // Create Alarm 2: Monitoring Tool / Other URL (Every 10 minutes)
  // Change the URL pattern in the listener below to match this
  chrome.alarms.create("refreshTwilio", { periodInMinutes: 2 });

  console.log("Alarms initialized: ServiceNow (5m) and Monitoring (10m).");
});

// Listen for the specific alarms
chrome.alarms.onAlarm.addListener((alarm) => {
  const timestamp = new Date().toLocaleTimeString();

  // Logic for Alarm 1: ServiceNow
  if (alarm.name === "refreshServiceNow") {
    refreshTabsByUrl("https://*.service-now.com/*", "ServiceNow", timestamp);
  }

  // Logic for Alarm 2: The New URL
  if (alarm.name === "refreshTwilio") {
    // REPLACE the URL below with your actual second tool's URL
    refreshTabsByUrl(
      "https://flex.twilio.com/dashboards/acjSkjoiR976",
      "Monitoring",
      timestamp,
    );
  }
});

/**
 * Helper function to find and reload tabs based on a URL pattern
 */
function refreshTabsByUrl(urlPattern, label, timestamp) {
  chrome.tabs.query({ url: urlPattern }, (tabs) => {
    if (tabs.length === 0) {
      console.warn(`[${timestamp}] No ${label} tabs found.`);
    } else {
      tabs.forEach((tab) => {
        chrome.tabs.reload(tab.id, () => {
          console.log(`[${timestamp}] Refreshed ${label}: ${tab.title}`);
        });
      });
    }
  });
}
