# Keiko Privacy Policy

Last updated: December 22, 2026.

This policy covers Keiko, the Discord bot, the screen-share rooms at tela.keikobot.com and the website keikobot.com. It says which data Keiko uses, why, where it is kept, for how long, and how you ask to see or delete yours.

## Summary

- Keiko keeps what it needs to work: the server's settings, birthdays, XP and a usage history.
- Keiko does not keep the text of conversations. It reads messages for features such as link blocking and then discards the text. The exception is a blocked link, kept for up to 90 days.
- Keiko does not sell data, shows no ads and does not use messages to train artificial intelligence.
- Keiko does not record screens, the sound of rooms or the audio of calls.
- If Keiko leaves a server, we delete that server's data after 400 days. Only totals that identify no server and no person stay.
- Some data has no automatic expiry. The table shows which, and you can ask us to delete yours.
- To ask for your data or ask a question: [contato@keikobot.com](mailto:contato@keikobot.com).

## Who takes care of your data

Keiko is an independent project, made in Brazil. The person responsible for the data (the "controller" in Brazilian law) is [@rukasudev](https://github.com/rukasudev). The channel for data matters is [contato@keikobot.com](mailto:contato@keikobot.com).

Whoever manages a server chooses which features to turn on and what Keiko posts there. Discord has its own policy, which covers everything you do on Discord.

## Which data Keiko keeps

"Keiko's maintainers" are those who develop and run the bot. An "ID" is the number Discord gives to each account, server, channel or role.

| Data | What for | Where it is kept | For how long | Who can see it |
|---|---|---|---|---|
| **Server**: ID, name, language, time zone, prefix, roles that can set Keiko up, the owner's ID, the ID of who added Keiko, dates it joined and left | Answer in the right language and at the right time, and give support | Keiko's database | While Keiko is in the server, and for 400 days after it leaves | Server managers see the settings. Keiko's maintainers see everything |
| **Features**: channels, roles, texts, images, blocked words and sites, creators followed, IDs of the messages Keiko posted, and the ID of the last person who saved | Make each feature act as it was set up | Keiko's database. Blocked words are also in Discord's AutoMod | Until someone deletes the feature in `/setup`. If Keiko leaves, they stay paused and are deleted after 400 days | Server managers and Keiko's maintainers |
| **Birthday**: your ID, your name in the server, day and month (never the year), and the message or image chosen for you | Celebrate you on the day | Keiko's database | Until a manager removes you from the list or deletes the feature. If you leave the server, your birthday stays on the list until someone removes it. If Keiko leaves, it is deleted after 400 days | The server, on the day. Managers and Keiko's maintainers, always |
| **Levels**: your ID, XP, number of messages, time in calls, active days and streaks, and the text you wrote on your profile | Work out your level, give roles, and build `/profile` and `/leaderboard` | Keiko's database | 365 days after the last update. Gone sooner if you leave the server, if Keiko leaves, or if the XP is reset or the feature is deleted | The server's members. In `/profile` you can hide your information and your place from your profile |
| **Blocked links**: ID of who sent it, channel, site, rule and the first 100 characters of the link | Show managers what was blocked | Keiko's database | 90 days, or until the feature is deleted | Server managers and Keiko's maintainers |
| **Recent usage**: screens opened, buttons used, levels reached, cleanups done, with the ID of who did it. When a form refuses a value, its first 100 characters | Understand what works and what confuses | Keiko's database | 90 days | Managers see part of it in the histories. Keiko's maintainers see everything |
| **Commands and changes**: which command ran or which setting changed, when, in which server, the ID of who did it and the result | Show the history of changes and fix problems | Keiko's database | 400 days | Managers see the server's changes. Keiko's maintainers see everything |
| **Counts per server**: usage totals and the IDs of those who have set Keiko up there | Know which features are useful | Keiko's database | Monthly totals: 400 days after the last update. The server's summary: 365 days after Keiko leaves | Keiko's maintainers |
| **Failures and slow runs**: what failed, with the server's and the person's IDs, without the message's text | Fix errors | Keiko's database | 30 days | Keiko's maintainers |
| **Technical records (logs)**: what Keiko did, with server, channel and person IDs, without the text of messages | Look into problems and abuse | Grafana Cloud and Cloudflare | 14 days at Grafana Cloud and 90 days at Cloudflare | Keiko's maintainers |
| **Internal notices**: cards with the command used, the ID of who used it, the server and who added Keiko | Follow the bot day to day | Private channels on Discord | No automatic expiry. Deleted on request | Keiko's maintainers |
| **Reports in `/report`**: the text, the command named, your ID, your mention, your profile picture and the attached image | Read the report and answer you | Private channel on Discord and Notion | No automatic expiry. Deleted on request | Keiko's maintainers |
| **Images**: those someone sends while setting up, and the welcome previews, which carry the name and picture of who is setting up | Use the image in messages and show the preview | Private channel on Discord | No automatic expiry. Deleted on request | Keiko's maintainers and whoever sees the message the image appears in |
| **Screen-share room record**: room number, server, channel, ID of who opened it, times, minutes shared and the most people at once | Apply the limits and show your rooms | Keiko's database | 90 days after it opens | Who opened the room and Keiko's maintainers |
| **Open screen-share room**: name, picture and ID of who opened it, server name and icon, subject, IDs of those invited, scrambled password (never its text), name and picture of who enters, who was approved or removed, and the last 100 items of the chat | Make the room work | Cloudflare | Keiko deletes everything 1 hour after the room ends | Those in the room. Someone with only the link sees the name of who opened it, the server and the subject |
| **Temporary memory**: quick copies of settings, and limit counters with your ID | Answer fast and prevent abuse | Keiko's fast memory | Counters with your ID last up to 24 hours | Keiko's maintainers |
| **Access to api.keikobot.com** (invite link, support link): IP address, time, page and browser | Security and fixing failures | Keiko's server | 180 days | Keiko's maintainers |
| **Copies from the previous version**: settings, birthdays and records Keiko already had before version 1.0 | Go back if the update fails | Keiko's database | Until the previous version is cleaned up. Deleted on request | Keiko's maintainers |
| **Backup**: a daily copy of the database, sealed with encryption | Recover Keiko after a disaster | Cloudflare | 31 days | Only whoever holds Keiko's private key |

Keiko also keeps numbers and events without the server's ID and without the person's ID, such as how many servers have used Keiko and how many times each feature was turned on. These have no expiry.

## What Keiko reads and does not keep

Discord delivers to Keiko the messages of the channels it can see. It uses the text to:

- find links in new and edited messages, when link blocking is on;
- recognise commands that start with the server's prefix;
- choose what to delete in `/moderation clear`, when someone uses the filters;
- translate a message, when someone asks with Translate Message.

After that, the text is discarded. To count XP, Keiko counts the message and does not read what is written.

Keiko also knows who joins and leaves the server (welcome, roles and XP), who is in each call (XP) and who reacts to role messages.

## What Keiko does not collect

- The text of conversations, other than a blocked link and what you yourself send in `/report`.
- The year of your birthday.
- Your e-mail, your phone, your Discord password or the list of servers you are in.
- Your status or the game you are playing.
- The audio of calls, the image of the screen or the sound of rooms.
- Payment data. Keiko charges nothing today.
- Data for ads. The bot, the rooms and the website have no trackers and no advertising.

## Screen-share rooms

Picture and sound go straight from the browser of who shares to the browser of who watches. Keiko does not receive, see or record them.

**Your IP address.** On a direct connection, who shares and who watches can find out each other's IP address. When a direct connection does not work, the video goes through a Cloudflare server. Cloudflare sees everyone's IP in order to connect you. Enter rooms of people you trust.

**Sign in with Discord.** If you choose this button, Keiko receives your ID, your name and your picture. It does not receive your e-mail or your list of servers, and it discards the authorisation right after. If you prefer, type a name, when the room allows it.

**In your browser.** The page keeps on your device the language, the sounds and volume, and your access to the room. While you sign in with Discord it uses a cookie that lasts 10 minutes.

## The website

keikobot.com uses one cookie, `userLang`, which keeps your language for 1 year. There are no advertising or measurement cookies. The company that hosts the website receives your IP address to deliver the page, as on any website.

## Why Keiko can use this data

Under Brazilian law (LGPD), Keiko relies on:

- **providing the service asked for**: setting up the server, posting your birthday, translating the message, opening the room, answering your report;
- **legitimate interest**: keeping Keiko safe, fixing failures, preventing abuse and understanding usage, with as little data as possible;
- **legal obligation**, when the law requires keeping or handing over something.

## Who the data goes through

Keiko does not sell data and does not hand it to advertisers. It uses these services:

| Service | What it receives |
|---|---|
| **Discord** | Everything Keiko posts, the private channels of notices, reports and images, and the sign-in with Discord in rooms |
| **Cloudflare** | The screen-share rooms and the IP addresses of who enters them, the logs and the sealed backups |
| **Grafana Cloud** | The logs, with IDs, and operating numbers, without IDs |
| **Notion** | The reports from `/report` |
| **Google Translate** | The text of the message someone asked to translate, with nobody's ID |
| **detectlanguage.com** | The same text, to find its language, with nobody's ID |
| **YouTube (Google), Twitch, Kick and StreamElements** | The name or public ID of the channel the server follows. Nothing about members |
| **reminders-api.com** | A fixed title, the day, the month, the time and the time zone of the reminder. Nothing about the person or the server |
| **Hostinger** | Hosts the server Keiko runs on |
| **MongoDB Atlas** | Hosts the database |
| **Redis Cloud** | Hosts the temporary memory |
| **AWS** | Only Keiko's own keys and settings. None of your data |
| **Vercel** | Hosts the website keikobot.com |

To announce videos and streams, Keiko uses YouTube API Services. The [Google privacy policy](https://policies.google.com/privacy) applies to them. Keiko does not ask for access to your YouTube account.

We may also hand over data when a law or an order from an authority requires it.

## Data outside Brazil

These companies operate in several countries, so your data may be kept or processed outside Brazil. We use each one only for what the table says. To know more about a service, write to [contato@keikobot.com](mailto:contato@keikobot.com).

## When Keiko leaves the server

- The XP of every member is deleted right away. If Keiko was offline when it left, it goes within 365 days.
- Features are paused. Settings and birthdays stay for 400 days, so everything comes back as it was if someone adds Keiko again.
- After the 400 days we delete all of that, in a cleanup that runs every night. It can take a few days to reach each server.
- The rest goes at the times in the table.

If you own or manage the server and want everything deleted, write to [contato@keikobot.com](mailto:contato@keikobot.com) with the server's ID. You can do it before or after Keiko leaves.

## Your rights and how to ask

You can ask whether we have data about you, get a copy, correct it, delete it, take it to another service, object to a use, and know who we share it with.

**What you can do on Discord:**

- `/birthday` changes your birthday. To be taken off the list, ask whoever manages the server.
- `/profile` changes or deletes the text about you, and hides your information and your place from your profile.
- Leaving a server deletes your XP in it.
- Managers delete a feature in `/setup`, with its settings. The birthdays, the XP or the blocked links go with it, depending on the feature.

**For anything else**, write to [contato@keikobot.com](mailto:contato@keikobot.com) with your Discord ID and, if it is about a server, its ID. We may ask you to confirm from your Discord account. We do not ask for documents and never ask for a password. We answer within 30 days, or sooner when the law requires it, at no cost.

After we delete, a copy may still exist for up to 31 days in the backups and up to 90 days in the logs. It goes away by itself at those times.

If you are not happy with the answer, you can complain to the Brazilian data protection agency (ANPD), at gov.br/anpd.

## Minimum age

Keiko is for those who can have a Discord account: 13 or older, or your country's minimum age if it is higher. Keiko is not made for children and does not ask anyone's age.

If you are under 18, read this policy with whoever takes care of you. Keiko does not profile anyone to show ads.

If you are responsible for a child or teenager and want to see or delete their data, write to [contato@keikobot.com](mailto:contato@keikobot.com). If we learn that there is data of someone under the minimum age, we delete it.

## Security

Access to the data is limited to Keiko's maintainers. Connections to the website, the API and the rooms are encrypted, backups are sealed with a key the bot does not have, and a room's password is kept scrambled. No system is perfect. If an incident may cause you relevant risk or harm, we tell you, the ANPD and Discord within the time the law sets.

## Changes to this policy

When something important changes, we announce it on the website and in the support server before it applies. The date at the top shows the latest version.

## Contact

[contato@keikobot.com](mailto:contato@keikobot.com). For questions about using Keiko, `/support` takes you to the support server. Do not send personal data in public channels.
