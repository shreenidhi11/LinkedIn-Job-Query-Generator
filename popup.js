// document.getElementById('queryForm').addEventListener('submit', (e) => {
//     e.preventDefault();
//     console.log("Hello")
//     // 1. Get values from the form
//     const jobTitle = document.getElementById('jobTitle').value;
//     // Get the selected radio button value
//     const jobType = document.querySelector('input[name="jobType"]:checked')?.value;
//     const extraSearchString = '("hiring" OR "recruiting" OR "join our team" OR "looking for")'

//     // 2. The logic to generate the query
//     // Example: "Software Engineer" AND ("Full-time" OR "Remote")
//     let generatedQuery = `"${jobTitle}`;
//     let encodedTitle = encodeURIComponent(generatedQuery);

//     if (jobType === "contract") {
//         generatedQuery += ' Contract" AND ' + `${extraSearchString}`;
//     } else if (jobType === "internship") {
//         generatedQuery += ' Internship" AND ' + `${extraSearchString}`;
//     } else {
//         generatedQuery += '" AND ' + `${extraSearchString}`;
//     }

//     const SEARCH_SITES = {
//         linkedIn: (title) => `https://www.linkedin.com/jobs/search/?keywords="${title}"&f_TPR=r86400`,
//         google: (title) => `https://www.google.com/search?q="${title}"+jobs&as_qdr=d`,
//         indeed: (title) => `https://www.indeed.com/jobs?q="${title}"&fromage=1`,
//         glassdoor: (title) => `https://www.glassdoor.com/Job/jobs.htm?sc.keyword="${title}"&fromAge=1`,
//         dice: (title) => `https://www.dice.com/jobs?q="${title}"&filters.postedDate=ONE`
//     };


//     document.getElementById('openAll').addEventListener('click', () => {
//         const title = document.getElementById('jobTitle').value;
//         Object.values(SEARCH_SITES).forEach(sites => {
//             window.open(sites(encodeURIComponent(title)), '_blank');
//         });
//     });

//     // 3. Display the result to the user
//     const resultArea = document.getElementById('result');
//     resultArea.value = generatedQuery;
//     resultArea.style.display = 'block';


//     document.getElementById('copyBtn').addEventListener('click', () => {
//         const btn = document.getElementById('copyBtn');
//         const queryText = document.getElementById('result').value;

//         navigator.clipboard.writeText(queryText).then(() => {
//             // 1. Change the button appearance
//             const originalText = btn.innerText;
//             const originalColor = btn.style.background;
//             btn.innerText = "Copied!";
//             btn.style.background = "green";

//             // 2. Set a timer to change it back after 2 seconds
//             setTimeout(() => {
//                 btn.innerText = originalText;
//                 btn.style.background = originalColor;
//             }, 2000);
//         });
//     });


// });

// 1. Move SEARCH_SITES to the top level so all functions can see it
const SEARCH_SITES = {
    linkedIn: (title) => `https://www.linkedin.com/jobs/search/?keywords="${title}"&f_TPR=r86400`,
    google: (title) => `https://www.google.com/search?q="${title}"+jobs&as_qdr=d`,
    indeed: (title) => `https://www.indeed.com/jobs?q="${title}"&fromage=1`,
    glassdoor: (title) => `https://www.glassdoor.com/Job/jobs.htm?sc.keyword="${title}"&fromAge=1`,
    dice: (title) => `https://www.dice.com/jobs?q="${title}"&filters.postedDate=ONE`
};

// 2. Define openJob globally so HTML onclick can find it
window.openJob = function (siteKey) {
    const title = document.getElementById('jobTitle').value;
    if (!title) return alert("Please enter a job title first");
    const url = SEARCH_SITES[siteKey](encodeURIComponent(title));
    window.open(url, '_blank');
};

// 3. Main Form Submission
document.getElementById('queryForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const jobTitle = document.getElementById('jobTitle').value;
    const jobType = document.querySelector('input[name="jobType"]:checked')?.value;
    const extraSearchString = '("hiring" OR "recruiting" OR "join our team" OR "looking for")';

    // Build readable query for the textarea
    let queryTitle = jobTitle;
    if (jobType === "contract") queryTitle += ' Contract';
    else if (jobType === "internship") queryTitle += ' Internship';

    const finalQuery = `"${queryTitle}" AND ${extraSearchString}`;

    // Display the result
    const resultArea = document.getElementById('result');
    resultArea.value = finalQuery;

    // Show the dashboard now that we have a query
    document.getElementById('resultsDashboard').style.display = 'flex';
    document.getElementById('resultsDashboard').style.flexDirection = 'column';
    document.getElementById('resultsDashboard').style.alignItems = 'center';
    document.getElementById('resultsDashboard').style.color = 'rgb(190, 189, 189)';
        document.getElementById('resultsDashboard').style.fontWeight = '300';
        // document.getElementById('resultsDashboard').style.display = 'block';
});

// 4. "Open All" Listener (Moved OUTSIDE submit)
// document.getElementById('openAll').addEventListener('click', () => {
//     const title = document.getElementById('jobTitle').value;
//     if (!title) return;

//     Object.values(SEARCH_SITES).forEach(getSiteUrl => {
//         window.open(getSiteUrl(encodeURIComponent(title)), '_blank');
//     });
// });

// 5. "Copy" Listener (Moved OUTSIDE submit)
document.getElementById('copyBtn').addEventListener('click', () => {
    const btn = document.getElementById('copyBtn');
    const queryText = document.getElementById('result').value;

    if (!queryText) return;

    navigator.clipboard.writeText(queryText).then(() => {
        const originalText = btn.innerText;
        const originalColor = btn.style.background;
        // fix this issue tomorrow
        // const iconText = 
        btn.innerText = "Copied!";
        btn.style.background = "green";


        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = originalColor;
        }, 2000);
    });
});

// Add this at the bottom of your popup.js, outside of other listeners
document.querySelectorAll('.site-btn').forEach(button => {
    button.addEventListener('click', () => {
        const siteKey = button.getAttribute('data-site');
        const title = document.getElementById('jobTitle').value;

        if (!title) {
            alert("Please enter a job title first");
            return;
        }

        // Use your SEARCH_SITES object from before
        const url = SEARCH_SITES[siteKey](encodeURIComponent(title));
        window.open(url, '_blank');
    });
});

// Automatically update the copyright year
const footer = document.querySelector('.sidebar-footer p');
if (footer) {
    footer.innerHTML = `&copy; ${new Date().getFullYear()} Job Search Dashboard. All rights reserved.`;
}