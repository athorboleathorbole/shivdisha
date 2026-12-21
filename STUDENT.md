# Student workspace

The main deployment serves the portal using worker.js. Test on an isolated staging Worker using worker.js, with separate Durable Object storage and no production messaging bindings. Test new features in isolation before release. Keep campus.css, campus.js and the versioned service worker in sync when rebuilding index.html.

## Optional cloud features

Use a Google web OAuth client. Configure the exact callback https://<staging-host>/api/student/callback for each environment. Configure GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET as Worker secrets. Configure STUDENT_ADMIN_EMAIL to the verified Google email of the administrator. The Workers AI binding AI and STUDY_LIMIT are used for signed-in requests. Confirm model availability, usage limits and account billing before enabling them. No passwords, tokens or private keys belong in the repository.

The student's notes, application tracker, fitness log and practice history are device-local. On shared devices, clear site data after use. Google sign-out ends the remote session but does not delete the device records. Only opted-in signed-in practice activity contributes to admin counts. These figures do not count every visitor. The admin report queue supports closing feedback. Official recruitment data changes still use the repository's editorial workflow.

## Editorial checks

Use numeric salaryMin in INR per month only with a verified source. Optional job fields apply, notice and correction take official URLs. For multiple exam windows use windows as an array of YYYY-MM-DD start/end pairs or single-element arrays. Date ranges group the published window without assuming a session every day. Check deadlines and official notifications before launch. See the language coverage notes below.

## Verification

Run node tests/student.mjs from the repo root with Node 24. Test signed out, signed in, logout, consent, admin access, two browsers in the same room, connectivity loss and the Google callback on staging. Confirm the existing push and ranking flows separately. No live credentials are required by the local SQL tests.

## Staging and data checks

Use wrangler.study.jsonc only on an isolated test deployment. It uses worker.js and a separate Durable Object with cron disabled. Restrict access to testers before connecting real accounts. The main wrangler.jsonc uses worker.js with the existing production asset routing. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET only in the staging environment, with the exact HTTPS callback described above. The optional admin view requires STUDENT_ADMIN_EMAIL. Confirm the account supports @cf/meta/llama-3.3-70b-instruct-fp8-fast and the STUDY_LIMIT binding. A successful mock test is not a live sign-in.

The English dictionary covers navigation and common controls. Remaining visible text uses the browser Translator API when the Marathi to English model is available. No translation service receives page text. Keep the originals for academic review. Images, PDF contents and unsupported browsers still require separate translation.

The Past cutoffs tab records the three stages and nine categories from each UPSC CSE PDF linked in history.js. Values were compared against all 54 cells. This check does not cover other exams or certify the rest of the question bank. The RBI timeline and constitutional article references are listed separately.
