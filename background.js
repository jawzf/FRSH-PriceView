chrome.runtime.onUpdateAvailable.addListener(function(details) {
    chrome.runtime.reload(); // To restart the chrome App instantaneously
});
chrome.runtime.onInstalled.addListener((details) => {
    chrome.action.setBadgeText({
        text: "FRSH",
    });
    setupContextMenus();
    // The "?whatsnew=1" flag tells installed.html this open came from a genuine install/update,
    // so it's the only time the What's New modal auto-opens - opening the page any other way
    // (the "About" context menu item, a bookmark, the GitHub link) never triggers it.
    if (details.reason === chrome.runtime.OnInstalledReason.INSTALL ||
        details.reason === chrome.runtime.OnInstalledReason.UPDATE) {
        chrome.tabs.create({
            url: "./installed.html?whatsnew=1"
        });
    }
});
chrome.runtime.onStartup.addListener(setupContextMenus);

// Freshservice for CX (Customer Experience) pricing support is coming soon.
const targetUrls = [
    "https://www.freshworks.com/freshservice/pricing/",
    "https://www.freshworks.com/freshservice/msp/pricing/",
    "https://www.freshworks.com/freshservice/business-teams/pricing/",
    "https://www.freshworks.com/freshservice/itam/pricing/",
    "https://www.freshworks.com/freshdesk/pricing/",
    "https://www.freshworks.com/freshdesk/omni/pricing/",
    "https://www.freshworks.com/freshcaller-cloud-pbx/pricing/",
    "https://www.freshworks.com/live-chat-software/pricing/",
    "https://www.freshworks.com/crm/pricing/",
    "https://www.freshworks.com/crm/suite/pricing/",
    "https://www.freshworks.com/crm/marketing/pricing/"
];
// Translated pages are the same pages under a language folder, e.g. /de/freshdesk/pricing/.
const LOCALES = ["br", "de", "es", "fr", "latam", "nl", "se"];
const LOCALE_PREFIX = new RegExp("^(https://www\\.freshworks\\.com/)(?:" + LOCALES.join("|") + ")/");
function isSupportedUrl(url) {
    var english = String(url || "").replace(LOCALE_PREFIX, "$1");
    return targetUrls.some(function(u) { return english.startsWith(u); });
}
const documentUrlPatterns = targetUrls.map(function(u) { return u + "*"; }).concat(LOCALES.map(function(l) {
    return "https://www.freshworks.com/" + l + "/*/pricing/*";
}));

// "Generate Quote" is offered two ways: right-clicking anywhere on a supported pricing page (the
// content script figures out which plan/price was under the cursor), and right-clicking the
// extension's own toolbar icon (no price context, so the quote modal opens empty and the user picks
// a plan). Chrome automatically shows the extension's own icon next to both menu items.
function setupContextMenus() {
    chrome.contextMenus.removeAll(function() {
        chrome.contextMenus.create({
            id: "frsh-generate-quote-page",
            title: "Generate Quote",
            contexts: ["page"],
            documentUrlPatterns: documentUrlPatterns
        });
        chrome.contextMenus.create({
            id: "frsh-generate-quote-action",
            title: "Generate Quote",
            contexts: ["action"]
        });
        chrome.contextMenus.create({
            id: "frsh-help-action",
            title: "Help",
            contexts: ["action"]
        });
        chrome.contextMenus.create({
            id: "frsh-about-action",
            title: "About FRSH PriceView",
            contexts: ["action"]
        });
    });
}

function sendOpenQuoteMessage(tabId, source) {
    chrome.tabs.sendMessage(tabId, { type: "FRSH_OPEN_QUOTE", source: source }, function() {
        void chrome.runtime.lastError; // no content script on this tab (unsupported page) - ignore
    });
}

// Content scripts run in an isolated JS world, and Chrome is stricter about letting that world
// drive top-level navigation to a non-http(s) scheme than it is for a page's own script - a content
// script setting location.href (or window.open, or a synthetic <a> click) to a mailto: URL can
// silently no-op. The background service worker has no such restriction, so content.js asks it to
// open the link on its behalf. This always opens a *new* tab rather than reusing/updating the
// sender's own tab: navigating the existing Freshworks tab away funnels the request through that
// page's own document/service-worker/router first, and a mailto: URL can't be fetched or resolved
// by any of that - which is exactly the kind of failed request a page inspector would show up as a
// failed XHR/fetch for that URL. A brand-new tab has none of that page context in the way, so Chrome
// can recognize the scheme and hand it straight to the OS's registered mail handler. Chrome closes
// (or never actually opens) the placeholder tab once the handoff happens; if a blank tab is ever
// left behind, it's harmless and just needs a manual close.
chrome.runtime.onMessage.addListener(function(message) {
    if (!message || message.type !== "FRSH_OPEN_MAILTO" || !message.url) return;
    chrome.tabs.create({ url: message.url });
});

chrome.contextMenus.onClicked.addListener(function(info, tab) {
    if (!tab || !tab.id) return;
    if (info.menuItemId === "frsh-generate-quote-page") {
        sendOpenQuoteMessage(tab.id, "page");
    } else if (info.menuItemId === "frsh-generate-quote-action") {
        if (!isSupportedUrl(tab.url)) return;
        sendOpenQuoteMessage(tab.id, "action");
    } else if (info.menuItemId === "frsh-help-action") {
        chrome.tabs.create({ url: "installed.html#how-it-works" });
    } else if (info.menuItemId === "frsh-about-action") {
        chrome.tabs.create({ url: "installed.html" });
    }
});
const currency = [{
        "code": "US",
        "label": "USD"
    },
    {
        "code": "EU",
        "label": "EUR"
    },
    {
        "code": "GB",
        "label": "GBP"
    },
    {
        "code": "IN",
        "label": "INR"
    },
    {
        "code": "AU",
        "label": "AUD"
    }
];
var priceCount = 0;

function initialiseDropDown() {
    //donothing
}

// Freshservice for IT teams is the "home" pricing page - clicking the toolbar icon anywhere that
// isn't one of the pages we actually track sends the user there instead of doing nothing.
const DEFAULT_PRICING_URL = "https://www.freshworks.com/freshservice/pricing/";

chrome.action.onClicked.addListener(async (tab) => {
    if (isSupportedUrl(tab.url)) {
        const nextState = currency[priceCount++].label;
        // Set the action badge to the next state
        await chrome.action.setBadgeText({
            tabId: tab.id,
            text: nextState,
        });
        chrome.scripting
            .executeScript({
                target: { tabId: tab.id },
                func: setCurrency,
                args: [currency[priceCount - 1].code, nextState],
            })
            .then(() => console.log("injected the currency function"));
        if (priceCount == 5) priceCount = 0;
    } else {
        chrome.tabs.update(tab.id, { url: DEFAULT_PRICING_URL });
    }
});

// The Freshworks pricing pages listed in targetUrls above (Freshservice, Freshdesk, Freshcaller,
// Freshchat/live-chat, CRM) were rebuilt by Freshworks around mid-2026 with a new Contentful-backed
// JSON shape (pricingDetails.pricingPlansCollection instead of a flat top-level items collection) and
// new HTML structure (stable BEM-ish classnames like .pricing-plan-card-price__value and data-pricing-*
// attributes instead of the old styled-components hash classnames). All of these pages share this same
// structure, so this single function handles them all. Freshservice for CX pricing support is coming soon.
function setCurrency(currCode, nextState) {
    var dataEl = document.getElementById('__NEXT_DATA__');
    if (!dataEl) {
        console.log("FRSH PriceView: pricing data not found on this page, skipping.");
        return;
    }
    var addData = JSON.parse(dataEl.innerHTML);
    // Most pricing pages keep their plans under `pricingDetails`; the Freshcaller comparison page
    // uses a standalone pricing component with the same plan shape.
    var items = addData.props.pageProps.pageProps.componentsCollection.items;
    var pageItem = items.filter(function(it) { return it && it.pricingDetails; })[0];
    var pricing = pageItem ? pageItem.pricingDetails : items.filter(function(it) {
        return it && it.__typename === "ComponentPricing" && it.pricingPlansCollection;
    })[0];
    if (!pricing) {
        console.log("FRSH PriceView: unrecognised pricing page structure, skipping.");
        return;
    }

    var currencyMap = {
        "USD": { symbol: "$", suffix: "Usd", field: "Usd" },
        "EUR": { symbol: "€", suffix: "Eur", field: "Eur" },
        "GBP": { symbol: "£", suffix: "Gbp", field: "Gbp" },
        "INR": { symbol: "₹", suffix: "Inr", field: "Inr" },
        "AUD": { symbol: "A$", suffix: "Aud", field: "Aud" }
    };
    var curr = currencyMap[nextState] || currencyMap["USD"];
    var plans = pricing.pricingPlansCollection.items;

    // Read live on every pass rather than once: the visitor can flip Monthly/Annually after picking
    // a currency, and the prices written below need to follow that toggle.
    // The toggle is a radio group on most pages and a pressed-button group on the comparison page,
    // and its labels are translated - the page data carries the label used for "annual".
    function isAnnualTerm() {
        var yearly = (pricing.yearlyToggleLabel || "Annually").trim();
        var termGroup = document.querySelector('[aria-label="Pricing term" i]');
        var annualBtn = termGroup && [].slice.call(termGroup.querySelectorAll('[role="radio"], button[aria-pressed]')).filter(function(b) {
            var label = b.innerText.trim();
            return label === yearly || label === "Annually";
        })[0];
        if (!annualBtn) return true;
        return (annualBtn.getAttribute("aria-checked") || annualBtn.getAttribute("aria-pressed")) === "true";
    }

    // Only the Freshservice/Freshdesk/Freshchat-style pages carry a feature-group collection per plan;
    // the card-only pages (MSP, Business Teams, Freshcaller, the CRM pages) have none at all.
    function featureGroups(plan) {
        return (plan.planFeaturesGroupCollection && plan.planFeaturesGroupCollection.items) || [];
    }

    // Feature names in the CMS carry stray whitespace (e.g. "  MCP actions") that is reproduced as-is
    // in the page, so both sides are compared whitespace-collapsed and trimmed.
    function normName(s) {
        return String(s || "").replace(/\s+/g, " ").trim();
    }

    // Every write below is a DOM mutation the observer at the bottom would see, so text is only
    // written when it actually differs - otherwise each pass would re-trigger the next one forever.
    function setText(el, text) {
        if (el.textContent !== text) el.textContent = text;
    }

    // Addon prices (E-signature, Freddy AI Copilot, Orchestration Transaction Packs, etc.) are stored
    // as Contentful rich text with an embedded price entry inlined mid-sentence. The embedded entry is
    // resolved either directly on the node (planSummary) or via the rich text's own links.entries.inline
    // array keyed by sys.id (planFeaturesGroupCollection[].description).
    function resolveLocalePrices(node, richText) {
        if (node.data && node.data.target && node.data.target.fields && node.data.target.fields.localePrices) {
            return node.data.target.fields.localePrices;
        }
        var targetId = node.data && node.data.target && node.data.target.sys && node.data.target.sys.id;
        if (targetId && richText.links && richText.links.entries && richText.links.entries.inline) {
            var match = richText.links.entries.inline.filter(function(e) { return e.sys && e.sys.id === targetId; })[0];
            if (match) return match.localePrices;
        }
        return null;
    }

    function priceForCurrency(localePrices, annual) {
        if (!localePrices) return null;
        var entry = localePrices.filter(function(p) { return p.fields && p.fields.currency === curr.field; })[0];
        if (!entry) return null;
        return annual ? entry.fields.annual : entry.fields.monthly;
    }

    function renderRichText(richText, annual) {
        if (!richText || !richText.json) return "";
        var out = "";
        function walk(node) {
            if (!node) return;
            if (node.nodeType === "text") { out += node.value; return; }
            if (node.nodeType === "embedded-entry-inline") {
                var price = priceForCurrency(resolveLocalePrices(node, richText), annual);
                if (price !== null && price !== undefined) {
                    out += curr.symbol + Number(price).toLocaleString("en-US");
                }
                return;
            }
            if (node.content) node.content.forEach(walk);
        }
        walk(richText.json);
        return out;
    }

    // Visits every paragraph of a rich-text document, including the ones reached through block-level
    // embeds: CRM Marketing keeps its whole "Available add-ons" list inside a two-column block entry
    // nested in the plan summary, so a plain walk of the top-level document never sees those prices.
    function forEachParagraph(richText, callback) {
        if (!richText || !richText.json) return;
        function blockEntry(node, owner) {
            var id = node.data && node.data.target && node.data.target.sys && node.data.target.sys.id;
            var blocks = owner.links && owner.links.entries && owner.links.entries.block;
            var entry = id && blocks && blocks.filter(function(e) { return e.sys && e.sys.id === id; })[0];
            return entry || (node.data && node.data.target && node.data.target.fields) || null;
        }
        function walk(node, owner) {
            if (!node) return;
            if (node.nodeType === "paragraph") callback(node, owner);
            if (node.nodeType === "embedded-entry-block") {
                var entry = blockEntry(node, owner);
                if (entry) {
                    Object.keys(entry).forEach(function(key) {
                        var nested = entry[key];
                        if (nested && nested.json && nested.json.nodeType === "document") walk(nested.json, nested);
                    });
                }
                return;
            }
            if (node.content) node.content.forEach(function(child) { walk(child, owner); });
        }
        walk(richText.json, richText);
    }

    // The literal text pieces of a paragraph plus the price entries embedded in it, in order.
    function paragraphParts(paragraph, owner) {
        var texts = [];
        var prices = [];
        (paragraph.content || []).forEach(function(child) {
            if (child.nodeType === "text") {
                texts.push(child.value);
            } else if (child.nodeType === "embedded-entry-inline") {
                var lp = resolveLocalePrices(child, owner);
                if (lp) prices.push(lp);
            }
        });
        return { texts: texts, prices: prices };
    }

    // Priced features (E-signature, Business Agent License, MCP actions, Orchestration Transaction
    // Packs, Connector App Tasks, @mentions, ...), derived from the JSON itself rather than a hardcoded
    // list, so it keeps working as Freshworks adds or removes priced add-ons.
    var pricedFeatureNames = {};
    plans.forEach(function(plan) {
        featureGroups(plan).forEach(function(g) {
            var inline = g.description && g.description.links && g.description.links.entries && g.description.links.entries.inline;
            if (g.productFeature && inline && inline.length > 0) {
                pricedFeatureNames[normName(g.productFeature.name)] = true;
            }
        });
    });

    // Any amount as the page prints it: a currency symbol (optionally letter-prefixed, e.g. "A$")
    // followed by digits and thousands separators, or - on some translated pages - the symbol after
    // the number ("100 $"). The non-global copy is for test(): a global regex keeps state between
    // calls.
    var MONEY = /(?:[A-Z]{1,3}\$|\p{Sc})\s?\d[\d,]*(?:\.\d+)?|\d+(?:[\s.,]\d{3})*(?:[.,]\d{1,2})?\s?\p{Sc}(?!\s?\d)/u;
    var MONEY_ALL = new RegExp(MONEY.source, "gu");

    // Prices that appear inside the plan summaries (the bullet lists on each plan card) and inside the
    // drawer's category footnotes. They come in two shapes:
    //  - paragraphs wrapped in a literal "<inline-grey>" marker, which the page renders as an
    //    .rt-inline-grey span, one per paragraph, in plan order. markedPrices is that sequence, so it
    //    pairs 1:1 with the spans. (Pairing against *every* priced paragraph instead would shift all
    //    later spans by one whenever a plan has a priced bullet that isn't a span.)
    //  - everything else (e.g. Freshchat's "Freddy AI Agent ($49 per 100 sessions)" bullet, or a
    //    footnote like "*$29 /agent/month billed annually"), rendered as plain text. These are found
    //    by their fixed wording, since nothing marks them in the DOM.
    var markedPrices = [];
    var pricedTexts = [];
    var pricedTextIndex = {};

    function addPricedText(texts, prices) {
        var pieces = texts.map(function(t) { return normName(t.replace(/<\/?inline-grey>/g, "")); }).filter(Boolean);
        if (!pieces.length) return;
        var key = pieces.join("\u0001");
        var signature = JSON.stringify(prices);
        var known = pricedTextIndex[key];
        if (known) {
            // Same wording, different prices (e.g. per-plan variants): can't tell them apart in the
            // DOM, so leave those alone rather than guess.
            if (known.signature !== signature) known.ambiguous = true;
            return;
        }
        known = { pieces: pieces, prices: prices, signature: signature, ambiguous: false };
        pricedTextIndex[key] = known;
        pricedTexts.push(known);
    }

    plans.forEach(function(plan) {
        forEachParagraph(plan.planSummary, function(paragraph, owner) {
            var parts = paragraphParts(paragraph, owner);
            if (!parts.prices.length) return;
            if (parts.texts.join("").indexOf("<inline-grey>") !== -1) {
                markedPrices.push(parts.prices[0]);
            } else {
                addPricedText(parts.texts, parts.prices);
            }
        });
        featureGroups(plan).forEach(function(g) {
            var category = g.productFeature && g.productFeature.productCategory;
            var notes = (category && category.footnotesCollection && category.footnotesCollection.items) || [];
            notes.forEach(function(note) {
                forEachParagraph(note && note.text, function(paragraph, owner) {
                    var parts = paragraphParts(paragraph, owner);
                    if (parts.prices.length) addPricedText(parts.texts, parts.prices);
                });
            });
        });
    });

    function containsInOrder(text, pieces) {
        var from = 0;
        for (var i = 0; i < pieces.length; i++) {
            var at = text.indexOf(pieces[i], from);
            if (at === -1) return false;
            from = at + pieces[i].length;
        }
        return true;
    }

    // Swaps the amount(s) inside `root` for the new currency, leaving all the other text alone. The
    // n-th amount in the element takes the n-th price of the paragraph.
    function replaceAmounts(root, prices, annualTerm) {
        var used = 0;
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        var node;
        while (used < prices.length && (node = walker.nextNode())) {
            if (!MONEY.test(node.nodeValue)) continue;
            var next = node.nodeValue.replace(MONEY_ALL, function(amount) {
                if (used >= prices.length) return amount;
                var price = priceForCurrency(prices[used++], annualTerm);
                if (price === null || price === undefined) return amount;
                var number = Number(price).toLocaleString("en-US");
                // Keep the page's own order: symbol after the number where it was written that way.
                return /\p{Sc}$/u.test(amount) ? number + " " + curr.symbol : curr.symbol + number;
            });
            if (next !== node.nodeValue) node.nodeValue = next;
        }
    }

    function applyPricedTexts(annualTerm) {
        var paragraphs = document.querySelectorAll("p");
        for (var i = 0; i < paragraphs.length; i++) {
            var text = normName(paragraphs[i].textContent);
            if (!MONEY.test(text)) continue;
            var match = pricedTexts.filter(function(t) { return !t.ambiguous && containsInOrder(text, t.pieces); })[0];
            if (match) replaceAmounts(paragraphs[i], match.prices, annualTerm);
        }
    }

    // A feature's name as displayed, without the footnote marker: a name that has a footnote renders
    // as <span>Voice add-on<sup>*</sup></span>, and the "*" is not part of the name in the data.
    function labelText(el) {
        if (!el) return "";
        var text = "";
        for (var i = 0; i < el.childNodes.length; i++) {
            var node = el.childNodes[i];
            if (node.nodeType === 3) text += node.nodeValue;
            else if (node.nodeType === 1 && node.tagName !== "SUP") text += node.textContent;
        }
        return normName(text);
    }

    // One priced feature row: `cells` holds one element per plan, in plan order.
    function applyFeatureRow(name, cells, annualTerm) {
        for (var p = 0; p < plans.length && p < cells.length; p++) {
            if (cells[p].textContent.trim() === "") continue; // not included in this plan
            var group = featureGroups(plans[p]).filter(function(g) {
                return g.productFeature && normName(g.productFeature.name) === name;
            })[0];
            if (!group || !group.includedInPlan || !group.description) continue;
            var rendered = renderRichText(group.description, annualTerm);
            if (rendered) setText(cells[p].querySelector("p") || cells[p], rendered);
        }
    }

    // The "View all features" drawer renders a category's rows only once that category is expanded
    // (collapsed categories are just a header button), and keeps two parallel layouts in the DOM:
    // a desktop table and a mobile one. Whatever rows exist right now are handled; the observer
    // below calls this again whenever more rows appear.
    function applyDrawerRows(annualTerm) {
        var drawer = document.querySelector('[class*="DrawerRoot"]');
        if (!drawer) return;

        // Desktop table: a feature-name cell followed by one value cell per plan.
        var nameCells = drawer.querySelectorAll('[class*="FeatureNameCell"]');
        for (var i = 0; i < nameCells.length; i++) {
            var name = labelText(nameCells[i].querySelector('[class*="FeatureNameText"], [class*="FeatureNameLink"]'));
            if (!pricedFeatureNames[name]) continue;
            var cells = [];
            var sib = nameCells[i].nextElementSibling;
            while (sib && cells.length < plans.length && /ValueCell/.test(sib.className)) {
                cells.push(sib);
                sib = sib.nextElementSibling;
            }
            applyFeatureRow(name, cells, annualTerm);
        }

        // Mobile layout: a label plus a single container holding one value per plan.
        var blocks = drawer.querySelectorAll('[class*="MobileFeatureBlock"]');
        for (var b = 0; b < blocks.length; b++) {
            var mobileName = labelText(blocks[b].querySelector('[class*="MobileFeatureLabel"] a, [class*="MobileFeatureLabel"] span'));
            if (!pricedFeatureNames[mobileName]) continue;
            var values = blocks[b].querySelector('[class*="MobileValues"]');
            applyFeatureRow(mobileName, values ? [].slice.call(values.children) : [], annualTerm);
        }
    }

    function applyAll() {
        var annualTerm = isAnnualTerm();

        // 1. Main plan card prices (Starter / Growth / Pro / Enterprise "Custom")
        var priceEls = document.querySelectorAll(".pricing-plan-card-price__value");
        for (var i = 0; i < priceEls.length && i < plans.length; i++) {
            var plan = plans[i];
            if (plan.hidePrices) continue;
            var mainKey = "price" + curr.suffix + (annualTerm ? "Annual" : "");
            if (plan[mainKey] !== undefined && plan[mainKey] !== null) {
                setText(priceEls[i], curr.symbol + plan[mainKey]);
            }
        }

        // 2. "Compare features" table plan price headers
        document.querySelectorAll("[data-pricing-feature-cta]").forEach(function(a) {
            var planName = a.getAttribute("data-pricing-plan-name");
            var plan = plans.filter(function(p) { return p.planName === planName; })[0];
            if (!plan || plan.hidePrices) return;
            var priceDiv = a.previousElementSibling;
            if (!priceDiv) return;
            var headerKey = "price" + curr.suffix + (annualTerm ? "Annual" : "");
            var unit = annualTerm ? plan.planUnitAnnual : plan.planUnit;
            if (plan[headerKey] !== undefined) {
                setText(priceDiv, curr.symbol + plan[headerKey] + " " + (unit || ""));
            }
        });

        // Comparison page: one header cell per plan, in plan order.
        var headers = document.querySelectorAll("th[data-pricing-plan-header]");
        for (var h = 0; h < headers.length && h < plans.length; h++) {
            var amountEl = [].slice.call(headers[h].querySelectorAll("span")).filter(function(span) {
                return !span.children.length && MONEY.test(span.textContent);
            })[0];
            var headerPrice = plans[h]["price" + curr.suffix + (annualTerm ? "Annual" : "")];
            if (amountEl && !plans[h].hidePrices && headerPrice !== undefined && headerPrice !== null) {
                setText(amountEl, curr.symbol + headerPrice);
            }
        }

        // 3. Inline add-on prices shown directly on plan cards (e.g. "Freddy AI Copilot €29/agent/month").
        // The span's own text can start with a connector word ("starting ") before the amount, so the
        // amount is swapped in place rather than the span's first text node being overwritten. If the
        // page ever renders a different number of spans than there are marked paragraphs the pairing
        // can't be trusted, and leaving a price unconverted is better than showing another add-on's.
        var inlineGreySpans = document.querySelectorAll(".rt-inline-grey");
        if (inlineGreySpans.length === markedPrices.length) {
            for (var j = 0; j < inlineGreySpans.length; j++) {
                replaceAmounts(inlineGreySpans[j], [markedPrices[j]], annualTerm);
            }
        } else if (inlineGreySpans.length) {
            console.log("FRSH PriceView: " + inlineGreySpans.length + " inline prices on the page but " + markedPrices.length + " in the data, leaving them as they are.");
        }

        // 4. Priced add-on rows inside the "View all features" drawer.
        applyDrawerRows(annualTerm);

        // 5. Plain-text prices: unmarked plan-summary bullets and the drawer's category footnotes.
        applyPricedTexts(annualTerm);
    }

    // The initial pass prices everything currently in the DOM. The observer then keeps it priced as
    // the visitor expands more feature categories (their rows don't exist until then), or flips
    // Monthly/Annually (the page re-renders its own prices). It is torn down and rebuilt on every
    // call so a currency change never leaves a stale observer applying the previous currency.
    var state = window.__frshPriceView || (window.__frshPriceView = {});
    if (state.observer) state.observer.disconnect();
    if (state.timer) clearTimeout(state.timer);
    state.timer = null;
    var watchOptions = { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-checked", "aria-pressed"] };
    state.observer = new MutationObserver(function() {
        if (state.timer) return;
        state.timer = setTimeout(function() {
            state.timer = null;
            state.observer.disconnect();
            applyAll();
            state.observer.observe(document.body, watchOptions);
        }, 120);
    });
    applyAll();
    state.observer.observe(document.body, watchOptions);
}

chrome.tabs.onUpdated.addListener(
    function(tab_id, changeInfo, tab) {
        if (isSupportedUrl(tab.url)) {
            priceCount = 0;
            chrome.scripting
                .executeScript({
                    target: { tabId: tab_id },
                    func: initialiseDropDown,
                    args: [currency[priceCount].code],
                })
                .then(() => console.log("injected the initialisation function"));
        }
    }
);
