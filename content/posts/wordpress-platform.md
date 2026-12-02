---
title: 'Six Years of WordPress: Keeping a Publishing Platform Alive'
date: 2026-11-28
type: article
description: What it takes to keep an academic publishing site useful for six years without a rebuild.
tags:
  - wordpress
  - case study
draft: false
---

## The problem

Getting studitafsir.com online was never the hard part. The hard part was keeping it useful for the people who publish on it long after handover. A launch screenshot proves a site can look finished. It says nothing about what happens after plugin updates, hosting migrations, and years of edits by authors who are not developers.

## Context

studitafsir.com is an academic publishing platform on Qur'anic studies with multiple authors. The budget was small, and the visual result reflects that. I would approach the build differently today. The trade was deliberate: a maintained site that still publishes is worth more to its owners than one that photographs well and is left to decay.

## What I built

- A WordPress setup with theme and plugin selection kept to a minimum from the first commit
- Caching and image handling to hold each page under 200 KB
- A content model the owners can extend without breaking the layout
- Core, plugin, and PHP updates after launch, including fixes when an update broke something

## Technical contribution

The work was not a single build. It was a small set of decisions made early and then defended for six years: few plugins, a page weight budget, a content model that authors could use without calling me, and a maintenance routine that kept the site alive after I stepped back.

Measured on 29 October 2026 from Indonesia, uncached, the first byte was 0.50 s and page weight was 85 KB. Those are observations from that day, not a promise about future measurements.

## What is true today

The site has been in production for six years without a rebuild. It published new material in September 2026, six years after launch. [studitafsir.com](https://studitafsir.com/) is the live reference.

## What I would change

- Cap the plugin count in week one, not year three
- Hand over a written update and backup schedule, so the site does not depend on one person's memory
- Charge for maintenance from the start, instead of leaving it uncovered for years
