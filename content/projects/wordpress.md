---
title: "WordPress"
summary: "WordPress sites in production: an academic publishing platform on Qur'anic studies, plus two florist shops with WooCommerce catalogues and WhatsApp ordering. Built to stay editable and fast long after launch."
date: 2026-10-29
demo: https://studitafsir.com/
language: WordPress
tags: ["wordpress", "woocommerce", "performance"]
draft: false
---

The problem was not getting these sites online. It was keeping them useful for the people who run them long after the build was done.

A launch screenshot proves a site can look finished. These sites are judged by whether they stayed stable after plugin updates, theme changes, hosting migrations, and years of unsupervised edits.

| Site | Function | Stack | First byte | Page weight |
|---|---|---|---|---|
| [cikhaflorist.com](https://cikhaflorist.com/) | Florist in Nganjuk: flower-board and bouquet catalogue, WhatsApp ordering | WordPress, WooCommerce, Blocksy, LiteSpeed Cache | 0.11 s | 228 KB |
| [karanganbungangawi.com](https://karanganbungangawi.com/) | Florist in Ngawi: flower-board and bouquet catalogue, WhatsApp ordering, local delivery | WordPress, WooCommerce, Blocksy, LiteSpeed Cache | 0.11 s | 131 KB |
| [studitafsir.com](https://studitafsir.com/) | Academic publishing platform on Qur'anic studies, multiple authors | WordPress | 0.43 s | 85 KB |

First byte and page weight measured on 19 December 2026 from Indonesia, document size as served.

## Scope of work

- Theme and plugin selection, kept to a minimum from the first commit
- Caching and image handling, to hold each page under 200 KB where possible
- A content model the owners can extend without breaking the layout
- Product catalogues and WhatsApp ordering for the two florist shops
- WordPress core, plugin, and PHP updates after launch
- Fixing breakage caused by updates

## Constraints

The budget was small, using the owners' own photography and copy. The visual result reflects that, and I would approach the builds differently today.

The trade was deliberate: a maintained site that still publishes or converts is worth more to its owners than one that photographs well and is left to decay.

## Result

The three sites run on WordPress without a rebuild. `studitafsir.com` published new material in September 2026, six years after launch. The two florist shops keep their catalogues and WhatsApp ordering live for customers in Nganjuk and Ngawi.

## What I would do differently

- Cap the plugin count from week one, not year three
- Hand over a written update and backup schedule, so the sites do not depend on one person's memory
- Charge for maintenance from the start; these sites ran unprotected for years because that was the arrangement I offered
