// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.customgateonline.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.customgateonline.com/","title_tag":"Custom gates West Sacramento | Custom Gate & Access","meta_description":"Custom wooden driveway gates, garden gates, wood garage doors and arbors. Traditional woodworking West Sacramento with contemporary gate design options."},{"page_url":"https://www.customgateonline.com/about-us","title_tag":"Gate fabrication services | Custom Gate & Access","meta_description":"Custom gate fabrication services for wooden driveway gates, garden gates and trellises. Traditional woodworking for homes in West Sacramento and Belmont."},{"page_url":"https://www.customgateonline.com/services","title_tag":"Architectural millwork California | Custom Gate","meta_description":"Exterior architectural millwork California: custom wooden driveway gates, columns and arbors. Automatic gate installation prep and high-quality wood fabrication."},{"page_url":"https://www.customgateonline.com/fabrication","title_tag":"Traditional woodworking West Sacramento | Custom Gate","meta_description":"Traditional woodworking West Sacramento with hidden steel frames for durable custom wooden driveway and garden gates built to last decades outdoors."},{"page_url":"https://www.customgateonline.com/materials","title_tag":"Wooden driveway gates materials | Custom Gate","meta_description":"Premium cedar, Accoya and hardwood for wooden driveway gates and garden gates. High-grade lumber selected for durable exterior architectural millwork."},{"page_url":"https://www.customgateonline.com/cutting-your-gate","title_tag":"Contemporary gate design CNC | Custom Gate","meta_description":"Precision CNC cutting for custom wooden driveway gates and wood garage doors. Thick, durable construction with tight tolerances for modern gate designs."},{"page_url":"https://www.customgateonline.com/traditional-woodworking-assembly","title_tag":"Traditional woodworking gates | Custom Gate","meta_description":"Traditional woodworking assembly using advanced joinery and adhesives. Strong, long-lasting custom wooden driveway and garden gates without fasteners."},{"page_url":"https://www.customgateonline.com/design","title_tag":"Contemporary gate design ideas | Custom Gate","meta_description":"Thousands of wood gate designs from contemporary gate design to classic styles. Custom wooden driveway and garden gates tailored to your architecture."},{"page_url":"https://www.customgateonline.com/getting-started","title_tag":"Custom gates design process | Custom Gate","meta_description":"From sketch to finished wooden driveway or garden gate. We turn your ideas into custom gates with expert design, fabrication and traditional woodworking."}],"keywords":["Custom gates West Sacramento","Wooden driveway gates","Garden gates Belmont","Gate fabrication services","Wood garage doors","Custom wooden arbors","Architectural millwork California","Automatic gate installation","Contemporary gate design","Traditional woodworking West Sacramento"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.customgateonline.com/#localbusiness",
  "name": "Custom Gate & Access, Inc.",
  "url": "https://www.customgateonline.com/",
  "description": "Custom Gate & Access, Inc. provides custom design, fabrication and installation of custom wooden driveway gates, wooden garden gates, wood garage doors and wooden arbors in traditional and contemporary styles.",
  "image": "https://static.wixstatic.com/media/4679a8_5a2c18cc555b4a06bd8080fdb6007407~mv2_d_2592_1944_s_2.jpg/v1/fill/w_920,h_523,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/4679a8_5a2c18cc555b4a06bd8080fdb6007407~mv2_d_2592_1944_s_2.jpg",
  "telephone": "+1-650-299-0655",
  "email": "info@customgate.net",
  "priceRange": "$$",
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "West Sacramento and Belmont, California"
  },
  "address": [
    {
      "@type": "PostalAddress",
      "streetAddress": "2999 Promenade Street, Suite 200",
      "addressLocality": "West Sacramento",
      "addressRegion": "CA",
      "postalCode": "95691",
      "addressCountry": "US"
    },
    {
      "@type": "PostalAddress",
      "streetAddress": "121 Industrial Road, Suite 7",
      "addressLocality": "Belmont",
      "addressRegion": "CA",
      "postalCode": "94002",
      "addressCountry": "US"
    }
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-916-374-8460",
      "contactType": "customer service"
    },
    {
      "@type": "ContactPoint",
      "telephone": "+1-650-299-0655",
      "contactType": "customer service"
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "David Hagelthorn",
    "jobTitle": "Founder & CEO"
  },
  "foundingDate": "1993",
  "sameAs": [
    "https://www.facebook.com",
    "https://twitter.com"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Custom Gate & Access Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Custom wooden driveway gates",
          "description": "Design, fabrication and installation of custom wooden driveway gates built to order in classic or contemporary styles."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Custom wooden garden gates",
          "description": "Custom-designed wooden garden gates to complement existing landscaping and architectural styles."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Wood garage doors",
          "description": "Carriage style and custom wood garage doors manufactured to furniture or cabinet grade quality."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Wooden arbors and trellises",
          "description": "Custom wooden arbors and trellises designed to enhance garden entries and outdoor spaces."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Automatic gate setup",
          "description": "Preparation of custom wooden driveway gates for automatic gate operators, including installation of steel attachment points."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
