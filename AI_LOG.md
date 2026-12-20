# AI_LOG.md

## Tool used
I used Claude (an AI assistant by Anthropic) in one long chat on 20 December 2026. It helped me understand the assignment, choose a topic, build the first version of the site, collect prices from online menus, write the Git steps, and read my DevTools screenshots. I tested and published the site myself.

## The 5 most important prompts and what I did with each answer

1. **"Read Assignment1_SDG_Local_Impact_Site.pdf."** Claude read the PDF from my Google Drive and summarised the rules, the marks and the deadline. I used the summary as my checklist.
2. **"Choose a topic for me", then "choose any other topics".** Claude first suggested pharmacies and clinics (SDG 3). That would have needed me to visit places, and I had little time, so I asked for other ideas. I chose SDG 2 (Zero Hunger, affordable food): comparing the price of one dish (usually veg momo) at 15 places in Koteshwor.
3. **"Step by step guide on how I can complete this project."** Claude gave a plan and the first version of index.html, style.css, script.js, data.json and the Markdown files. I put them in my VS Code folder, ran them with Live Server, and fixed the problems I found when it did not open at first.
4. **My DevTools screenshots.** I sent my Network-tab screenshots and Claude explained them (status 200 and 304, cache, gzip). It also found that my `second-load.png` showed 200 and not 304, so I retook it. I wrote the final `NETWORK.md` from the facts in my own screenshots and my own `nslookup` result.
5. **Git and publishing help.** Claude explained the Git commands (add, commit, push), what the commit editor was, and how to rename `LightHouse.png` to `lighthouse.png` on Windows. I ran every command myself.

## A place where the AI was wrong or unhelpful, and how I found out
- **The data.** The prices were read from online menus (Foodganj and Pathao Food) on 20 December 2026, not collected at the shops. Delivery-app prices can be higher than shop prices, so I wrote this clearly in `sources.md` and the README. The AI did not make up any records.
- **Pathao decimals.** Some Pathao prices had decimals (like 182.75) because of discounts. I kept the number as shown and wrote the normal price in the `note` field.
- **A contradiction in NETWORK.md.** The first draft said the second load returned 304, but my screenshot showed 200. I found this by comparing the text with my screenshot, and I replaced the screenshot.
- **A claim I could not verify.** An early draft said fetch() was on "line 47 of script.js". I could not confirm that, so I removed it.
- **FILL IN** anything else you found when you tested it yourself (for example a bug in search, filter or the form, and how you fixed it). If there was none, write: "I did not find other problems."

## One feature I wrote or rewrote myself
**FILL IN.** Pick one real thing you changed by hand (for example the text of a validation message, a CSS colour or a sort rule), and say what you changed and why. If you have not changed anything yet, do not write this section. Make one small change first, test it, and commit it.

## What I understand
I can explain how script.js loads data.json with fetch(), builds the cards with map, and combines search, the category filter and sorting. I can also explain how the summary panel is computed with reduce, how favourites and new places are saved in localStorage, and why the site is static.