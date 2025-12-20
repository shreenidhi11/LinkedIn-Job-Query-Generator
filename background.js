// This opens the side panel when the extension icon is clicked
const LINKEDIN_ORIGIN = 'https://www.linkedin.com';


chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: false })
    .catch((error) => console.error(error));


chrome.tabs.onUpdated.addListener(async (tabId, info, tab) => {
    if (!tab.url) return;
    const url = new URL(tab.url);
    // Enables the side panel on linkedin.com only
    if (url.origin.includes("linkedin.com")) {
        await chrome.sidePanel.setOptions({
            tabId,
            path: 'popup.html',
            enabled: true
        });
    } else {
        // Disables the side panel on all other sites
        await chrome.sidePanel.setOptions({
            tabId,
            enabled: false
        });
    }
});