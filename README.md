# Dishlog

A food-memory and discovery app for urban diners in India. This repo holds a clickable, mobile-first prototype.

**Core loop:** Discover → Save → Try → Log → Remember → Recommend

## Run it

It's a single static page with no build step and no dependencies.

The live app is at [dishlog-nine.vercel.app](https://dishlog-nine.vercel.app). Every push to `main` is published there by Vercel, whose free plan allows 100 deployments a day.

- Open `index.html` in a browser, or
- serve the folder (`npx serve .` or `python3 -m http.server`) and open it on your phone.

Data is sample data, stored only in your browser (localStorage, with your own photos in IndexedDB). Use **Profile → Settings → Reset sample data** to start over.

## What's in it

- **Diary:** photo grid, a timeline (a month calendar, tap a day to open it), and a map of your food spots
- **Log a dish:** in under a minute, with how it was, note, friends, and visibility per memory (Only me / Friends / Everyone)
- **Revisits:** a repeat visit never overwrites earlier ones, and a line on the dish page shows how your opinion changed
- **Discover:** one feed of dishes from people you follow, with a dish from someone new after every two, ready to save or follow
- **Search:** opens on photos of dishes you haven't had yet. Start typing and it finds dishes, food spots, people and saves, with filters on top
- **Saved:** want to try, then tried, plus collections
- **Game layer:** XP and levels, weekly streaks, badges, food passport, a weekly food dare, friends league
- **Friends' profiles:** the same top as your own, then a photo grid. Tap a photo to open that dish, and scroll on through the rest
- **Your profile:** looks the way other people's do, with the dishes you share as Photos, a Timeline or a Map. Your level sits beside Edit profile, and only you see it. Settings, privacy and your data are behind the gear. The diary keeps everything, including what only you can see
- **Privacy:** private or public profile, bulk visibility, preview as a friend or a stranger, export, delete

## Design

Frosted glass over a soft, fixed backdrop: translucent tiles with a hairline edge, and real blur on the layers that float (navigation, sheets, dropdowns, messages). Food photos stand on their own with clean rounded corners and one fine line around the edge, never inside a tile. Lime is the one accent, used for the selected tab, the log button and progress. Small, plain headings in one typeface, black or white pill buttons, line icons and never emojis, and badges as collectible award stickers. The map is a soft illustrated city that fades into the page, with your food photos as square pins, a line through the spots in the order you visited, and a list below. The intro screen has your character in the middle with dishes slowly orbiting around it. Made to suit all ages: every tab is always named, Add stays in the middle, and text and buttons are sized to be easy to read and tap. Dark mode by default, with a light mode one tap away on the sun/moon button.

## Screenshots

Taken from the live prototype on a phone-sized screen, using the built-in sample data.

<p align="center"><img src="screenshots/01-landing.png" width="260" alt="Dishlog landing screen: Remember every dish. Discover what to try next."></p>

### Diary: photos, timeline and map

Every dish you've logged, as a photo grid, a month calendar, or a map of your food spots. "On this day" brings back an old memory.

<p align="center">
<img src="screenshots/02-diary-photos.png" width="260" alt="Diary photo grid with an On this day memory">
<img src="screenshots/05-timeline-calendar.png" width="260" alt="Timeline month calendar">
<img src="screenshots/06-map.png" width="260" alt="Map of food spots">
</p>

### Log a dish in under a minute

It starts with the photo and one tap for how it was, then the dish and the place, with recent ones a tap away. Date, friends, visibility and category are filled in for you and can be changed.


<p align="center">
<img src="screenshots/03-log-a-dish.png" width="260" alt="New memory screen: a photo of the dish, then how it was">
<img src="screenshots/07-dish-and-place.png" width="260" alt="Second page with the dish, place, note and details">
</p>

### Revisits never overwrite

"Had it again?" adds a new visit, and every earlier visit is kept in the dish's history.

<p align="center"><img src="screenshots/04-revisits-history.png" width="260" alt="Dish history showing visit 3 of a dish"></p>

### Privacy per memory

Memories are private by default. You choose who sees each one, set a default, change many at once, and preview your profile as a friend or a stranger.

<p align="center">
<img src="screenshots/12-visibility-per-memory.png" width="260" alt="Who can see this memory: Only me, Friends, Everyone">
<img src="screenshots/15-profile.png" width="260" alt="Your profile with counts and a photo grid of shared dishes">
<img src="screenshots/11-privacy-controls.png" width="260" alt="Choosing who sees new dishes">
</p>

### Discover and Saved: from a friend's tip to a real meal

See what friends shared, mixed with dishes from people you don't follow yet. Save one as "Want to try", or follow the person from their post. Then tap "I tried it" to log it.

<p align="center">
<img src="screenshots/10-discover-feed.png" width="260" alt="Discover: a note, then a tall dish photo with the dish, place and verdict on it">
<img src="screenshots/08-saved-to-tried.png" width="260" alt="Saved list with I tried it buttons and friend attribution">
</p>

### A quiet game layer

Three small tiles on the Diary: dishes, a weekly (not daily) streak and your level. Tap the level for Awards, a set of 18 illustrated award stickers (locked ones stay grey and show your progress round the edge), plus the passport, dare and league. In the passport every country and city has its own illustrated stamp (the Taj Mahal for India, the Gateway of India for Mumbai), pressed in once, the first time you see it after unlocking it. Cuisines have food stamps in the same style. Once a week you spin a wheel of dishes for one food dare ("Let the waiter choose for you"), then log what you ate to win 100 XP. The league puts the top three on a podium of their latest dishes and shows how much XP you need to pass the next friend.

<p align="center"><img src="screenshots/09-level-card.png" width="260" alt="Tiles for dishes, a 3-week streak and level 5">
<img src="screenshots/14-awards.png" width="260" alt="Awards: badges as illustrated stickers"></p>

## Files

- `index.html`: the whole app (HTML, CSS, JS)
- `img/mango.svg`, `img/jalebi.svg`: splash illustrations
- `stamp-art.js`: the passport stamp illustrations, one per country, city and cuisine
- `award-art.js`: the award stickers, one per badge (lettering outlined from Montserrat, SIL Open Font License)
- `food-art.js`: source for the dish illustrations (already inlined in `index.html`)
- `screenshots/`: images used in this README
