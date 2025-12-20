// const LINKEDIN_DOMAIN = 'https://www.linkedin.com';

// chrome.sidePanel
//     .setPanelBehavior({ openPanelOnActionClick: false })
//     .catch((error) => console.error(error));

// chrome.tabs.onUpdated.addListener(async (tabId, info, tab) => {
//     // Only run logic when the URL changes
//     if (!info.url) return;

//     try {
//         const url = new URL(info.url);
//         const isLinkedIn = url.origin.includes("linkedin.com");

//         if (isLinkedIn) {
//             // Enable and configure the panel for LinkedIn
//             await chrome.sidePanel.setOptions({
//                 tabId,
//                 path: 'popup.html',
//                 enabled: true
//             });
//             console.log("Side panel enabled for LinkedIn");
//         } else {
//             // Disabling the panel on a non-LinkedIn site 
//             // will cause it to close automatically if it's open.
//             await chrome.sidePanel.setOptions({
//                 tabId,
//                 enabled: false
//             });
//             console.log("Side panel disabled/closed for other site");
//         }
//     } catch (e) {
//         // Handle internal chrome:// pages or invalid URLs
//         await chrome.sidePanel.setOptions({
//             tabId,
//             enabled: false
//         });
//     }
// });
// -------------- new changes--------------

chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true })
    .catch((error) => console.error(error));

// chrome.tabs.onUpdated.addListener(async (tabId, info, tab) => {
//     // Only run logic when the URL changes
//     if (!info.url) return;

//     try {
//         const url = new URL(info.url);
//         const isLinkedIn = url.origin.includes("linkedin.com");

//         if (isLinkedIn) {
//             // Enable and configure the panel for LinkedIn
//             await chrome.sidePanel.setOptions({
//                 tabId,
//                 path: 'popup.html',
//                 enabled: true
//             });
//             console.log("Side panel enabled for LinkedIn");
//         } else {
//             // Disabling the panel on a non-LinkedIn site 
//             // will cause it to close automatically if it's open.
//             await chrome.sidePanel.setOptions({
//                 tabId,
//                 enabled: false
//             });
//             console.log("Side panel disabled/closed for other site");
//         }
//     } catch (e) {
//         // Handle internal chrome:// pages or invalid URLs
//         await chrome.sidePanel.setOptions({
//             tabId,
//             enabled: false
//         });
//     }
// });