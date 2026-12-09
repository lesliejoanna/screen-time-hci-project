const setup = (() => {
    if (window.location.hash === '#reset-demo') {
        ['childReward', 'screenTimeSetup', 'screenTimeSession', 'Routine Name', 'savedRoutines', 'childActivity'].forEach(key => localStorage.removeItem(key));
        window.location.replace('../Kids/dashboard.html#reset-demo');
        return;
    }
    function getElement(id) {
        return document.getElementById(id);
    }
    const PROFILE_STORAGE_KEY = 'screenTimeSetup';
    const PIN_STEP = 0;
    const SCHEDULE_STEP = 2;
    const REVIEW_STEP = 5;
    const TOTAL_STEPS = 6;
    let currentStep = PIN_STEP;
    // Furthest step reached so far; the step bar only lets parents jump to steps up to this one.
    let furthestStep = PIN_STEP;
    const settingIds = ['allow-duolingo', 'allow-youtube', 'allow-minecraft', 'allow-coolmath', 'session-start', 'session-duration', 'cue-visual', 'cue-audio', 'focus-hide', 'focus-motion', 'profile-name'];
    function restoreSavedSettings() {
        try {
            const saved = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || '{}');
            settingIds.forEach(id => {
                const field = getElement(id);
                if (field.type === 'checkbox' && typeof saved[id] === 'boolean') field.checked = saved[id];
                else if (typeof saved[id] === 'string') field.value = saved[id];
            });
        } catch {
            getElement('setup-error').textContent = 'Saved settings could not be loaded. You can create a new profile.';
        }
    }

    function showStep(next) {
        currentStep = next;
        furthestStep = Math.max(furthestStep, currentStep);
        document.querySelectorAll('[data-step]').forEach(panel => panel.classList.toggle('hidden', Number(panel.dataset.step) !== currentStep));
        getElement('setup-progress').textContent = `Step ${currentStep + 1} of ${TOTAL_STEPS}`;
        getElement('setup-back').disabled = currentStep === PIN_STEP;
        let nextButtonLabel = 'Next';
        if (currentStep === PIN_STEP) nextButtonLabel = 'Confirm PIN';
        if (currentStep === REVIEW_STEP) nextButtonLabel = 'Deploy to Child Session';
        getElement('setup-next').textContent = nextButtonLabel;
        getElement('setup-navigation').classList.toggle('hidden', currentStep >= TOTAL_STEPS);
        getElement('setup-error').textContent = '';
        if (currentStep === REVIEW_STEP) showProfileSummary();
        updateStepBar();
        document.querySelector(`[data-step="${currentStep}"] h2`).focus();
    }

    // Step bar: current step marked with aria-current, unreached steps disabled.
    function updateStepBar() {
        document.querySelectorAll('[data-goto-step]').forEach(button => {
            const step = Number(button.dataset.gotoStep);
            button.disabled = step > furthestStep;
            button.classList.toggle('is-complete', step < furthestStep);
            if (step === currentStep) button.setAttribute('aria-current', 'step');
            else button.removeAttribute('aria-current');
        });
    }

    // Same checks as Next, so jumping forward can't skip validation.
    function validateCurrentStep() {
        if (currentStep === PIN_STEP && getElement('setup-pin').value !== '1234') {
            getElement('setup-error').textContent = 'Enter the demo parent PIN: 1234.';
            return false;
        }
        if (currentStep === SCHEDULE_STEP && (!getElement('session-start').reportValidity() || !getElement('session-duration').reportValidity())) return false;
        return true;
    }

    function getSummaryRows() {
        const allowedApps = [];
        if (getElement('allow-duolingo').checked) allowedApps.push('Duolingo');
        if (getElement('allow-youtube').checked) allowedApps.push('YouTube Kids');
        if (getElement('allow-minecraft').checked) allowedApps.push('Minecraft Classic');
        if (getElement('allow-coolmath').checked) allowedApps.push('Coolmath Games');

        const transitionCues = [];
        if (getElement('cue-visual').checked) transitionCues.push('5 minute visual cue');
        if (getElement('cue-audio').checked) transitionCues.push('2 minute chime');

        const focusSettings = [];
        if (getElement('focus-hide').checked) focusSettings.push('Hide navigation');
        if (getElement('focus-motion').checked) focusSettings.push('Reduce animations');

        return [
            ['Allowed apps', allowedApps.join(', ') || 'None'],
            ['Daily schedule', `${getElement('session-start').value}, ${getElement('session-duration').value} minutes`],
            ['Cues', transitionCues.join(', ') || 'None'],
            ['Focus', focusSettings.join(', ') || 'Standard']
        ];
    }
    function renderSummary(list, rows) {
        list.replaceChildren();
        rows.forEach(([label, value]) => {
            const term = document.createElement('dt');
            const detail = document.createElement('dd');
            term.textContent = label;
            detail.textContent = value;
            list.append(term, detail);
        });
    }
    function showProfileSummary() {
        renderSummary(getElement('profile-summary'), getSummaryRows());
    }
    function collectSettings() {
        return {
            'allow-duolingo': getElement('allow-duolingo').checked,
            'allow-youtube': getElement('allow-youtube').checked,
            'allow-minecraft': getElement('allow-minecraft').checked,
            'allow-coolmath': getElement('allow-coolmath').checked,
            'session-start': getElement('session-start').value,
            'session-duration': getElement('session-duration').value,
            'cue-visual': getElement('cue-visual').checked,
            'cue-audio': getElement('cue-audio').checked,
            'focus-hide': getElement('focus-hide').checked,
            'focus-motion': getElement('focus-motion').checked,
            'profile-name': getElement('profile-name').value,
        };
    }

    // The session starts the next time the selected local time occurs.
    function getStartsAt(sessionStart) {
        const [hours, minutes] = sessionStart.split(':').map(Number);
        const start = new Date();
        start.setHours(hours, minutes, 0, 0);
        if (start.getTime() < Date.now()) start.setDate(start.getDate() + 1);
        return start.getTime();
    }
    function describeStart(startsAt) {
        const start = new Date(startsAt);
        const day = start.toDateString() === new Date().toDateString() ? 'today' : 'tomorrow';
        return `${day} at ${start.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
    }

    function startChildSession() {
        if (!getElement('profile-name').reportValidity()) return;
        const profile = collectSettings();
        const startsAt = getStartsAt(profile['session-start']);
        const session = { profile, startsAt, endsAt: startsAt + Number(profile['session-duration']) * 60000 };
        try {
            localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
            localStorage.setItem('screenTimeSession', JSON.stringify(session));
        } catch {
            getElement('setup-error').textContent = 'Could not save the session. Please enable browser storage and try again.';
            getElement('setup-next').focus();
            return;
        }
        showDeploySuccess(session);
    }

    // Replaces the steps with a success message and lets the parent choose where to go next.
    function showDeploySuccess(session) {
        document.querySelectorAll('[data-step]').forEach(panel => panel.classList.add('hidden'));
        ['setup-steps', 'setup-progress', 'setup-navigation', 'setup-error'].forEach(id => getElement(id).classList.add('hidden'));
        getElement('deploy-success').classList.remove('hidden');
        getElement('deploy-success-title').focus();
        // Set the text after the region is visible so screen readers announce it.
        setTimeout(() => {
            getElement('deploy-success-message').textContent =
                `${session.profile['profile-name']} is saved and starts ${describeStart(session.startsAt)} for ${session.profile['session-duration']} minutes. ` +
                'To start the session, sign in with a child account on this device.';
        }, 100);
    }

    // Confirmation dialog before deploying.
    const deployDialog = getElement('deploy-dialog');
    function openDeployDialog() {
        if (!getElement('profile-name').reportValidity()) return;
        const rows = getSummaryRows();
        renderSummary(getElement('deploy-dialog-summary'), [
            ['Profile name', getElement('profile-name').value],
            rows[0],
            rows[1],
            ['Starts', describeStart(getStartsAt(getElement('session-start').value))]
        ]);
        deployDialog.showModal();
    }
    function closeDeployDialog() {
        deployDialog.close();
        getElement('setup-next').focus();
    }
    // Keep Tab and Shift+Tab inside the dialog while it is open.
    deployDialog.addEventListener('keydown', event => {
        if (event.key !== 'Tab') return;
        const buttons = [...deployDialog.querySelectorAll('button')];
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });
    getElement('deploy-cancel').addEventListener('click', closeDeployDialog);
    // Escape closes the dialog the same way as Cancel.
    deployDialog.addEventListener('cancel', event => {
        event.preventDefault();
        closeDeployDialog();
    });
    getElement('deploy-confirm').addEventListener('click', () => {
        deployDialog.close();
        startChildSession();
    });

    getElement('setup-next').addEventListener('click', () => {
        if (!validateCurrentStep()) return;
        if (currentStep === REVIEW_STEP) {
            openDeployDialog();
            return;
        }
        showStep(currentStep + 1);
        getElement('setup-pin').value = '';
    });
    getElement('setup-back').addEventListener('click', () => showStep(Math.max(0, currentStep - 1)));
    document.querySelectorAll('[data-goto-step]').forEach(button => {
        button.addEventListener('click', () => {
            const target = Number(button.dataset.gotoStep);
            if (target === currentStep || target > furthestStep) return;
            if (target > currentStep && !validateCurrentStep()) return;
            showStep(target);
            getElement('setup-pin').value = '';
        });
    });
    getElement('deploy-back-to-controls').addEventListener('click', () => { window.location.href = 'controls.html'; });
    getElement('deploy-go-sign-in').addEventListener('click', () => { window.location.href = '../login.html'; });
    getElement('setup-pin').addEventListener('keydown', event => { if (event.key === 'Enter') getElement('setup-next').click(); });
    restoreSavedSettings();
    showStep(PIN_STEP);
})();
