/* Single-article loader for post.html — the fallback for old ?slug= links.
   Articles are prerendered at post/<slug>/ by tools/build.mjs, and the blog
   index is prerendered into blog.html, so the list no longer needs a renderer
   at runtime. This file only exists so a link written before the prerendered
   pages still resolves, and it points every signal at the canonical page. */
(function () {
  "use strict";

  const REPO = "zeinzulaziz/zeinzulaziz.github.io";
  const BRANCH = "main";
  const POSTS_DIR = "content/posts";
  const RAW_BASE =
    "https://raw.githubusercontent.com/" + REPO + "/" + BRANCH + "/" + POSTS_DIR + "/";

  /* ---------- utilities ---------- */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // The canonical article URL is the prerendered page built by tools/build.mjs.
  function postUrl(slug) {
    return "post/" + encodeURIComponent(slug) + "/";
  }

  function parseFrontmatter(raw) {
    const text = String(raw || "").replace(/^﻿/, "").replace(/\r\n?/g, "\n");
    const match = text.match(/^---\n([\s\S]*?)\n---\n?/);
    if (!match) return { data: {}, body: text };

    const data = {};
    const lines = match[1].split("\n");
    for (let i = 0; i < lines.length; i++) {
      const kv = lines[i].match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
      if (!kv) continue;
      const key = kv[1].toLowerCase();
      let value = kv[2].trim();

      if (value === "") {
        // List YAML multi-line (format output CMS): kumpulkan baris "- item".
        const items = [];
        let j = i + 1;
        while (j < lines.length && /^\s*-\s+/.test(lines[j])) {
          items.push(lines[j].replace(/^\s*-\s+/, "").trim().replace(/^["']|["']$/g, ""));
          j++;
        }
        if (items.length) {
          data[key] = items;
          i = j - 1;
          continue;
        }
      }

      if (/^".*"$|^'.*'$/.test(value)) value = value.slice(1, -1);
      if (value === "true") value = true;
      else if (value === "false") value = false;
      else if (value.startsWith("[") && value.endsWith("]")) {
        value = value
          .slice(1, -1)
          .split(",")
          .map(function (item) {
            return item.trim().replace(/^["']|["']$/g, "");
          })
          .filter(Boolean);
      }

      data[key] = value;
    }

    return { data: data, body: text.slice(match[0].length) };
  }

  function toArray(value) {
    if (Array.isArray(value)) return value;
    if (typeof value !== "string" || !value.trim()) return [];
    return value
      .split(",")
      .map(function (t) {
        return t.trim();
      })
      .filter(Boolean);
  }

  function formatDate(value) {
    if (!value) return "";
    const date = new Date(value);
    if (isNaN(date.getTime())) return String(value);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function normalize(raw, fallbackSlug) {
    const parsed = parseFrontmatter(raw);
    const d = parsed.data;
    const slug = String(d.slug || fallbackSlug || "").trim();
    const title = d.title || slug.replace(/-/g, " ");

    return {
      slug: slug,
      title: title,
      date: d.date || "",
      description: d.description || d.summary || "",
      tags: toArray(d.tags),
      body: parsed.body,
      url: postUrl(slug),
    };
  }

  function readingTime(body) {
    const words = (String(body || "").replace(/```[\s\S]*?```/g, " ").match(/\S+/g) || []).length;
    return Math.max(1, Math.round(words / 200));
  }

  /* ---------- data ---------- */

  function fetchText(url) {
    return fetch(url, { cache: "no-cache" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status + " — " + url);
      return res.text();
    });
  }

  function listRemoteFiles() {
    const url =
      "https://api.github.com/repos/" + REPO + "/contents/" + POSTS_DIR + "?ref=" + BRANCH;
    return fetch(url, { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) throw new Error("Daftar post tidak valid");
        return data
          .filter(function (item) {
            return item.type === "file" && /\.md$/i.test(item.name) && item.name.charAt(0) !== "_";
          })
          .map(function (item) {
            return {
              slug: item.name.replace(/\.md$/i, ""),
              url: item.download_url || RAW_BASE + item.name,
            };
          });
      });
  }

  // Frontmatter slug can differ from the file name on older articles. Filename
  // is the identity that actually exists in the repo, so it wins as the URL.
  function findByFrontmatterSlug(slug) {
    return listRemoteFiles().then(function (files) {
      return Promise.all(
        files
          .filter(function (file) {
            return file.slug !== slug;
          })
          .map(function (file) {
            return fetchText(file.url)
              .then(function (raw) {
                const parsed = parseFrontmatter(raw);
                return String(parsed.data.slug || "").trim() === slug
                  ? normalize(raw, file.slug)
                  : null;
              })
              .catch(function () {
                return null;
              });
          })
      ).then(function (posts) {
        const found = posts.filter(Boolean)[0];
        if (!found) throw new Error("Artikel tidak ditemukan");
        return found;
      });
    });
  }

  function loadPost(slug) {
    if (!slug) return Promise.reject(new Error("Slug artikel tidak ditemukan"));

    const local = POSTS_DIR + "/" + encodeURIComponent(slug) + ".md";
    const remote = RAW_BASE + encodeURIComponent(slug) + ".md";

    return fetchText(local)
      .catch(function () {
        return fetchText(remote);
      })
      .then(function (raw) {
        const post = normalize(raw, slug);
        post.readingTime = readingTime(post.body);
        return post;
      })
      .catch(function () {
        return findByFrontmatterSlug(slug).then(function (post) {
          post.readingTime = readingTime(post.body);
          return post;
        });
      });
  }

  /* ---------- rendering ---------- */

  function setMeta(attr, key, content) {
    if (!content) return;
    var el = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  /* ---------- article rail (mirrors tools/build.mjs) ---------- */

  var SHARE_ICONS = {
    x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
    copy: '<svg class="icon-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="1.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>',
  };

  function renderTocFromHtml(bodyHtml) {
    if (!window.DOMParser) return "";
    var doc = new DOMParser().parseFromString(bodyHtml, "text/html");
    var headings = doc.querySelectorAll("h2[id], h3[id]");
    if (!headings.length) return "";
    var links = Array.prototype.map.call(headings, function (heading) {
      Array.prototype.forEach.call(heading.querySelectorAll(".md-anchor"), function (anchor) {
        anchor.parentNode.removeChild(anchor);
      });
      return '<li class="toc-item toc-' + heading.tagName.toLowerCase() + '"><a href="#' +
        escapeHtml(heading.id) + '">' + escapeHtml(heading.textContent) + "</a></li>";
    }).join("");
    return (
      '<nav class="post-toc" aria-label="Table of contents">' +
      '<button class="toc-toggle" type="button" aria-expanded="false" aria-controls="toc-list">' +
      '<span class="aside-label">Contents</span>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
      "</button>" +
      '<p class="aside-label toc-label">Contents</p>' +
      '<ol class="toc-list" id="toc-list">' + links + "</ol>" +
      "</nav>"
    );
  }

  function renderShareRail(title, url) {
    var u = encodeURIComponent(url);
    var t = encodeURIComponent(title);
    var links = [
      ["x", "Share on X", "https://x.com/intent/tweet?url=" + u + "&text=" + t],
      ["facebook", "Share on Facebook", "https://www.facebook.com/sharer/sharer.php?u=" + u],
      ["linkedin", "Share on LinkedIn", "https://www.linkedin.com/sharing/share-offsite/?url=" + u],
      ["whatsapp", "Share on WhatsApp", "https://wa.me/?text=" + encodeURIComponent(title + " " + url)],
      ["telegram", "Share on Telegram", "https://t.me/share/url?url=" + u + "&text=" + t],
    ].map(function (item) {
      return (
        '<li><a class="share-btn" href="' + escapeHtml(item[2]) +
        '" target="_blank" rel="noopener noreferrer" aria-label="' + item[1] +
        '" title="' + item[1] + '">' + SHARE_ICONS[item[0]] + "</a></li>"
      );
    }).join("");
    return (
      '<div class="post-share">' +
      '<p class="aside-label">Share</p>' +
      '<ul class="share-list">' + links +
      '<li><button class="share-btn share-copy" type="button" data-copy-link aria-label="Copy link" title="Copy link">' +
      SHARE_ICONS.copy + SHARE_ICONS.check + "</button></li>" +
      "</ul></div>"
    );
  }

  function renderSingle(post) {
    var root = document.getElementById("postRoot");
    if (!root) return;

    document.title = post.title + " · Ze.in";
    var desc = document.querySelector('meta[name="description"]');
    if (desc && post.description) desc.setAttribute("content", post.description);

    // This page is only a fallback for old ?slug= links; point every signal
    // at the canonical prerendered page so shares and indexing converge there.
    var canonical = new URL(postUrl(post.slug), window.location.origin).href;
    var link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonical);
    setMeta("property", "og:title", post.title);
    setMeta("property", "og:description", post.description);
    setMeta("property", "og:url", canonical);

    const tags = post.tags.length
      ? '<div class="post-tags">' + post.tags.map(function (tag) {
          return "<span>" + escapeHtml(tag) + "</span>";
        }).join("") + "</div>"
      : "";

    const meta =
      '<div class="post-meta">' +
      (post.date ? "<span>" + escapeHtml(formatDate(post.date)) + "</span>" : "") +
      (post.readingTime ? "<span>" + post.readingTime + " min read</span>" : "") +
      "</div>";

    var bodyHtml = window.MiniMarkdown.render(post.body);
    var aside =
      '<aside class="post-aside" aria-label="Article contents and sharing">' +
      renderTocFromHtml(bodyHtml) +
      renderShareRail(post.title, canonical) +
      "</aside>";

    root.innerHTML =
      '<a class="post-back" href="blog.html">&larr; All posts</a>' +
      '<div class="post-layout">' +
      aside +
      '<article class="post-article">' +
      '<h1 class="post-title">' + escapeHtml(post.title) + "</h1>" +
      meta +
      tags +
      '<div class="prose">' + bodyHtml + "</div>" +
      "</article>" +
      "</div>";

    root.hidden = false;
    const loader = document.getElementById("postLoading");
    if (loader) loader.hidden = true;
    if (window.ZeinUI && window.ZeinUI.article) window.ZeinUI.article();
  }

  function showPostError(message) {
    const loader = document.getElementById("postLoading");
    if (loader) {
      loader.innerHTML = '<p class="blog-empty">' + escapeHtml(message) + "</p>";
    }
  }

  function initSingle() {
    if (!document.getElementById("postRoot")) return;

    const slug = new URLSearchParams(window.location.search).get("slug");
    if (!slug) {
      showPostError("No post was specified.");
      return;
    }

    loadPost(slug)
      .then(renderSingle)
      .catch(function () {
        showPostError("Could not load this post. Try reloading the page.");
      });
  }

  document.addEventListener("DOMContentLoaded", initSingle);
})();
