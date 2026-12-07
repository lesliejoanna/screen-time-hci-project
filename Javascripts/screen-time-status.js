const ScreenTimeStatus = (() => {
    function readSession() {
        try {
            const session = JSON.parse(localStorage.getItem("screenTimeSession"));
            return session?.profile && Number.isFinite(session.endsAt) ? session : null;
        } catch {
            return null;
        }
    }

    function sessionIsActive(session, now = Date.now()) {
        return Boolean(session && now >= (session.startsAt ?? 0) && now < session.endsAt);
    }

    function read(now = Date.now()) {
        const session = readSession();
        const focused = sessionIsActive(session, now);
        const scheduled = session && now < session.startsAt && session.startsAt < session.endsAt;
        const rewardEnd = Number(localStorage.getItem("playtimeEndTime") || 0);
        const rewardStart = Number(localStorage.getItem("playtimeStartTime") || 0);
        let minutes = Number(localStorage.getItem("playtimeMinutes") || 0);
        const appsUnlocked = localStorage.getItem("appsUnlocked") === "true";
        const interrupted = session && Number.isFinite(session.startsAt)
            && session.endsAt > session.startsAt && now >= session.startsAt
            && rewardEnd > session.startsAt
            && (rewardStart ? rewardStart < session.endsAt : focused);

        if (interrupted) {
            minutes += (rewardEnd - Math.max(session.startsAt, rewardStart)) / 60000;
            localStorage.removeItem("playtimeEndTime");
            localStorage.removeItem("playtimeStartTime");
            localStorage.setItem("playtimeMinutes", minutes);
        }

        const playing = !focused && !interrupted && rewardEnd > now;
        const hasReward = minutes > 0 || appsUnlocked;
        let label = "Locked";
        if (focused) label = "Focused session active";
        else if (playing) label = "Reward playtime active";
        else if (hasReward) label = "Reward available";

        return {
            label, focused, playing, minutes, appsUnlocked, hasReward,
            secondsLeft: Math.ceil(((focused ? session.endsAt : playing ? rewardEnd : now) - now) / 1000),
            scheduleNote: scheduled ? "Session not started. Starts " + new Date(session.startsAt).toLocaleString() + "." : ""
        };
    }

    function formatTime(seconds) {
        return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
    }

    return { read, sessionIsActive, formatTime };
})();
