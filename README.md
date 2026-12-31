# Terminal Kingston Headquarters

One front door for every Terminal Kingston app. This repo is only the frame: each button shows the live app from its own repo, so nothing is copied and nothing can go out of date.

App: https://captabs1988.github.io/kingston-headquarters/

Buttons along the bottom, in the same order as the iPhone widget: **Checklist, Cleaning, To do, More, Record**.

| Button | What it shows | Where to change it |
|---|---|---|
| Record | Tap to talk, tap again to stop. Works from any screen | `personal-assistant/index.html` |
| To do | Personal Assistant, To do | `personal-assistant/index.html` |
| Checklist | Daily Checklist. Shows ! when an alarm or a toilet report is waiting | `Kingston/index.html` |
| Cleaning | Cleaning app | `Kingston/cleaning.html` |
| More > Recordings, Briefings | Personal Assistant | `personal-assistant/index.html` |
| More > Owner | Open or copy the owner's page, write owner updates | `personal-assistant/apps-script` |
| More > Toilets, Dashboard | Customer toilet reports, shifts, temperatures, faults, supplies | `Kingston/dashboard.html` |
| More > Connect phone | Paste the two private links once per phone | `index.html` here |

Open one screen directly: add `#record`, `#checklist`, `#cleaning`, `#todo`, `#briefings`, `#owner`, `#toilets`, `#dashboard` or `#connect` to the link.

## One Home Screen icon

Open https://captabs1988.github.io/kingston-headquarters/add/ in Safari and add **Kingston HQ** with **Open as Web App** switched off. It opens on the red Record screen, with every other app along the bottom. On iPhone only Safari can turn speech into text: not Chrome, and not web apps on the Home Screen. Icon pictures: [Phosphor Icons](https://phosphoricons.com) (MIT licence).

## Safety built in

- Only one Headquarters window works at a time. Two would save over each other.
- What you say is kept while you say it. If a call or a locked screen cuts it off, it comes back as a recording.
- Opens with no WiFi (`sw.js`). The apps inside still need internet the first time.

## Keep in mind

- Do not delete or rename the `Kingston` and `personal-assistant` repos. The buttons, the Google scripts and the printed QR posters use their addresses.
- Google Sheets, Drive folders and all 4 Google scripts stay as they are.
- This repo is public. Never put passwords, keys or the owner's private link in it.
