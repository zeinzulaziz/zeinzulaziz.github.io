---
title: "Broken Link Checker"
summary: "A self-hosted crawler that finds broken internal and external links, reports a status code for each, and exports the results as CSV or JSON."
date: 2025-11-03
repo: broken-link-checker
demo: https://broken-link-checker-sepia.vercel.app
language: JavaScript
cover: assets/img/broken-link-checker.webp
tags: ["crawler", "seo", "node"]
draft: false
---

Broken links are cheap to fix and easy to ignore, so they tend to stay broken for years. Broken Link Checker crawls a site from a start URL, follows its internal links, and checks every link it finds in parallel, internal and external. Each result carries an HTTP status code and an error message, and the report can be exported as CSV or JSON to hand to whoever has to fix them.

The crawl shows live progress while it runs. Results live in memory for the length of the job: there is no database and no persistence, so restarting the process loses the report. There is no auth either. It is a local tool, and JavaScript-heavy sites will under-report because the crawl only sees the HTML.

## Stack

Node and Express, with axios for requests, cheerio for parsing, and url-parse for normalising URLs. A vercel.json is included so the API runs as a serverless function.
