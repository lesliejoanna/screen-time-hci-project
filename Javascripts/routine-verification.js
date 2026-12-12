(() => {
    const draft = RoutineStorage.getDraft();
    const error = document.getElementById('routine-error');
    document.querySelectorAll('[name="verification"]').forEach(input => {
        input.checked = input.value === draft.verification;
        input.addEventListener('change', () => {
            draft.verification = input.value;
            RoutineStorage.saveDraft(draft);
        });
    });
    const saveButton = document.getElementById('save-routine');
    if (draft.id) saveButton.textContent = 'Save Changes';
    saveButton.addEventListener('click', () => {
        const choice = document.querySelector('[name="verification"]:checked');
        if (!choice || !draft.name || !draft.childId || !draft.tasks?.length || !draft.rewards?.length || !(draft.minutes > 0)) {
            error.textContent = 'Complete the task and reward steps, then select a verification method.';
            return;
        }
        const parent = getCurrentUser();
        if (!parent || parent.role !== 'parent') return;
        try {
            const routines = RoutineStorage.read();
            const settings = {
                name: draft.name,
                childId: draft.childId,
                tasks: draft.tasks,
                rewards: draft.rewards,
                minutes: draft.minutes,
                verification: choice.value
            };
            if (draft.id) {
                const index = routines.findIndex(item => item.id === draft.id && item.parentId === parent.id);
                if (index === -1) {
                    error.textContent = 'This routine is no longer available to edit.';
                    return;
                }
                routines[index] = { ...routines[index], ...settings };
            } else {
                routines.push({ ...settings, id: crypto.randomUUID(), parentId: parent.id, active: true, completed: false, pending: false });
            }
            RoutineStorage.save(routines);
            sessionStorage.removeItem('routineDraft');
            window.location.href = 'mainpage.html';
        } catch { error.textContent = 'Could not save the routine. Please try again.'; }
    });
})();
