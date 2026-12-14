---
title: "Ceramic Tile Calculator"
summary: "A static calculator that estimates ceramic tile boxes, mortar, grout, floor leveling material, skirting, and total material cost for a room."
date: 2026-12-14
repo: kalkulator-keramik
demo: https://zeinzulaziz.github.io/kalkulator-keramik/
language: JavaScript
cover: assets/img/kalkulator-keramik.webp
tags: ["calculator", "construction"]
draft: false
---

The calculator takes room dimensions, tile size, layout pattern, and optional skirting, then works out how many boxes to buy. It includes waste allowance for straight and diagonal layouts, so the estimate accounts for cuts and breakage instead of only the net floor area.

Beyond tiles, it estimates ceramic adhesive mortar, grout, leveling cement and sand for rough floors, plus skirting pieces cut from full tiles. Prices can use a market range per box or a manual price entered from a local store.

Everything runs as a static page with no build step or backend. Tile sizes, coverage, weights, and price ranges live in a separate JSON file, so the reference data can be updated without touching the calculation logic. A shopping checklist can be copied to WhatsApp for a trip to the hardware store.
