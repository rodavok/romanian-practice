# Romanian Practice

**Version 0.1.0, a demo of the first five chapters.**

A click-only practice app for learning Romanian, unit by unit. It is built to go alongside *Complete Romanian* (Teach Yourself) by Dennis Deletant and Yvonne Alexandrescu, and it follows that book's order. It doesn't replace the book: you read a chapter there, then practise it here.

This is a personal, non-commercial study project. It is not affiliated with or endorsed by the authors, John Murray Press or Teach Yourself.

## How to install (Android)

> **[⬇ Download romanian-practice.apk](https://github.com/rodavok/romanian-practice/raw/master/apk/romanian-practice.apk)** (about 160 KB, Android 8.0 or later)

1. Open the link above on your phone. Your browser downloads `romanian-practice.apk`.
2. Tap the download to open it. If Android says your browser isn't allowed to install apps, tap **Settings**, turn on **Allow from this source**, then go back.
3. Tap **Install**. The app isn't from the Play Store, so Play Protect may warn about an unknown app: choose **More details → Install anyway**.
4. Open **Romanian** from your app drawer.
5. If the phone has no Romanian voice (GrapheneOS ships no speech engine at all), the home screen says so and offers buttons: **Install Google’s speech engine** (Play Store, shown only when the Play Store is there) or **Install SherpaTTS** (F-Droid, no Google), then **Download the Romanian voice** in it. Come back to the app afterwards; it finds the voice by itself. Any installed engine with Romanian is used, even if it isn't the phone's default.

**Updating:** download the APK again and install it over the old one. Your progress stays, because every version is signed with the same key. To be safe, tap **Save backup file** (under *Back up or restore progress*) first.

No Android phone? Build the app (below) and open `dist/index.html` in any browser, or put `dist/web/` on any HTTPS host to install it as a web app.

## What's in 0.1.0

<img src="docs/img/ursu.svg" alt="Ursu the bear, the app's mascot, cheering a right answer" width="140" height="140" align="right">

| Unit | Chapter | Items |
| --- | --- | --- |
| 1 | Bună ziua (Hello) | 75 |
| 2 | Punând întrebări (Asking questions) | 81 |
| 3 | Să ne prezentăm (Talking about yourself) | 85 |
| 4 | Cum să ajung la … (Asking the way) | 88 |
| 5 | Cât e ceasul? (What is the time?) | 87 |

Each unit has about 75–90 hand-written items, two short reading passages, a vocabulary drill and a 22-item unit test. The book has 20 chapters; version 1.0 is planned for when all of them are covered.

## What makes it different

- **It only uses what you've been taught.** A ledger records every word form and grammar point, unit by unit. The authoring tool refuses any sentence that uses something the book hasn't reached yet, so a unit never surprises you with words from later chapters.
- **Every answer is explained.** Each item has a "Why" panel saying why the answer is right, and each wrong choice has its own note on why it doesn't fit. Wrong choices are meant to be plausible, so you have to think about the mistake rather than spot a nonsense option.
- **Original sentences.** The book supplies the syllabus: which words, which grammar, in which order. Every sentence, dialogue and reading passage in the app was written for it; none is copied from the book's dialogues or exercises.
- **Honest about the grammar.** Where the book makes a choice that everyday Romanian doesn't always follow (for example, when to use *tu*, *dumneata* or *dumneavoastră*), items ask for "the book's choice" and don't call the other forms wrong. Every doubt about the Romanian is listed in [PROGRESS.md](PROGRESS.md).
- **Reason check (optional).** After you answer, you can pick which reasons explain the answer before the Why panel opens. This tests whether you understood the rule or just guessed right.
- **Spaced review and a Mistakes list.** Items you miss come back after 1, 2, 4, 8, 16 and 32 days.
- **Three levels.** Easy, Standard and Hard change the number of choices, the extra tiles in sentence building, and the pairs in matching.
- **Listening.** Sentences are read aloud with your device's Romanian (ro-RO) voice.
- **Rewards that never get in the way.** XP, a daily goal, badges and a streak (a campfire; every seventh day earns a spare log that keeps it burning through a missed day). Mărțișoare earned from perfect scores buy looks in the shop: fur colours for Ursu the bear, confetti and accent colours. There are no timers and no lives, and nothing hides the explanation.
- **Ask Claude.** When the page is hosted on claude.ai, a wrong answer offers "Ask Claude to explain more": a short explanation that only uses grammar from the units you have studied.
- **Works anywhere, offline.** One self-contained HTML page, an installable web app that runs offline, or an Android app. Progress stays on the device, with backup and restore to a file, and syncs between devices when the page is hosted on claude.ai.

## Building

Needs Node.js. You do not need the book to build the app.

```bash
node tools/build.js
```

This writes `dist/index.html` (open it in a browser), `dist/artifact.html` and `dist/web/` (the installable web app: upload the folder to any static HTTPS host).

```bash
node tools/validate.js
```

This checks every unit against the ledger and the content rules. The Android app is built with `node tools/apk.js`; its header lists the JDK and Android SDK it needs.

Authors of new units need their own copy of the book: see [CLAUDE.md](CLAUDE.md) for the rules and [content/SCHEMA.md](content/SCHEMA.md) for the format.

## Credits

- **Syllabus:** *Complete Romanian* (Teach Yourself), Dennis Deletant and Yvonne Alexandrescu, John Murray Press, 2012. The order of topics, the vocabulary chosen for each unit and the grammar points follow that book. If you use this app, please buy the book; the app makes little sense without it. No text, audio or images from the book are included in this repository.
- **Engine:** forked from a Hindi practice app by the same author, built the same way for *Complete Hindi* (Snell and Weightman).
- **Fonts:** Nunito (loaded from Google Fonts) and Lato Black (used for the app icon, `tools/fonts/`), both under the SIL Open Font License.
- **Written with** Claude (Anthropic).

"Teach Yourself" is a trademark of its owner, used here only to identify the book.
