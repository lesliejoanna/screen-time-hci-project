# Screen Time Manager

Screen Time Manager is a browser-based screen time management prototype built with HTML, CSS, and JavaScript. Parents can grant rewards, create routines, review child dashboard activity, and configure focused child sessions. Children can complete assigned routines, collect rewards, and open apps selected for their sessions.

- GitHub repository: https://github.com/lesliejoanna/screen-time-hci-project
- Hosted website: https://lesliejoanna.github.io/screen-time-hci-project/
- Walkthrough video: https://www.youtube.com/watch?v=W3nrZkPYFHs

## Running the hosted UI

1. Open the hosted website in a current desktop browser with JavaScript and browser storage enabled.
2. Select **Sign In**, then choose **Parent** or **Child**.
3. Use a demo account below, or select **Create an account**.

No additional software, packages, or extensions are required for the hosted prototype. Internet access is needed to load the website and open external apps. Use the same browser profile and site address when testing parent and child interactions; private windows, different browsers, and different devices do not share the saved data.

## Test accounts

Demo accounts are created when account storage is first initialized.

| Role | Username | Password |
| --- | --- | --- |
| Parent | `parent` | `parent123` |
| Child | `child` | No password; select Child and enter the username only. |

New parent passwords must contain at least six characters. Child accounts do not require a password. New accounts can be created, but test users are provider for convenience.

The fixed prototype parent PIN is **1234**. It is displayed in the relevant UI and is separate from the parent account password. Parents do not configure a custom PIN in this implementation.

## Operating the UI

### Landing page and accounts

The landing page introduces the website and links to Login. Login includes a link to create a parent or child account. Signing in opens the dashboard matching the selected account role. Parent and child pages check the signed-in role and redirect to Login when it does not match. Logout clears the current tab's sign-in and the shared saved login; other tabs with their own signed-in user remain signed in.

### Parent controls and rewards (simple task)

1. Sign in as a parent and open **Dashboard** to reach Parent Controls.
2. Select **Grant Reward**.
3. Choose **15 Minutes of Playtime**, **30 Minutes of Playtime**, or **Unlock an app**.
4. Select **Confirm Reward** to grant it, or **Cancel** to return to the dashboard without granting it. Check **Granted Rewards** for the reward type, minutes when applicable, and the timestamp.
5. In the same browser and site, sign in as the child to view the reward.
6. For minute rewards, select **Start Playtime** on the child dashboard to start the countdown. Additional minute grants increase the available playtime balance.
7. **Unlock an app** shows app links in **My Rewards**. The unlock stays available until the demo is reset and has no expiration timer.

### Creating and completing routines (moderate task)

1. Sign in as a parent, open **Routines**, and select **Create New Routine**.
2. Enter a routine name, assign a registered child, and select at least one required task.
3. Select **Next**, choose one reward app, and enter an allowance from 1 to 180 whole minutes.
4. Select **Next** and choose **Parent PIN**, **Parent Sign-Off**, or **Honor System** as the verification method.
5. Select **Save & Activate Routine** and confirm that the routine appears in the parent's list as Active.
6. Sign in as the assigned child and check every completed task under **My Routines and Tasks**.
7. Complete verification using the selected method. Enter PIN **1234** and select **Verify with Parent PIN**, choose **Request Parent Sign-Off** and have the parent select **Approve Completion** on the Routines page, or choose **Mark Complete (Honor System)**.
8. After completion, open the earned app links and select **Collect Playtime Reward**, then **Start Playtime** to use the allowance.

Create a child account first if none are available. Saved routines persist across reloads. Parents can use the **Active/Inactive** button to pause or resume a routine. Inactive routines are hidden on the child dashboard.

To change an existing routine, select **Edit**, update its settings, then select **Save Changes** on the verification step. To remove a routine, select **Delete** and confirm. The parent list shows the assigned reward app. Open **Edit** to review the allowance minutes. Each routine's playtime reward can be collected once.

### Focused session setup (complex task)

1. Sign in as a parent and open **Setup**.
2. Enter the demo parent PIN **1234** and select **Confirm PIN**.
3. Under **Allowed apps**, choose any combination of YouTube Kids, Minecraft Classic, Coolmath Games, and Duolingo, then select **Next**. Options labeled **Recommended** are preselected for new profiles and can be changed.
4. Under **Set active hours**, enter a scheduled start time and a duration from 1 to 180 whole minutes. Select **Next**. For a quick demo, choose a local time a few minutes ahead so you can finish setup before it arrives.
5. Under **Transition Cues**, choose whether to use the five-minute visual reminder and the two-minute audio cue. Select **Next**.
6. Under **Focus Modes**, choose whether to hide child navigation and reduce animations, then select **Next**.
7. Enter a profile name and review the summary. Use **Back** or the step bar to revisit a step you've reached.
8. Select **Deploy to Child Session** to open the confirmation dialog. Review the profile, allowed apps, timing, and duration. Select **Deploy** to save the session or **Cancel** to return to the review.
9. On **Session deployed**, check the scheduled start and duration. Select **Back to Dashboard** to stay in the parent view or **Go to child sign-in** and sign in as a child. You can also keep Parent Controls open in one tab and use a child account in a second tab.
10. Before the scheduled start, both dashboards display **Session not started** and the start time. At the scheduled time, the status changes to **Focused session active** and the child dashboard shows the session countdown and selected app links.

11. On the child dashboard, select **Enable Audio Chime** if you enabled the audio cue during Setup. Open any selected app from the session panel.
12. Let the session end or select **End Session Early**, enter PIN **1234**, and select **Confirm End**.
13. In the parent **Dashboard**, review app selections, departures, and returns under **Child Dashboard Activity**.

Each deployment schedules one session at the next occurrence of the selected time on the device. If the time has already passed today, the session is scheduled for tomorrow. The session runs for its configured window even if the child dashboard is opened after the start.

### Child dashboard and session controls

The child dashboard displays **My Screen Time**, **My Routines and Tasks**, and **My Rewards**. Both dashboards use the same access status. The child sees a single active countdown, labeled **Reward playtime left** or **Focused session time left**. During a focused session, **Start Playtime** is hidden. If a focused session interrupts a reward countdown, the unused reward time goes back to the playtime balance.

Reloading the dashboard preserves the countdown because the app uses a saved end time. If selected during setup, focus settings hide navigation or reduce animations while the focused session is active.

- **Wind-down cues.** The visual reminder appears at five minutes remaining if enabled. For the optional two-minute audio cue, select **Enable Audio Chime** on the child dashboard and keep the browser tab and device unmuted. The two-minute written reminder appears when the audio cue was selected during Setup. Browser background throttling may delay reminders.
- **Ending a session.** Let the countdown finish or select **End Session Early**, enter PIN **1234**, and select **Confirm End**. Session app links are hidden when the session ends. Separate reward-app access stays available.
- **Opening apps.** Select an available link to open the external site. That site may have its own sign-in, setup, or access requirements.

### Child dashboard activity

**Child Dashboard Activity** on Parent Controls shows timestamped departures, returns, and app selections. Selecting an app such as Duolingo is recorded, and a departure shortly afterward includes the selected app's name. The list shows the newest records first, retains up to 200 events, and uses the viewing device's local time zone.

Activity updates between open tabs on the same browser profile and site. Parents can also review saved history after signing in later. Opening an allowed app, changing tabs, switching applications, or focusing browser controls can register as leaving the dashboard. The browser cannot identify an unrelated destination app or website. Crashes and forced termination cannot reliably be recorded.

### Reset Demo

**Reset Demo** on Parent Controls clears rewards and grant history, playtime balances and timers, setup profiles, child sessions, saved routines, activity history, and the current tab's routine draft. It resets reward selection while preserving registered accounts. Use it to prepare a new demonstration scenario.

## DP6 changes based on usability feedback

- **Reward history and clearer selection (P3 #1, P6 #1).** Parents can review reward types, amounts, and timestamps under **Granted Rewards**. The routine reward picker now accepts one app, while focused-session Setup allows several. The grant form uses **Confirm Reward** and **Cancel** to make the outcome of each action clear.
- **Routine management and allowance validation (TA, P3 #2, P6 #4).** The routine list shows the assigned app and provides **Edit**, **Delete**, and **Active/Inactive** controls. Editing updates the existing routine, and deletion requires confirmation. The allowance field enforces 1 to 180 whole minutes. To review the allowance, open **Edit**. The list currently shows the app name only.
- **Session timing and status (TA, P3 #3, P12 #1, P16 #5).** Both dashboards now share the same access status and show the scheduled start while waiting. The child view shows one countdown for the current activity and hides **Start Playtime** during a focused session. An instant reward no longer triggers a prompt to deploy a session.
- **Setup navigation and deployment feedback (P4 #6, P9 #6, P11 #3).** A step bar lets parents revisit steps they have reached. A confirmation dialog lets them review or cancel deployment. The result screen shows the scheduled start and gives parents a choice between returning to their dashboard and going to child sign-in. If saving fails, an error appears on the review step.
- **Consistent controls and defaults (TA, P16 #1).** Parent and child screens share styling and navigation conventions. Setup labels its preselected choices **Recommended**, and the routine screens include numbered instructions and a consistent **Back to Routines** action.

## Implementation limitations

- This is a front-end prototype without a backend server, shared database, or device-management service. Account checks run in the browser; there is no server-side authentication.
- Data is stored in browser local storage and session storage. It does not synchronize between browsers or devices, and clearing browser data removes it.
- Routines are assigned to child accounts, but direct rewards and focused-session data are shared prototype state rather than isolated per child.
- Password hashing, role checks, and the fixed demo PIN are not production security. Browser developer tools can modify or bypass this prototype's state.
- App restrictions control dashboard links only. The website cannot block external sites, close tabs, or stop an external app when a timer ends.
- Routine task choices are predefined; Add Custom Task is a placeholder. Custom Reward is also a placeholder.
- Each deployment schedules a single focused session. Routines and sessions do not repeat automatically. Routine rewards are one-time per saved routine.

## Local testing

Optionally, to test the prototype locally, simply use Python 3 to host it

If Python 3 is already installed, open a terminal in the project root and run:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000/ and keep the terminal running. Press Ctrl+C to stop the server. Do not start it inside `Parents` or `Kids`, and do not open the HTML files directly with `file://`. Account checks require consistent browser storage and a secure context such as localhost or HTTPS. Localhost accounts and saved data are separate from those on GitHub Pages.
