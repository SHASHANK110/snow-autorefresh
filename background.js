// Logs when the extension is first installed or updated
chrome.runtime.onInstalled.addListener(() => {
  console.log("ServiceNow TV Refresher: Extension installed.");

  // Create the alarm
  chrome.alarms.create("refreshDashboard", { periodInMinutes: 5 });
  console.log(
    "ServiceNow TV Refresher: Alarm 'refreshDashboard' created for every 5 minutes.",
  );
});

// Listen for the alarm and refresh the tab
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "refreshDashboard") {
    const timestamp = new Date().toLocaleTimeString();
    console.log(
      `[${timestamp}] Alarm triggered. Searching for ServiceNow tabs...`,
    );

    chrome.tabs.query({ url: "https://*.service-now.com/*" }, (tabs) => {
      if (tabs.length === 0) {
        console.warn(
          `[${timestamp}] No active ServiceNow tabs found to refresh.`,
        );
      } else {
        tabs.forEach((tab) => {
          chrome.tabs.reload(tab.id, () => {
            console.log(
              `[${timestamp}] Successfully refreshed tab: ${tab.title} (ID: ${tab.id})`,
            );
          });
        });
      }
    });
  }
});
