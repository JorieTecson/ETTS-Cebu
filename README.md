# Elisse Tours website - static version (HTML, CSS, JavaScript)

No database and no server. It is plain files. Same design, palette, menus, and video as the ASP.NET version.

## See it on your computer
Double-click **index.html**. That is all.
(The page fonts, icons, and menu use Bootstrap from the internet, so you need to be online.)

## Put it online
Upload **everything in this folder** to any web hosting. Easy and free options:
- **Netlify Drop:** go to https://app.netlify.com/drop and drag this whole folder onto the page.
- **GitHub Pages:** put the files in a GitHub repository and turn on Pages in Settings.
- **Any hosting (cPanel, Hostinger, etc.):** upload the files into the `public_html` folder.

## What to edit (no coding needed)
You only need two files. Open them in Notepad or VS Code. Keep the "quote marks" and the commas.

### 1. `js/config.js` - contact info and lists
Phone numbers, emails, addresses, social links, services, team, awards, clients, FAQ, news posts, gallery photos, client feedback, and the visa countries and checklists.
After you save and refresh the browser, every page updates (menu, footer, contact page, buttons).

### 2. `js/tours-data.js` - tours and promos
- **Add a tour:** copy one whole `{ ... }` block, paste it after the last block (with a comma between blocks), and change the words.
- **Hide a tour:** change `status: "published"` to `status: "draft"`.
- **Home page:** set `featured: true` to show it on the home page.
- **Promos:** `promoPrice` shows a sale price. `promoEnd: "2027-03-31"` hides the tour by itself after that date.
- **Badges:** `newRoute: true` and `hotDeal: true`.
- **Pictures:** put the files in `images/tours/` and write the path, like `image: "images/tours/korea.jpg"`. Make pictures about 1200 pixels wide and under 300 KB so pages load fast on slow connections (tools like squoosh.app can shrink them).
- The first two tours (Korea 5D4N from 48,888 and Osaka 5D4N from 104,000) are **samples**. Replace their words.

Other pictures: logo in `images/`, team photos in `images/team/`, client logos in `images/clients/`, gallery in `images/gallery/`. Then write each path in `config.js`.

## Inquiry forms (important)
With no server, the forms work in one of two ways:
1. **Default:** when a visitor presses **Send Inquiry**, their email app opens with the message ready, addressed to elissetts@gmail.com (the Visa form goes to visa.elissetts@gmail.com). There is also a **Send by WhatsApp** button.
2. **Better:** get inquiries straight to your inbox, without the visitor's email app. Make a free form at https://formspree.io, copy its link (like `https://formspree.io/f/abcdwxyz`), and paste it into `formEndpoint` in `js/config.js`. Free plans have a monthly limit.

Inquiries are **not saved on the website**. They live in your email. (The ASP.NET version saves them in a database.)

## Pages
`index.html` Home, `about.html` (Our Story), `mission-vision.html`, `awards.html`, `team.html`, `services.html`, `tours.html` (all, or `?cat=international`), `tour.html?slug=korea-5d4n` (one tour), `packages.html`, `visa.html`, `clients.html`, `corporate.html`, `gallery.html`, `news.html`, `faq.html`, `terms-privacy.html`, `contact.html`, `404.html`.

## Please check before going live
- **Mission and Vision** (`mission-vision.html`) is draft wording. Replace it with the company's official text.
- **Visa checklists** use one general list for every country. Add each country's real list under `overrides` in `config.js`.
- **Booking terms and privacy policy** (`terms-privacy.html`) use the deposit and 45-day payment rule plus simple privacy wording. Please have the company review them.
- **News posts** are two sample travel tips. **Testimonials** and **gallery** are empty until you add real ones (those sections hide themselves while empty).
- Add the **Facebook page link** (`facebookUrl`) and **Messenger link** (`messengerUrl`) in `config.js`.
- Tour pictures: none are included. Tours show a "Photo coming soon" picture until you add them.

## Home page video
`videos/hero.mp4` plays slowly in the background (half speed, no sound, loops, about 630 KB). Phones and slower connections get `hero-small.mp4`. Data Saver, very slow connections, and "reduce motion" settings show only `hero-poster.jpg`. To change it, replace those three files and keep the names.

## Colors and fonts
Top of `css/base.css`: Primary `#70C5C5`, Background `#FFFFFF`, Text `#1F2937`, Secondary `#E8F5F4`. Darker teals are used for links and small text because the light teal is too pale to read on white.

## Folder map
```
index.html ... 404.html    the pages
css/                       base.css (colors, fonts, buttons), site.css (layout)
js/config.js               contact info and lists   <- edit
js/tours-data.js           tours and promos         <- edit
js/site.js                 menu, footer, chat button, hero video
js/tours.js                tour cards, Tours page, tour detail page
js/pages.js                services, team, awards, FAQ, visa, etc.
js/forms.js                inquiry forms
images/  videos/           pictures and the home video
```
