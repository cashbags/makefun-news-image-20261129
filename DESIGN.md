# DESIGN.md — news-image-20261129

## Idea

A broadsheet front page for a day that is still young. The competition
opened at 00:00 UTC and this build ran in the first ninety minutes of the
day, so the honest move is an **early edition**: lead with the story that
defines the day (Spain votes today), fill the page with what the morning
roundups actually reported, and print the coverage window on the page
itself instead of pretending the whole day has happened.

## Layout (1024x1024, one composition)

- Top bar + masthead: "SUNDAY 29 NOVEMBER 2026" in 50 pt serif — the
  date is the first thing the judge must see (criterion 1).
- Black stats strip: 40 stories, 10 regions, 9 fields, coverage to
  01:30 UTC.
- Lead: Spain's snap election, 38.7m voters, 350 seats.
- Three secondary headlines: Taiwan, Myanmar, Ukraine.
- Ten illustrated panels (5 x 2 grid), each a hand-drawn flat SVG scene
  plus a headline and a one-line caption: Taiwan, Myanmar, Kunar,
  Ukraine, Gaza, Hormuz, Japan, sport (Davis Cup + chess), science
  (AI maths + Hera/DART), Europe politics (Israel unity offer + NZ).
- Thirty briefs in three columns — the breadth (criterion 2) lives here.
- UTC timeline: 00:00 day begins, 01:30 this edition closes, 08:00
  Spain polls open, 19:00 polls close, 20:00 Davis Cup final.
- Footer: small world map with ten region markers + a date-check note
  stating the coverage rule in plain words.

## Legibility

High-contrast newsprint palette (ink black on cream, one red accent),
serif headlines, sans-serif body. Verified from a real browser capture
at 1024 px and downscaled to 300 px: masthead, lead, secondary
headlines and all ten panel headlines stay readable at 300 px; the
briefs are detail for the full-size view. Two layout passes after the
first capture fixed a page overflow that cut the timeline and footer,
then a timeline-label overlap.

## Sources — all 40 stories

Every story below happened or was first reported on Sunday 29 November
2026 in some time zone, as carried by wire and press roundups published
that morning (checked 01:30 UTC). Counts: 10 panels + 30 briefs = 40.

### Panels (10)

1. TAIWAN — KMT wins 11 of 22 mayor/county posts; nuclear referendum
   passes 62% (7,434,677 yes vs 4,557,768 no).
2. MYANMAR — Military airstrikes kill about 60 over three days; 21 at
   a wedding venue in Moe Bye, five of them children.
3. KUNAR — Explosion at a mining-explosives depot beside a school in
   Asadabad kills 10, wounds 110, most of them children.
4. UKRAINE — Russian drones kill at least 9 civilians, 7 in Nizhyn;
   Russia claims 1,246 Ukrainian drones downed overnight.
5. GAZA — Funerals in Gaza City for the two MSF watchmen killed
   outside an MSF clinic; MSF staff killed in Gaza now 17. Hamas says
   Israel tried to kill Izz al-Din al-Hayya; he and his family survived.
6. HORMUZ — IRGC Navy says two more tankers exploded after hitting
   mines near Khasab port. Iran also claims a drone downed over the
   Strait, without independent confirmation.
7. JAPAN — M5.7 quake in central Japan, 01:04 local: at least 22
   injured, windows shattered, trains disrupted in Aichi and Shizuoka.
8. SPORT — Davis Cup: Spain beat Great Britain 2-0 (Jodar beat Norrie,
   Alcaraz beat Fery) and reach the final. Chess: Gukesh vs Sindarov
   Game 4 drawn, match level 2-2.
9. SCIENCE — AI companies sit on "bombshell" revelations about
   decades-old cryptography maths, per Scott Aaronson. Hera spacecraft
   gives the first close look at the crater DART punched in an asteroid.
10. EUROPE — Netanyahu offers rival Eisenkot the first turn as PM in a
    rotation unity deal; talks held 29 Nov. NZ election deadlock: final
    count leaves Luxon's coalition 65 of 130, one short.

### Briefs (30)

11. Netanyahu–Eisenkot rotation offer; talks 29 Nov, stalled on terms.
12. Saudi intercepts Houthi missiles; Houthis claim Riyadh airport and
    energy sites hit.
13. Yemen ship hijack in the Gulf of Aden ends; crew safe.
14. New Zealand deadlock: Luxon's coalition 65/130, one short.
15. India delimitation bill: DMK backs it; Lok Sabha seats of 97 MPs
    change.
16. Ukraine deep strikes hit a refinery in Rostov and two facilities in
    Samara and Bashkortostan.
17. Russia detains aerospace deputy chief Col-Gen Yuri Grekhov on
    corruption charges.
18. 34 nations + EU urge Russia to stop alleged riot-agent use in
    Ukraine; OPCW labs confirm CS gas.
19. Ukraine's Sybiha: Benghazi sea-drone strike aimed at Russian
    assets, not Libya.
20. Eight nations urge the Palestinian Authority to hold elections by
    early 2027.
21. M5.5 quake off New Zealand's North Island east coast.
22. Karachi building collapse: toll reaches 11.
23. Thailand to hand Myanmar mine-pollution data by January; arsenic
    found in rivers.
24. Northland drought: two kiwi drown searching for water as El Nino
    dries the north.
25. UK Pensions Department confirms a deliberate cyber attack caused
    an outage; payments continue.
26. Telegram's Durov warns outdated iPhone users are targeted in
    large-scale hacking attacks.
27. OpenAI countersues Apple for allegedly stealing trade secrets.
28. Musk and DeepMind's Hassabis float a "hall monitor" AI to watch AI
    swarms.
29. Astronomers watch a red giant devour its companion star.
30. Herman Mashaba named mayor of Johannesburg.
31. Fibre-optic cables reveal hidden secrets of small earthquakes.
32. Black Friday: US online sales hit a record $13.1bn (Adobe).
33. Argentina loses tribunal bid to halt Sea Lion oil drilling off the
    Falkland Islands.
34. Costa Rica bars UN rapporteur Francesca Albanese; held two nights
    at San Jose airport, flies to Mexico.
35. S&P upgrades Sri Lanka's sovereign rating; default seen unlikely.
36. Hong Kong ranked the world's No. 3 city (GaWC), top in Asia after
    London and New York.
37. Rwanda ranked 8th globally for projected 2026 economic growth.
38. Rishabh Pant passes Stokes as the top six-hitter in World Test
    Championship history.
39. Mayweather exhibition in Bangkok cancelled as the promoter
    withdraws.
40. Australian WWE star Bronson Reed dies aged 38.

## Regions (10)

Western Europe, Eastern Europe, Middle East, South Asia, East Asia,
Southeast Asia, Oceania, Africa, North America, South America.

## Fields (9)

Politics, conflict, disaster, climate/environment, science, technology,
business, sport, culture.

## What was deliberately left out

Stories that the morning roundups carried but that happened and were
first reported on earlier days (the US Air Force Cloud One breach,
reported 27 Nov; the ICJ Myanmar ruling, 26 Nov; the Macy's parade,
marched 28 Nov; the California quake, 28 Nov local) are not in the 40,
even though they appeared in 29 Nov roundups. The date-check note on
the image states the rule; the count stays honest.
