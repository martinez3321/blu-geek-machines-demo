# Blu Geek Machines website

A proper multi-page website for Blu Geek Machines, Apata, Ibadan.
Not a landing page. Pages: Home, Products, About, Blog (3 guides), Contact.

Live domain (after deployment): https://blugeekmachines.com

## Pages

- `/` Home: hero, all products, how buying works, services, blog guides, FAQ, contact form
- `/products/` All 13 products with category filters
- `/about/` About the business, services, how buying works
- `/blog/` Blog listing with category filters
- `/blog/how-to-choose-poultry-incubator-size-nigeria/`
- `/blog/battery-cage-buying-guide-nigeria/`
- `/blog/feed-mill-machine-buying-guide-nigeria/`
- `/contact/` WhatsApp enquiry form, address, phones, hours, FAQ
- `/admin/` Simple admin instructions page (noindex)

## How Martino edits the website himself (the backend)

No Supabase. No WordPress. No hosting payment. The backend is Pages CMS,
a free form-based editor that logs in with GitHub, the same account that
already owns this website.

1. Go to https://blugeekmachines.com/admin/ and tap **Open admin login**,
   or go straight to https://app.pagescms.org/
2. Sign in with your GitHub account.
3. **First time only:** GitHub asks you to approve Pages CMS access to the
   `blu-geek-machines-demo` repository. Approve it once. You never do
   this again.
4. Pick **Products**, **Blog posts** or **Website settings**.
5. Change the words or photo in the simple form.
6. Tap **Save**. The website updates by itself in about one minute.

What you can edit:

- **Products:** name, category, description, key points, photos,
  price note, WhatsApp message. Add a new product, or set one to Draft
  to hide it.
- **Blog posts:** title, summary, photo, article body, WhatsApp box.
  Write normal paragraphs and leave one empty line between paragraphs.
  A new post appears on the blog page and opens at its own link.
- **Website settings:** phone numbers, WhatsApp number, address,
  opening hours, homepage headline and intro, hero photos.

Keep your GitHub password safe. Anyone with that login can edit the website.

## Honest limitations

- Editing needs your GitHub login. There is no separate username and
  password for the website itself. That is the trade for no extra payment
  and no technical database.
- A brand-new blog post added in admin opens and reads correctly, but
  Google sees it through the site's fallback page, so it will not rank as
  well as the 3 built-in guides until a proper page file is created for
  it. Ask Muse to "make a proper page" for a new post when it matters.
- Page layout and design are not editable in admin. Words, photos,
  products, posts and contact details are.
- Prices stay "on request" by design, because machine prices change.

## How it works (for whoever deploys it)

- Plain static HTML/CSS/JS. No build step. Hosts free on GitHub Pages.
- `content/products.json`, `content/blog.json`, `content/settings.json`
  hold the editable content. `.pages.yml` defines the admin forms.
- Every page also contains the full static HTML, so the site works even
  if JavaScript or the JSON files fail to load. When JSON loads, products,
  blog listing, article body and settings refresh from it, so admin edits
  publish without touching HTML.
- Photos live in `assets/img/` (real stock heroes, Martino's product
  photos, illustrative photos labelled as illustrative).
- `CNAME` = blugeekmachines.com. `robots.txt` and `sitemap.xml` included.
  Canonical URLs, Open Graph, Twitter cards and LocalBusiness / Product /
  BlogPosting schema on every page.

## Deployment (not done yet, needs Martino approval)

This folder is deploy-ready but has NOT been pushed to GitHub or the live
site. To deploy: replace the contents of the `martinez3321/blu-geek-machines-demo`
repository with this folder (keep the custom domain blugeekmachines.com
and Enforce HTTPS in GitHub Pages settings), then verify
https://blugeekmachines.com/ and each page. DNS does not change.
