# Separate RocksCart website project

- [x] Prepare a clean website-only source package with the page at `/`.
- [x] Verify the standalone package builds and renders on desktop and mobile.
- [x] Inspect the ZIP contents and provide it for Lovable's project import.
- [x] Keep `/website` in the current app while preparing the standalone package.
- [x] Remove `/website` from this mobile app project after the separate website project is working.

# Fresh Vegetables catalogue update

- [x] Add the 14 requested vegetables with individual photos and bilingual search names.
- [x] Verify category placement, search, and adding a new vegetable to the cart.

# Fruits catalogue update

- [x] Add eight requested fruits with individual photos and searchable alternate names.
- [x] Verify Fruits placement, search, photo loading, and adding a new fruit to the cart.

# Four additional vegetables

- [x] Add fresh turmeric, fresh soybeans, sprouted chickpeas, and sprouted moong with separate photos.
- [x] Verify category placement, alternate-name search, photos, and adding to the cart.

# Pulses & Oils

- [x] Rename Pulses to Pulses & Oils, with a new category photo and banner.
- [x] Add four edible oils with individual photos; keep the 11 pulses.
- [x] Verify names, photos, cart and wishlist on phone and desktop widths.

# Theme choice

- [x] Add a saved light/dark choice in Profile with global dark appearance.
- [x] Verify the light default, theme switching, and persistence across pages and reloads.

# My Deals tab

- [x] Replace the bottom Wishlist tab with My Deals while preserving Profile access to Wishlist.
- [x] Show existing promotions, coupons and delivery offers only, without product listings or a cart bar.
- [x] Verify the offers-only page and coupon copying in both themes.

# Banner video

- [x] Add a video slide to the banner slider on Home and My Deals, with sound and pause controls.
- [ ] Use a dummy clip for now; swap in the customer's real video when they provide it.

# Reference design and sub-categories

- [x] Category screen: side list of sub-categories with the product grid beside it.
- [x] Product cards and Home category tabs in the reference style.
- [x] Verify sub-category switching, adding to cart and both themes.
- [x] Use the user's sub-category names: Seasonal, Leafy & Herbs, Premium & Exotic, plus everyday groups.

# WhatsApp notifications choice

- [x] Checkbox on the login screen (and a switch in Notification Preferences) to receive notifications on WhatsApp; saved choice only, no messages are sent in this prototype.

# Other types on the product page

- [x] Show other types of the same item (e.g. tomatoes) on each product page.

# Chatbot

- [x] Chat assistant screen with ready-made answers (orders, delivery, offers, refunds, payments, products), opened from Home, Profile and Help.

# Add items after ordering

- [x] "Forgot to add something?" on the order confirmation page: add items at no extra fee for 30 minutes after ordering.

# Flutter app

- [x] Full Flutter app (Android + iPhone) for every screen with the same sample data, delivered as a ZIP in Files.
- [ ] Build and run it on a real Android phone and iPhone – needs the user's or their developer's computer (iPhone needs a Mac).

# Self-hosted database design

- [x] Design the PostgreSQL schema for customer accounts, catalogue, stock, orders, payments, Super Admin/Rider assignments, delivery photos and notification jobs.
- [x] Validate the schema and reference seed with executable PostgreSQL-engine tests.
- [x] Deliver the standalone SQL, design/security documentation and tests as a downloadable ZIP, without connecting Cloud or changing the UI app.

# Self-hosted backend API

- [x] Node.js (NestJS) API on the PostgreSQL design: customer OTP sign-in, catalogue, account, checkout, add-items window, stock with per-product low-stock alerts, Super Admin and Rider endpoints, photo-only delivery, order updates queue; 46 API tests on real PostgreSQL; delivered as a ZIP in Files.
- [x] Backend v1.1 (RocksCart-Backend-API-v2.zip): the Super Admin manages everything without a developer – categories and sub-categories, deletes for unused items, chat answers, variety groups, pages, customer detail, history of changes, sales report; 61 API tests.
- [x] Separate website at `/` and Super Admin / Rider mobile-friendly portal under `/admin`: delivered RocksCart-Website-Portal-v1.zip; 12 unit tests and real API workflows passed, layouts checked at 320/390/1280px. App-store links await published listings; hosting remains external.
- [ ] Connect the Flutter app to the API (replace sample data) – waits on the user saying to start.
- [ ] Online payment gateway and SMS / WhatsApp / push provider relays – need the user's provider accounts.
- [ ] User to confirm: should adding items close once the order is out for delivery?
