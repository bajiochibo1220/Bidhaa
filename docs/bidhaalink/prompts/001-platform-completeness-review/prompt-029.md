# Supplemental prompt 029 — INTERNATIONALIZATION BEYOND TRANSLATION

> Original source prompt number: 111. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
Translation is not enough. Different cultures, laws, customs, and payments. Localization means adapting everything.
What's needed:
Language (translation)
Cultural adaptation (colors, images, symbols, holidays)

Legal adaptation (contracts, disclaimers, regulations)
Payment adaptation (local methods)
Calendar adaptation (lunar, religious)
Units (metric, imperial, local)
Address format
Phone format
Name format
Numbers, dates, times
Currency
Tax rules
THE PROMPT
text
Prompt 110 (Multi-Region) is complete.
NOW BUILD: Internationalization Beyond Translation.
GOES IN: /kernel/i18n
PURPOSE: Adapt the platform per locale. Not just language, but culture, law, payments.
DELIVERABLES:
1. LANGUAGES
• English (default)
• Swahili
• French
• Arabic (RTL)
• Spanish
• Portuguese
• Hindi
• Chinese
• (Add more as needed)
2. TRANSLATION MANAGEMENT

• Translation platform (Crowdin, Lokalise, Phrase)
• Translation memory
• Glossary
• Context for translators
• Screenshots per string
• Review workflow
• Versioning
• Pluralization
• Gender
• Formal/informal
3. CULTURAL ADAPTATION
• Colors (some colors have meaning)
• Images (culturally appropriate)
• Symbols (avoid offensive)
• Holidays (per culture)
• Names (order, format)
• Gestures (avoid offensive)
• Taboos
• Religious considerations
• Dietary considerations
4. LEGAL ADAPTATION
• Terms of service per country
• Privacy policy per country
• Cookie policy per country
• Consumer rights per country
• Data protection per country
• Age of majority per country
• Contract requirements per country
• Regulatory disclaimers per country
5. PAYMENT ADAPTATION
• M-Pesa (Kenya, Tanzania, DRC, Mozambique, Lesotho)
• Airtel Money (multiple African countries)
• MTN Mobile Money (multiple)
• Vodafone Cash (Ghana)
• Paystack (Nigeria, Ghana)
• Flutterwave (Africa)

• Razorpay (India)
• WeChat Pay (China)
• Alipay (China)
• Pix (Brazil)
• SEPA (EU)
• ACH (US)
• Credit/debit (everywhere)
6. CALENDAR ADAPTATION
• Gregorian (default)
• Hijri (Islamic)
• Lunar (Chinese, Vietnamese)
• Ethiopian (Ethiopia)
• Hebrew (Israel)
• Fiscal calendars
7. UNITS ADAPTATION
• Metric (default)
• Imperial (US, UK for some)
• Local (some countries)
• Temperature (Celsius, Fahrenheit)
• Distance (km, miles)
• Weight (kg, lbs)
• Volume (liters, gallons)
8. FORMAT ADAPTATION
• Dates (DD/MM/YYYY, MM/DD/YYYY, YYYY-MM-DD)
• Times (12h, 24h)
• Numbers (1,000.00 vs 1.000,00)
• Currency (symbol position)
• Address (per country)
• Phone (per country)
• Name (per culture)
9. LOCALIZATION UI
• Locale switcher everywhere
• Auto-detect from browser/IP
• Save preference

• Fallback to English
• Locale-aware formatting everywhere
• Locale-specific content
10. CONTENT LOCALIZATION
• Content per locale (businesses, jobs, courses)
• Local search results prioritized
• Local recommendations
• Local trends
• Local events
11. ADMIN UI
• Locale management
• Translation status
• Localization per region
• Content localization tools
12. TEST
• Unit: formatting per locale
• Integration: full app in each locale
• E2E: user switches locale
CONFIRMATION:
Report files, locales, tests, KPIs.
EXPECTED LAYOUT
Phone — Locale Switcher:
text
n Language
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[English] 3
[Kiswahili]
[Français]
[nnnnnnn]
[Español]
[Português]
[nnnnnn]
[nn]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn

Region: [Kenya n]
Currency: [KES n]
Units: [Metric n]
Date: [DD/MM/YYYY n]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — RTL Mode (Arabic):
text
← nnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Search] [Notifications] [Profile]
→ All content mirrors
→ Text right-aligned
→ Icons flip
→ Numbers stay LTR
KPIs
Languages: 8+ at launch
Locale coverage: 100% strings
RTL support: 100%
Payment methods: 15+ globally
Cultural adaptation: reviewed per locale
Translation accuracy: ≥ 95%
Locale switch: ≤ 200ms


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.
