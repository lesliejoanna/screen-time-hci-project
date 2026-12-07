
// Hide only the panels (not all of main) so the sidebar stays visible on the reward screen.
const dashboardPanels = document.querySelectorAll("main > section");
function setPanelsHidden(isHidden) {
    dashboardPanels.forEach(panel => panel.classList.toggle("hidden", isHidden));
}
const rewardScreen = document.getElementById("reward-screen");
const grantRewardButton = document.getElementById("grant-reward");
const confirmButton = document.getElementById("confirm-reward");
const nextButton = document.getElementById("next-button");
const hoursScreen = document.getElementById("hours-screen");

let selectedReward = null;
function updateChildStatus() {
    const statusBadge = document.getElementById("child-lock-status");

    if (!statusBadge) return;

    const status = ScreenTimeStatus.read();
    statusBadge.textContent = status.label;
    statusBadge.classList.toggle("locked", status.label === "Locked");
    statusBadge.classList.toggle("unlocked", status.label !== "Locked");
    document.getElementById("parent-session-schedule").textContent = status.scheduleNote;
}

if (grantRewardButton && rewardScreen) {
    grantRewardButton.addEventListener("click", () => {
        setPanelsHidden(true);
        rewardScreen.classList.remove("hidden");
    });
}

if (rewardScreen && confirmButton) {
    document.querySelectorAll(".reward-option").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".reward-option").forEach(option => {
                option.classList.remove("selected");
            });

            button.classList.add("selected");
            selectedReward = button.dataset.reward;

            const selectedText = document.getElementById("selected-reward");
            if (selectedText) {
                selectedText.textContent = `Selected: ${selectedReward}`;
            }

            confirmButton.disabled = false;
        });
    });
}

document.getElementById("back-dashboard")?.addEventListener("click", () => {
    rewardScreen.classList.add("hidden");
    setPanelsHidden(false);
});

if (confirmButton && rewardScreen) {
    confirmButton.addEventListener("click", () => {
        if (!selectedReward) return;

    if (selectedReward === "15 minutes" ||
        selectedReward === "30 minutes") {

        const minutes = parseInt(selectedReward, 10);

        const currentMinutes = Number(
            localStorage.getItem("playtimeMinutes") || 0
        );

        localStorage.setItem(
            "playtimeMinutes",
            currentMinutes + minutes
        );

    } else if (selectedReward === "Unlock app") {

        localStorage.setItem("appsUnlocked", "true");

    }

    rewardScreen.classList.add("hidden");
    setPanelsHidden(false);

    updateChildStatus();
    alert("Reward granted successfully!");
});
}

document.getElementById("reset-demo")?.addEventListener("click", () => {
    [
        "childReward",
        "playtimeMinutes",
        "appsUnlocked",
        "playtimeEndTime",
        "playtimeStartTime",
        "screenTimeSetup",
        "screenTimeSession",
        "Routine Name", "savedRoutines",
        "childActivity"
    ].forEach(key => {
        localStorage.removeItem(key);
    });

    updateChildStatus();
    sessionStorage.removeItem("routineDraft");
    selectedReward = null;

    document.querySelectorAll(".reward-option").forEach(button => {
        button.classList.remove("selected");
    });

    const selectedText = document.getElementById("selected-reward");
    if (selectedText) {
        selectedText.textContent = "No reward selected";
    }

    if (confirmButton) {
        confirmButton.disabled = true;
    }

    alert("Demo reset! Saved profiles, sessions, rewards, and activity history cleared.");

    if (window.location.protocol === "file:") {
        window.location.href = "setup.html#reset-demo";
    }
});

if (nextButton && hoursScreen) {
    nextButton.addEventListener("click", () => {
        setPanelsHidden(true);
        hoursScreen.classList.remove("hidden");
    });
}

window.addEventListener("storage", updateChildStatus);
window.addEventListener("focus", updateChildStatus);
updateChildStatus();

setInterval(updateChildStatus, 1000);
