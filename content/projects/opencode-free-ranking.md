---
title: "ZENFREE"
summary: "Free OpenCode Zen and OpenRouter models, refreshed daily and ranked by the Artificial Analysis Intelligence Index."
date: 2026-12-10
repo: opencode-free-ranking
demo: https://zeinzulaziz.github.io/opencode-free-ranking/
language: JavaScript
cover: assets/img/opencode-free-ranking.webp
tags: ["opencode", "ranking", "static-site"]
draft: false
---

Finding which free OpenCode models are actually worth using means re-checking a list that changes daily. ZENFREE collects the free OpenCode Zen and OpenRouter models every day, matches each one to its Artificial Analysis Intelligence Index score, and shows them as a ranking with context size and the change since the previous snapshot.

A GitHub Actions workflow runs the sync daily. It filters each provider listing to chat models with zero input and output price, then matches them to Artificial Analysis through the official free API. Models with no matching score are listed as unrated, never given a guessed number. If a model that had a score yesterday loses it, the sync stops instead of publishing a degraded ranking.

The result is one self-contained HTML file with no server and no dependencies, so a visit is a single request. Scores and metadata can be delayed or incomplete, and the page attributes its rankings to Artificial Analysis.
