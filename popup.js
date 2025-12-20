document.getElementById('queryForm').addEventListener('submit', (e) => {
    e.preventDefault();

    // 1. Get values from the form
    const jobTitle = document.getElementById('jobTitle').value;
    // Get the selected radio button value
    const jobType = document.querySelector('input[name="jobType"]:checked')?.value;
    const extraSearchString = '("hiring" OR "recruiting" OR "join our team" OR "looking for")'

    // 2. The logic to generate the query
    // Example: "Software Engineer" AND ("Full-time" OR "Remote")
    let generatedQuery = `"${jobTitle}`;


    if (jobType === "contract") {
        generatedQuery += ' Contract" AND ' + `${extraSearchString}`;
    } else if (jobType === "internship") {
        generatedQuery += ' Internship" AND ' + `${extraSearchString}`;
    } else {
        generatedQuery += '" AND ' + `${extraSearchString}`;
    }


    // 3. Display the result to the user
    const resultArea = document.getElementById('result');
    resultArea.value = generatedQuery;
    resultArea.style.display = 'block';


    document.getElementById('copyBtn').addEventListener('click', () => {
        const btn = document.getElementById('copyBtn');
        const queryText = document.getElementById('result').value;

        navigator.clipboard.writeText(queryText).then(() => {
            // 1. Change the button appearance
            const originalText = btn.innerText;
            const originalColor = btn.style.background;
            btn.innerText = "Copied!";
            btn.style.background = "green";

            // 2. Set a timer to change it back after 2 seconds
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = originalColor;
            }, 2000);
        });
    });
});