---
title: "GTM Engineer vs Growth Engineer: Beda Fokus dan Cara Mulai dari Nol"
date: 2026-12-02
type: article
description: "Dua peran yang sering tertukar: GTM Engineer membangun sistem penjualan, Growth Engineer membangun pertumbuhan produk. Ini bedanya, plus roadmap 90 hari untuk mulai dari nol."
tags:
  - karier
  - gtm
  - growth
draft: false
---

GTM Engineer dan Growth Engineer sering disebut di konteks yang sama karena keduanya menyentuh data, automation, dan AI. Tapi pekerjaan sehari-harinya berbeda, dan jalur masuknya juga berbeda.

## Dua peran, satu wilayah abu-abu

| | **GTM Engineer** | **Growth Engineer** |
| --- | --- | --- |
| **Fokus** | Sistem go-to-market dan pipeline sales | Pertumbuhan produk: acquisition, activation, retention, monetization |
| **Yang dibangun** | Enrichment data, scoring, routing, outbound sequence, integrasi CRM | A/B test, onboarding flow, in-app experiment, event tracking |
| **Tools utama** | Clay, HubSpot/Salesforce, n8n/Zapier/Make | Amplitude/Mixpanel/PostHog, Statsig/LaunchDarkly, Segment |
| **Skill teknis** | Low-code, SQL dasar, API/JSON | Coding production (JS/TS, React, backend), SQL kuat |
| **Latar belakang umum** | SDR, RevOps, growth ops | Software engineer |
| **Ukuran hasil** | Meetings booked dan pipeline | Conversion, retention, growth loop |

Ringkasnya: GTM lebih tepat disebut *sales systems builder*, Growth lebih tepat disebut *product growth coder*.

## GTM Engineer: pembangun sistem penjualan

Tugasnya membuat tim sales bisa bekerja dengan daftar yang tepat, di waktu yang tepat, tanpa kerja manual berulang. Itu berarti mengambil data mentah (perusahaan, kontak, sinyal pembelian), memperkayanya, memberi skor, lalu mengalirkannya ke CRM dan sequence outbound.

Yang dibutuhkan bukan hanya kemampuan teknis, tapi juga pemahaman komersial: siapa buyer-nya, apa ICP-nya, sinyal apa yang menandakan perusahaan sedang siap membeli.

## Growth Engineer: orang teknik di dalam produk

Fokusnya di dalam produk. Menentukan event apa yang perlu dilacak, memasang tracking dengan benar, merancang eksperimen, lalu mengirim perubahan ke production. Eksperimen yang tidak jalan di production tidak menghasilkan apa-apa, jadi peran ini menuntut kemampuan engineering yang sebenarnya: JavaScript/TypeScript, React, backend, Git, dan SQL yang kuat.

## Mulai dari GTM Engineer kalau baru dari nol

Jalur ini lebih ramah pemula karena tidak menuntut coding production. Mayoritas orang di jalur ini belajar sendiri, dengan waktu realistis 3–6 bulan fokus atau 90 hari intensif.

### 1. Dasar bisnis GTM (1–2 minggu)

Pahami ICP, funnel, outbound, cold email, dan buying signal seperti pendanaan baru, hiring, atau pergantian tech stack. Baca playbook outbound dan metriknya: reply rate, positive reply rate, meetings booked.

### 2. Core tools

- **Clay** — paling penting, dipakai hampir semua GTM Engineer. Selesaikan Clay University (gratis), lalu latih enrichment table, waterfall, scoring, dan AI column.
- **CRM** — HubSpot free atau Salesforce developer org.
- **Automation** — n8n (gratis, bisa self-host) atau Zapier/Make.
- **Dasar teknis** — SQL, API/JSON lewat Postman, sedikit scripting Python.

### 3. Bangun portfolio

Ini bagian yang paling menentukan. Buat 2–3 sistem end-to-end yang benar-benar jalan:

- Enrich daftar perusahaan, beri skor, sinkron ke CRM, lalu picu sequence.
- Daftar berbasis sinyal, misalnya perusahaan yang baru mendapat pendanaan.
- Workflow riset AI yang menghasilkan first line email personal.

Dokumentasikan dengan urutan: masalah, tools, logika, hasil. Data uji tidak masalah selama logikanya jelas. Untuk data nyata, tawarkan bantuan gratis ke founder atau startup kecil dan jadikan itu case study.

### 4. Rencana 90 hari

- **Hari 1–30:** fondasi — CRM, Clay, dasar API.
- **Hari 31–60:** tiga portfolio play.
- **Hari 61–90:** jalankan satu play secara live, lalu tulis case study publik di LinkedIn atau Notion.

Bahan belajar: Clay University, HubSpot Academy, panduan gratis dari komunitas GTM engineering. Kalau butuh struktur, ada juga course berbayar.

## Jalur Growth Engineer

Peran ini lebih teknis, dan titik masuknya menentukan apa yang perlu ditambahkan.

**Kalau dari software engineer**, tambahkan: literasi funnel, desain eksperimen (hipotesis, statistik, power analysis), metrik produk (AARRR, activation, retention), dan product analytics. Praktiknya dengan memasang event tracking dan mengirim A/B test kecil di side project atau tool internal.

**Kalau dari marketing atau growth**, tambahkan: JavaScript/TypeScript, React, dasar backend, SQL, dan Git. Lalu pelajari product analytics dan feature flag.

Portfolio yang dihargai di peran ini adalah eksperimen yang benar-benar dikirim beserta hasil terukurnya, tracking plan yang bersih, dan tool internal yang memudahkan tim marketing atau product.

Bahan belajar: program growth engineering dari Reforge kalau budget memungkinkan, blog Andrew Chen, Growth Engineering Handbook, praktik di side project SaaS open source, dan buku *Hacking Growth*.

## Yang berlaku untuk keduanya

- **Portfolio mengalahkan sertifikat.** Yang dilihat adalah apa yang pernah dibangun, bukan judul kursus.
- **Masuk lewat peran yang berdekatan.** RevOps, SDR, marketing ops, atau junior engineer sambil membangun skill.
- **Remote membuka banyak pintu.** Banyak perusahaan US dan EU merekrut kedua peran ini secara remote.
- **Pakai AI sebagai alat kerja.** Claude atau Cursor untuk scripting, riset, dan draft copy.
- **70% praktik, 30% teori.** Setiap minggu harus ada output yang bisa ditunjukkan.
