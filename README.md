# FRSH-PriceView

Chrome Webstore - https://chromewebstore.google.com/detail/frsh-priceview/bbmimfdmijoaefhmobocdllhhdpjnkoc

Switch currencies, and generate customer quotes, on the Freshworks pricing pages.

This app allows you to switch between available currencies on the following Freshworks pricing pages:
- Freshservice for IT teams - freshworks.com/freshservice/pricing/
- Freshservice for MSPs - freshworks.com/freshservice/msp/pricing/
- Freshservice for Business Teams - freshworks.com/freshservice/business-teams/pricing/
- Freshservice IT Asset Management - freshworks.com/freshservice/itam/pricing/
- Freshdesk - freshworks.com/freshdesk/pricing/
- Freshdesk Omni - freshworks.com/freshdesk/omni/pricing/
- Freshcaller - freshworks.com/freshcaller-cloud-pbx/pricing/
- Freshchat (live chat) - freshworks.com/live-chat-software/pricing/
- Freshsales (CRM) - freshworks.com/crm/pricing/
- Freshsales Suite - freshworks.com/crm/suite/pricing/
- Freshmarketer - freshworks.com/crm/marketing/pricing/
- Freshcaller plan comparison - freshworks.com/freshcaller-cloud-pbx/pricing/compare/

The translated versions of these pages work too (German, French, Spanish, Latin American Spanish, Dutch, Swedish and Brazilian Portuguese - e.g. freshworks.com/de/freshdesk/pricing/). The translated CRM pages write their add-on prices as plain USD text, so only plan prices convert there; use the English page to quote CRM add-ons.

Support for Freshservice for CX is coming soon. The other Freshworks pricing pages (Omnichannel, comparison pages, etc.) aren't supported yet while they're checked against the redesigned site.

The steps are simple:
1. Install the App
2. Pin the app
3. Visit any Freshworks pricing sheet
4. Click the extension to switch between prices.

Clicking the toolbar icon on any tab that isn't one of the supported pricing pages above takes you straight to the Freshservice pricing page instead of doing nothing.

Right-click the extension icon for a menu with "Generate Quote", "Help" (opens the install page scrolled to How it works), and "About FRSH PriceView" (opens the install page).

Important
When viewing the price of addons which are dependent on an option you choose, please ensure that you choose the value you want to pick and then click the extension to switch through the prices.

Generate Quote
Right-click any price on a supported pricing page (or right-click the extension icon itself) and choose "Generate Quote" to open a quote builder:
- The clicked plan and license cost are added as the first line item (right-clicking anywhere in a plan's card - the price, a feature bullet, the CTA button - resolves to that same plan). Each quote has one Billing Cycle (Annual / Monthly / Quarterly / Half-yearly) shared by every line in it - a subscription can't be billed on two cadences at once. Unit Price always shows the flat per-month rate; Invoice Value shows what that line actually bills for the quote's cycle (e.g. 3x the monthly rate for Quarterly) - the line's ARR is unaffected either way. Set the number of licenses and a discount % too.
- Use "+ Add addon" to add any addon that's actually valid for that plan (pulled from the pricing page's own JSON, including addons like Freddy AI Copilot that live in the plan summary rather than the feature list), and "+ Add plan" to quote multiple plans/products from the same page - including Custom/"Contact us" plans, which still carry a real list price internally. Each line's plan name is a dropdown - switch a line to a different plan without deleting and re-adding it; licenses and discount carry over, and any addon no longer valid for the new plan is dropped automatically.
- Usage packs (AI Agent sessions, Day passes, MCP actions, Connector app tasks, Orchestration packs) are priced per pack and bought once each billing cycle: a $49 pack adds $49 to ARR on Annual, $98 on Half-yearly, $196 on Quarterly and $588 on Monthly.
- Where the page publishes no price (IT Asset Management plans, Asset Units, or a currency that's missing), type it into the line's Unit Price box, as a per-month rate. Until you do, the line is left out of the totals and the summary says so.
- Toggle "Direct Customer" / "Reseller Customer" per quote. In Reseller mode, each line gets a Partner Margin % and a computed Partner Cost (annual cost minus that margin).
- A summary panel shows the quote's Total ARR and total discount applied (amount and blended %). For a non-USD currency, an "ARR in USD" field appears next to Total ARR with the equivalent value, converted at a fixed reference rate (EUR 1.1739, GBP 1.3438, AUD 0.6679, INR 0.0111 - not live rates).
- Build multiple quotes side by side with the quote tabs, styled like the site's own category pill selector (double-click a tab to rename it, e.g. "Direct" vs "Reseller"; deleting a quote renumbers the default "Quote N" names of the ones after it). Click the ⧉ icon on a tab to duplicate that quote - billing cycle, customer type, and every line item included.
- Click the ☆ on any tab to mark that quote as the customer's current subscription (it fills in as ★) - this is independent of Compare Prices, so you don't need to mark one to compare two quotes.
- Check "Compare Prices" to pick exactly two quotes - the one you're viewing shows a green (costs more) or red (costs less) ARR delta against the other. If either picked quote is marked as the current subscription, the delta label calls that out.
- Check "Calculate Prorated Charges" to estimate a prorated value for the whole quote: pick a Subscription Change Date and a Subscription End Date, and the quote's Total Invoice Value is scaled by the fraction of the quote's own billing cycle (in milliseconds, using a flat 30-day month per billing-cycle unit) falling between the two dates. This is an estimate only - actual charges depend on the exact date and time of invoicing.
- A "Total Invoice Value" row below the line items sums every line's Invoice Value in the quote's currency.
- Hover over any field, button, or column header in the builder for a short tooltip explaining what it does.
- Download the quote(s) you choose as an Excel file, or email them, as a Product/Plan / Units / Price per License per Month / Discount / Discounted Price per License per Month / Monthly Cost / Annual (+ Annual in USD for non-USD quotes) table. The emailed version is a fixed-width, space-aligned plain-text table - the closest a mailto: link's body can get to real formatting, since mail apps don't render HTML in it.
- Right-clicking the extension icon (rather than a specific price) opens the same builder empty, so you can pick the plan yourself - the product is whichever pricing page you're currently on.
This is an estimate only, generated from the pricing shown on the page - not a binding quote.

Support:
joseph.kuriackal@freshworks.com

Changelog:
v2.7.0 - December 8, 2026
- Usage packs (AI Agent sessions, Day passes, MCP actions, Connector app tasks, Orchestration packs) are now bought once per billing cycle instead of being treated as monthly subscriptions, so ARR is no longer overstated - a $49 pack is $49 on Annual, $98 on Half-yearly, $196 on Quarterly and $588 on Monthly
- Where no price is published (IT Asset Management plans, or Marketing and Campaign Contacts in EUR) the quote builder asks you to type one instead of showing 0, and leaves the line out of the totals until you do
- Added an "Asset Units (pack of 500)" line for IT Asset Management plans and for Freshservice Growth, Pro and Enterprise
- Added the Freshcaller plan comparison page and the translated pricing pages (German, French, Spanish, Latin American Spanish, Dutch, Swedish and Brazilian Portuguese)
- Fixed switching a line's plan keeping the old plan's add-on prices (e.g. Day passes)
- Known limit: translated CRM pages write their add-on prices as plain USD text, so only plan prices convert there - use the English page to quote CRM add-ons

v2.6.0 - November 5, 2026
- Currency switching now works inside the redesigned "View all features" section. Its categories start collapsed and only render their rows once opened, so prices are converted the moment a category is expanded (desktop and mobile layouts), and stay converted when a category is collapsed and reopened or Monthly/Annually is flipped
- Newer priced line items are now converted: MCP actions packs (Freshservice, Freshdesk, Freshdesk Omni), Voice add-on, Day passes, Connector app tasks, Campaign contacts, Additional AI Agent sessions, Dedicated IP Address, Messaging Agent, and the per-agent / per-session prices shown in category footnotes
- Fixed add-on prices on plan cards landing on the wrong add-on when a card has a priced bullet that isn't a grey inline price (Freshchat showed Day passes at another add-on's price), and "starting at" prices (Freshsales Suite) being garbled after switching currency
- Fixed the quote builder not being able to add any plan on Freshservice MSP, Freshservice Business Teams, Freshcaller, Freshsales and Freshmarketer, and "MCP actions" failing to add as an add-on on Freshservice
- Add-on names in the quote builder are cleaned up (no stray "<inline-grey>", dangling "at" or "(" text, or "(See what's included)" hints) with duplicates merged, and Freshmarketer's add-ons (Marketing Contacts, Conversion Rate Optimization, Dedicated IP Address, Freddy AI Agent, Messaging Agent) and Freshchat Enterprise's Freddy AI Copilot are now offered
- The "What's new" tour is now capped at five slides, with the current release's feature first, instead of keeping every previous release's slide

v2.5.9 - September 10, 2026
- The tour's first slide now carries a "Latest · vX.X.X" badge, so it's clearly a changelog callout rather than one of the evergreen feature slides after it

v2.5.8 - September 10, 2026
- The "What's new" tour now opens on a dedicated slide for the most recent release, with a "Read the full changelog" link that jumps straight to this changelog

v2.5.7 - September 10, 2026
- Each plan line item's name is now a dropdown - switch it to any other plan on the page without deleting and re-adding the line. Licenses, discount, and partner margin all carry over unchanged
- Any already-added addon that isn't valid for the new plan is dropped automatically, since the addon list is plan-specific

v2.5.6 - September 8, 2026
- The "What's new" modal is now tied to the extension's actual installed version instead of a separately-maintained constant, so it reliably reopens on every real update
- It only auto-opens when the page is opened by a genuine install/update - opening installed.html any other way (the "About" context menu item, a bookmark, the GitHub link) never triggers it

v2.5.5 - September 7, 2026
- "Share on Slack" now opens a modal with the install message in a text box, a "Copy to clipboard" button, and an "Open Slack" button, instead of copying silently in the background

v2.5.4 - September 7, 2026
- Replaced the single "Contact support" button on the installed page with two floating buttons that follow you down the page: "Get help" (email) and "DM on Slack"
- Added a glowing "Share on Slack" floating button that copies a ready-made install message and opens Slack so you can paste it into any channel or DM

v2.5.3 - September 7, 2026
- Fixed "Email quote" once more: v2.5.2's fix routed the mailto: link through the background worker, but still navigated the current Freshworks tab to it, which funneled the request through that page's own document/router first - showing up as a failed network request for the mailto: URL instead of ever reaching the OS's mail handler. It now always opens the mailto: link in a brand-new tab instead, with no existing page in the way

v2.5.2 - September 7, 2026
- Fixed "Email quote" still not opening the mail app: a content script isn't allowed to drive top-level navigation to a mailto: link as reliably as a normal page script can, so the link now gets handed to the extension's background service worker (via chrome.tabs.update), which opens it without that restriction

v2.5.1 - September 7, 2026
- Moved "Compare Prices" next to the quote tabs, since it's about comparing between them
- Moved "Calculate Prorated Charges" into each quote's own card, and its toggle/dates are now remembered per quote instead of shared across the whole modal
- Fixed "Email quote" actually not opening the mail app: the new table format's padding made the mailto: link's encoded length balloon past what browsers/OSes will hand off, so it silently failed. Truncation now budgets off the real encoded length instead of the raw text length, so it never builds a link too long to open

v2.5.0 - September 7, 2026
- Billing Cycle is now set once per quote instead of per line item - every line in a quote is invoiced on the same cadence, and changing it updates every row (and the prorated estimate) together
- Marking a quote as the customer's current subscription is now a ☆/★ toggle right on its tab, independent of Compare Prices - you can compare two quotes' ARR without marking either one current
- Added a duplicate (⧉) icon on each quote tab to clone a quote's billing cycle, customer type, and every line item into a new tab
- Reworked Download Excel and Email quote into a proper Product/Plan / Units / Price per License per Month / Discount / Discounted Price per License per Month / Monthly Cost / Annual (+ Annual in USD) table; the email version is a fixed-width plain-text table, the closest a mailto: body can get to real formatting

v2.4.3 - September 2, 2026
- The "What's new" welcome carousel now leads with the prorated charges calculator as its marquee slide
- Added a "What's new" thumbnail strip above How it works on the install page - click any thumbnail to reopen the full tour on that feature

v2.4.2 - September 2, 2026
- Calculate Prorated Charges no longer asks for a line item - it now estimates a value for the whole quote's Total Invoice Value, with a Billing Cycle dropdown replacing the per-item picker
- Relabeled the result "Estimated prorated value" and added a note that actual charges depend on the exact date and time of invoicing
- Added a "Total Invoice Value" row below the line items, summing every line's Invoice Value in the quote's currency

v2.4.1 - September 2, 2026
- ARR in USD is now its own field next to Total ARR for non-USD quotes, instead of only showing on hover
- Added "Calculate Prorated Charges": pick a line item and a Subscription Change Date / Subscription End Date to prorate that item's Invoice Value by the fraction of its billing cycle (in milliseconds) that falls between the two dates

v2.4.0 - September 2, 2026
- Added "Help" and "About FRSH PriceView" to the extension icon's right-click menu - Help jumps to the install page's How it works section, About opens the install page
- Replaced "Mark as current subscription" with "Compare Prices": pick exactly two quotes and mark one as the current subscription to see an ARR delta on the other
- Added tooltips to every major field, button, and column header in the quote builder
- For non-USD quotes, hovering over Total ARR now shows the equivalent value in USD at a fixed reference rate
- Updated the install page's How it works and Generate Quote sections to cover all of the above

v2.3.4 - September 2, 2026
- Removed the "Freshservice for CX - coming soon" entry from the install page's Supported pages list, since it isn't a page this extension tracks

v2.3.3 - September 2, 2026
- Replaced the letter placeholders in the install page's "Available on" row with the actual Chrome, Firefox, Edge, and Safari logos

v2.3.2 - September 2, 2026
- Clicking the toolbar icon on any page that isn't one of the tracked pricing pages now redirects to the Freshservice pricing page instead of doing nothing
- Added an "Available on" row at the top of the install page linking to the Chrome Web Store listing, with placeholders for Firefox, Edge, and Safari

v2.3.1 - September 2, 2026
- Fixed "Email quote" for real this time: it now hands off to the mail app via the browser's own mailto navigation instead of a synthetic link click, which some browsers were silently ignoring
- Fixed Unit Price to always show the flat per-month rate, even for Quarterly/Half-yearly items, instead of the full multiplied cycle amount; Invoice Value still reflects the full amount charged for that billing cycle
- Fixed the extension page CSP blocking the "What's new" modal's inline script so it actually opens
- Added the FRSH PriceView logo and title to the top of the "What's new" modal

v2.3.0 - September 2, 2026
- Fixed the ARR delta on a non-current quote to color green when it costs more than the current subscription and red when it costs less (was inverted)
- Fixed quote numbering: deleting a quote now renumbers the default "Quote N" names of the ones after it, so a new quote reuses the freed-up number instead of always incrementing
- Billing cycle (Annual/Monthly/Quarterly/Half-yearly) is now a dropdown on every line item that can be changed at any time, instead of being fixed to whichever cadence was active on the page when you right-clicked
- Renamed the "Annual Cost" column to "Invoice Value" and it now reflects the line's actual per-billing-cycle charge (Total ARR in the summary panel is still always annualized)
- Restyled the quote tabs to match the site's own IT Service/Customer Service category pill selector
- Replaced the CSV download with an Excel-compatible download (an .xls file with a proper column layout) to avoid CSV formatting/encoding issues in Excel
- Fixed "Email quote" to actually open the mail app/Gmail compose window instead of doing nothing
- Added a dismissible "What's new" welcome carousel to the install page, shown after install/update

v2.2.0 - September 2, 2026
- Generate Quote: replaced the separate Monthly/Annual cost columns with a single Annual Cost (ARR) column, and added a Monthly/Quarterly/Half-yearly invoicing cadence dropdown for month-to-month plans
- Added a quote summary panel (Total ARR, total discount applied) and a "Clear quote" button
- Fixed addon detection to also pick up addons embedded in a plan's summary text (e.g. Freddy AI Copilot), not just the feature comparison table
- "+ Add plan" now includes Custom/"Contact us" plans (e.g. Enterprise), which still have a real list price behind the public "Custom" label
- Added support for multiple quotes per session (tabs, rename, remove) so you can compare scenarios like Direct vs Reseller, plus a "mark as current subscription" baseline that shows an ARR delta on every other quote
- Added CSV export and a pre-filled email option, both with a picker for which quote(s) to include
- Restyled the quote modal to match freshworks.com more closely: the extension icon plus a serif "FRSH PriceView" title, "Generate Quote" as a subheading, and a cream/white card layout

v2.1.0 - September 2, 2026
- Added "Generate Quote": a right-click context menu (on a price, or on the extension icon) that opens an in-page quote builder - product/plan/billing cycle/license cost, quantity, per-line discount, addons scoped to the clicked plan's actual valid addons, and a Direct/Reseller toggle with per-line partner margin % and partner cost when reselling
- Works across all 11 supported pricing pages

v2.0.2 - September 2, 2026
- Redesigned the install page (installed.html) to match freshworks.com's own look and feel: warm off-white background, black/white pill buttons, and a serif display accent for the tagline, with colors sampled directly from the live site
- Replaced the extension icon (16 through 256px) with an original mark using the same vibrant multicolor palette as Freshworks' current logomark (sampled from their live site assets, not a copy of the mark itself); the new icon is used everywhere the extension shows an icon - toolbar, chrome://extensions, and the install page

v2.0.1 - September 1, 2026
Major rework of the extension for the redesigned Freshworks pricing pages:
- Rebuilt the pricing logic against the new Contentful JSON shape (pricingDetails.pricingPlansCollection) and new HTML structure (stable classnames/data attributes instead of styled-components hashes)
- Addon and "Compare features" table pricing (E-signature, Freddy AI Copilot, Business Agent License, Orchestration Transaction Packs, Connector App Tasks, @mentions, Day passes, etc.) is now derived directly from each page's JSON instead of a hardcoded addon list
- Added support for Freshservice (IT teams, MSPs, Business Teams, IT Asset Management), Freshdesk, Freshdesk Omni, Freshcaller, Freshchat (live chat), and the CRM pricing pages (Freshsales, Freshsales Suite, Freshmarketer)
- Support for Freshservice for CX is coming soon
- Removed all legacy code, permissions, and orphaned files (popup.html/js/css) for pages using the old site structure

v1.75beta2 - March 10, 2026
- Fixed references to new class names
v1.75beta1 - November 14, 2025
- Updated the code to fix the main pricing
- The addon pricing is being reworked and is in progress
- Freshcaller and FS for MSP still in progress
v1.74 - August 5, 2025
- Updated the extension to support the latest website changes
- Fixed Bug with FS Enterprise Pricing
- Fixed the new addon name for Copilot and Insights

v1.73beta5 - January 15, 2025
- Updated the code to support the latest changes to the website with the Freshservice Enterprise Price.
- Added a fix to handle branding changes of Freddy AI

v1.73beta4 - September 19, 2024
- Updated the code to support the latest changes to the website code class including the newer Freshdesk and Freshchat pricing.
- Added a fix to handle GBP pricing for Connector Task on FD pricing page
- Updated currency symbol for AUD to A$
- Added Sandbox add-on modal details
- Fixed Asset Pack price display

v1.73.beta2 - Jul 31, 2024
- Customer Service Suite pricing table updated 90%.
- CSS Main Table Updated. Prices are now displayed correctly
- Campaign Contacts Pop Up in CSS is still a work in progress.

v1.73.beta1 - Jul 26, 2024
- New beta to work with the Customer Service Suite pricing table changes in the website design. This will be in beta, until Freshworks consolidates the design of the entire pricing section.
- Work In Progress. CSS Table Headers updated.
- Calculate Discount Context menu code added.

v1.71 - 25 March 2024
- Updated the extension from beta to release.
- Renamed DEFAULT to FRSH as the default app title.
- Updated the branding as per Freshworks Guidelines.

v1.70beta4 - 23 March 2024 
- All drop downs and pricing corrected to work with the new format. No known issues yet.
- Fixed the bug on Freshchat pricing page due to a change in the "Free" text

v1.70beta2 - 23 March 2024
- Fixed the Freshchat pricing bug.

v1.70beta1 - 31 January 2024
- Refreshed Implementation to work with the new website design. This is a beta and has bugs still being fixed.
- Addons do not work if there is a variable drop down which defines the price. It will be fixed soon.

v1.62(v1.61b) - 30 January 2024
- App is broken. Fix is on the way.

v1.61 - 09 March 2023
- Updated Permissions

v1.6 - 05 March 2023
- Added support for detailed comparison pages for all products
- Added an auto update check to the extension

v1.5 - 03 March 2023
- Added Currency reset on page change
- Added support for drop downs in the addons
- Added installation page
- Added LICENSE

v1.0 - 24 Feb 2023
- Initial release
