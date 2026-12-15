const themeToggle = document.getElementById("theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const themePreferenceKey = "armor-reforged-theme";
const savedTheme = localStorage.getItem(themePreferenceKey);

if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
}

function getCurrentTheme() {
    return document.documentElement.dataset.theme || (systemTheme.matches ? "dark" : "light");
}

function updateThemeToggle() {
    const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
    themeToggle.textContent = `Use ${nextTheme} theme`;
    themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    themeColor.content = getCurrentTheme() === "dark" ? "#090e18" : "#f3f6fb";
}

themeToggle.addEventListener("click", () => {
    const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem(themePreferenceKey, nextTheme);
    updateThemeToggle();
});

systemTheme.addEventListener("change", () => {
    if (!document.documentElement.dataset.theme) {
        updateThemeToggle();
    }
});

updateThemeToggle();

async function loadLatestCommit() {
    const status = document.getElementById("latest-commit-status");
    const message = document.getElementById("latest-commit-message");
    const date = document.getElementById("latest-commit-date");
    const link = document.getElementById("latest-commit-link");

    try {
        const response = await fetch(
            "https://api.github.com/repos/Zyragoon/Armor_Reforged_26.x/commits?per_page=1",
            { headers: { Accept: "application/vnd.github+json" } }
        );

        if (!response.ok) {
            throw new Error(`GitHub API returned ${response.status}`);
        }

        const commits = await response.json();
        const latestCommit = Array.isArray(commits) ? commits[0] : null;
        const commitDate = latestCommit && latestCommit.commit
            && latestCommit.commit.author && latestCommit.commit.author.date;
        const commitMessage = latestCommit && latestCommit.commit
            && latestCommit.commit.message;

        if (!latestCommit || !commitDate || !commitMessage) {
            throw new Error("GitHub returned an unexpected commit response");
        }

        const parsedDate = new Date(commitDate);
        if (Number.isNaN(parsedDate.getTime())) {
            throw new Error("GitHub returned an invalid commit date");
        }

        message.textContent = commitMessage.trim();
        date.textContent = `Committed ${parsedDate.toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric"
        })}`;
        link.href = latestCommit.html_url;
        status.hidden = true;
        message.hidden = false;
        date.hidden = false;
        link.hidden = false;
    } catch (error) {
        console.error("Unable to load the latest GitHub commit.", error);
        status.textContent = "The latest commit could not be loaded. Please try again later.";
    }
}

loadLatestCommit();

async function loadLatestRelease() {
    const downloadLink = document.getElementById("download-release");
    const status = document.getElementById("latest-release-status");

    downloadLink.addEventListener("click", (event) => {
        if (downloadLink.getAttribute("aria-disabled") === "true") {
            event.preventDefault();
        }
    });

    try {
        const response = await fetch(
            "https://api.github.com/repos/Zyragoon/Armor_Reforged_26.x/releases?per_page=1",
            { headers: { Accept: "application/vnd.github+json" } }
        );

        if (!response.ok) {
            throw new Error(`GitHub API returned ${response.status}`);
        }

        const releases = await response.json();
        const latestRelease = Array.isArray(releases) ? releases[0] : null;

        if (!latestRelease) {
            status.textContent = "No GitHub releases are available to download yet.";
            return;
        }

        const asset = Array.isArray(latestRelease.assets)
            ? latestRelease.assets.find((releaseAsset) =>
                releaseAsset.name && releaseAsset.name.toLowerCase().endsWith(".jar"))
            : null;

        if (!asset || !asset.browser_download_url) {
            status.textContent = "The latest GitHub release does not include a .jar file.";
            return;
        }

        const downloadUrl = new URL(asset.browser_download_url);
        if (downloadUrl.protocol !== "https:" || downloadUrl.hostname !== "github.com") {
            throw new Error("GitHub returned an unexpected download URL");
        }

        const releaseName = latestRelease.name || latestRelease.tag_name;
        if (!releaseName) {
            throw new Error("GitHub returned a release without a name or tag");
        }

        downloadLink.href = downloadUrl.href;
        downloadLink.setAttribute("aria-label", `Download ${asset.name} from ${releaseName}`);
        downloadLink.removeAttribute("aria-disabled");
        status.textContent = `Latest release: ${releaseName}`;
    } catch (error) {
        console.error("Unable to load the latest GitHub release.", error);
        status.textContent = "The latest release could not be loaded. Please try again later.";
    }
}

loadLatestRelease();