# App store data disclosures (draft)

Answers for Apple's "App Privacy" labels and Google Play's "Data safety" form, based on the app as of 6 December 2026.
Check them against each form's current wording before submitting, and update this file when the app collects anything new.

| Data type | Collected | Linked to the user | Used for tracking or ads | Purpose | Optional |
|---|---|---|---|---|---|
| User ID (username) | Yes | Yes | No | Account, friends | No |
| Name (display name) | Yes | Yes | No | Account, friends, Discover | No (falls back to username) |
| Other info (school level) | Yes | Yes | No | Friends, Discover | Required in setup |
| User content (tasks, schedules, notes, report text) | Yes | Yes | No | App functionality, safety | Yes |
| Sensitive info (religious activities, only if the student types them into a schedule) | Possibly | Yes | No | App functionality | Yes |
| App activity (focus blocks, stickers, focus status) | Yes | Yes | No | App functionality | Yes |
| Email, phone, location, contacts, photos, financial info | No | - | - | - | - |
| Advertising ID, analytics, crash reporting | No | - | - | - | - |

- Data is encrypted in transit: yes.
- Users can delete their account in the app: yes (Settings -> Delete my account).
- Data shared with third parties: only service providers (Google Firebase, Vercel, Google Fonts).
- Optional view-only parent link (student turns it on): name, tasks, schedule and study numbers, readable by anyone with the link.
- Other users can see: display name, username and level; accepted friends also see stickers and focus status.
- Privacy policy URL: https://stackle-silk.vercel.app/privacy.html
- Google Play also asks for a web link where users can request deletion: use the privacy policy URL.
- Safety features for user-generated content: report and block.
