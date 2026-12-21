# Student workspace

The current entry point stays closed. Test on an isolated staging Worker using worker.js, with separate Durable Object storage and no production messaging bindings. The production launch is a separate decision. Keep campus.css, campus.js and the versioned service worker in sync when rebuilding index.html.

## Optional cloud features

Use a Google web OAuth client. Configure the exact callback https://<staging-host>/api/student/callback for each environment. Configure GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET as Worker secrets. Configure STUDENT_ADMIN_EMAIL to the verified Google email of the administrator. The Workers AI binding AI and STUDY_LIMIT are used for signed-in requests. Confirm model availability, usage limits and account billing before enabling them. No passwords, tokens or private keys belong in the repository.

The student's notes, application tracker, fitness log and practice history are device-local. On shared devices, clear site data after use. Google sign-out ends the remote session but does not delete the device records. Only opted-in signed-in practice activity contributes to admin counts. These figures do not count every visitor. The admin report queue supports closing feedback. Official recruitment data changes still use the repository's editorial workflow.

## Editorial checks

Use numeric salaryMin in INR per month only with a verified source. Optional job fields apply, notice and correction take official URLs. For multiple exam windows use windows as an array of YYYY-MM-DD start/end pairs or single-element arrays. Date ranges group the published window without assuming a session every day. Check deadlines and official notifications before launch. The English switch covers workspace navigation and selected labels. The source learning materials remain in Marathi.

## Verification

Run node tests/student.mjs from the repo root with Node 24. Test signed out, signed in, logout, consent, admin access, two browsers in the same room, connectivity loss and the Google callback on staging. Confirm the existing push and ranking flows separately. No live credentials are required by the local SQL tests.
