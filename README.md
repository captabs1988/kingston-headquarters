# Terminal Kingston Headquarters

One front door for every Terminal Kingston app: https://captabs1988.github.io/kingston-headquarters/

It asks once: **Owner, Staff or Vendor?** The phone remembers the answer. The house button goes back to the three doors.

| Door | What they get |
|---|---|
| Owner | Live log of everything: briefings, daily reports, toilets, cleaning with photos, supplies, arrivals, vendor messages, edits. Read only |
| Staff | Checklist, Cleaning, To do, Owners, Record |
| Vendor | Tell us (with or without a name, up to 4 photos or videos), cleaning log, music |

## Staff buttons

| Button | What it shows | Where to change it |
|---|---|---|
| Record | One page, top to bottom: talk, **Paste from ChatGPT**, **Drafts** (only you see them: add photos or videos, or move to To do), then **Final**. Tap Final on a draft and the owners see it | `personal-assistant/index.html` |
| To do | Personal Assistant, To do | `personal-assistant/index.html` |
| Owners > Live log | Exactly what the owners see | `owners/` here |
| Owners > Vendors | Vendor messages. Only you see them until you tap Send to owners. Also the vendors' link and music buttons | `vendors/` here |
| Owners > Who is here | Site staff, arrived and left | `here/` here |
| Checklist | Daily Checklist. Shows ! when an alarm or a toilet report is waiting | `Kingston/index.html` |
| Cleaning | Cleaning app | `Kingston/cleaning.html` |

Open one screen directly: add `#record`, `#checklist`, `#cleaning`, `#todo`, `#log`, `#vendors`, `#here`, `#toilets`, `#dashboard` or `#connect` to the link.

## The Google script

`script/Code.gs` is one new script. Set-up steps and a copy button: https://captabs1988.github.io/kingston-headquarters/script/

- It only reads the checklist, toilet, cleaning and briefing sheets. Those scripts stay as they are.
- Photos and videos from vendors go in parts into the Drive folder **6. Vendor messages**. Owners can open them only after the message was sent to them.
- Photos and videos of your own updates go into **7. Update photos**. Owners can open them only after Final, and not after Take back.
- It writes two sheets of its own: **Kingston Headquarters** (vendor messages, arrivals, which photos belong to which update) and **Cleaning reports** (made again every night).
- Each door has its own private link with its own code. `newCodes` in the script changes the owners' and vendors' codes.

## One Home Screen icon

Open https://captabs1988.github.io/kingston-headquarters/add/ in Safari and add **Kingston HQ** with **Open as Web App** switched off. Icon pictures: [Phosphor Icons](https://phosphoricons.com) (MIT licence).

## Safety built in

- Only one Headquarters window works at a time. Two would save over each other.
- What you say is kept while you say it. If a call or a locked screen cuts it off, it comes back as a draft.
- A photo you add stays on the phone until it has arrived, also when the app is closed or the signal is gone.
- Opens with no WiFi (`sw.js`). The apps inside still need internet the first time.

## Keep in mind

- Do not delete or rename the `Kingston` and `personal-assistant` repos. The buttons, the Google scripts and the printed QR posters use their addresses.
- This repo is public. Never put passwords, keys, codes or private links in it.
