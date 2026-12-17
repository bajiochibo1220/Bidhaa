# BidhaaLink Accessibility and Plain-Language Standard

## Purpose and status

This standard defines how user interfaces, institutional content, and AI
explanations should remain understandable and accessible. It applies across
Feed, Directory, Profiles, AI, Favourites, Handoffs, and later sector modules.
It is a product requirement, not evidence that a language, accessibility
feature, translation provider, or legal certification is currently available.

The standard follows the
[system definition](../SYSTEM_DEFINITION.md), the
[Social Feed definition](SOCIAL_PLATFORM_DEFINITION.md), the
[Shared Kernel catalogue](KERNEL_CAPABILITY_CATALOGUE.md), and the
[Trust, Safety, and Privacy specification](../bidhaalink/002A-trust-safety-privacy.md).

## Plain-language rules

### User interfaces

- Write short, direct sentences with familiar words and active voice. Put one
  main instruction or decision in each sentence.
- Use action labels that say what will happen, such as **Save**, **Continue to
  the institution's site**, or **Request a booking**. Do not rely on an icon,
  color, or unexplained abbreviation to communicate the action.
- Explain specialist terms and abbreviations when first used. Keep the
  explanation beside the decision where it matters.
- State the next step, who is responsible, and what the user should expect.
  Distinguish **submitted**, **pending**, **confirmed**, **declined**, and
  **completed**; do not use “done” when only a request was sent.
- Present dates, times, fees, currencies, units, eligibility, and limitations
  explicitly in the relevant locale. Do not hide costs or make a conditional
  service sound guaranteed.
- Use respectful, non-stigmatizing language. Avoid idioms, slang, or cultural
  references that are likely to confuse people outside one language community.
- Provide understandable error, empty, loading, and success messages. Explain
  what the user can do next; do not communicate an error by color alone.

### Institutional and official content

- Preserve the institution's supplied official wording as the source text.
  Never silently rewrite, shorten, “correct,” reorder, or replace official
  requirements, notices, prices, deadlines, eligibility rules, or disclaimers.
- Keep any plain-language summary separate from the original, label it as a
  summary, identify its source and date where known, and provide access to the
  complete original text.
- Do not alter names, dates, amounts, units, conditions, negations, or defined
  terms in a summary or translation. If the source is unclear or conflicting,
  mark the uncertainty and refer the user to the issuing organization.
- A third-party translation or summary is not the institution's official text
  unless the institution has approved it. Label its status clearly.
- Changes to the official source are made only by the source owner. Preserve
  provenance and enough version information to identify which source a user
  saw.

### AI explanations and translation

- Disclose when content is AI-generated, summarized, or translated. Keep the
  source wording available alongside the explanation.
- Ground explanations in an identified, authorized source when one exists.
  Distinguish retrieved facts from generated wording, show source attribution
  where possible, and say when evidence is missing, old, ambiguous, or
  incomplete.
- Do not present an AI explanation as an official decision, professional
  advice, verified fact, or substitute for the responsible institution.
- For high-impact or regulated content, require appropriate qualified human
  review before presenting a translation or summary as reliable. If review is
  unavailable, label the content as unreviewed and direct the user to the
  official source or qualified professional.
- Never infer approval, eligibility, safety, diagnosis, legal status, payment
  settlement, or application outcome from a generated explanation.
- Preserve the original language and meaning. If a translation cannot
  confidently retain a condition or key term, identify the uncertainty instead
  of guessing.

## Accessible interaction requirements

The engineering target for web experiences is **WCAG 2.2 Level AA**. This is a
testable product target, not a claim of legal compliance or certification.
Future native applications must use platform accessibility semantics and
equivalent manual testing.

| Area | Requirement | Acceptance condition |
|---|---|---|
| **Keyboard** | Every interactive control and workflow can be operated using a keyboard; focus is visible and follows a logical order. | Complete each core flow using keyboard only. No keyboard trap; menus, dialogs, forms, and error recovery remain operable. |
| **Screen readers** | Use semantic headings, landmarks, labels, control names, and status messages. Dynamic results and validation errors must be announced without moving focus unexpectedly. | A screen-reader user can identify the current page, each control's purpose and state, form errors, and action results in the tested core flows. No required control is unnamed or has an ambiguous repeated name. |
| **Visual access** | Meet WCAG 2.2 AA contrast requirements: at least 4.5:1 for normal text, 3:1 for large text and relevant non-text controls/indicators. Do not use color alone for meaning. Support zoom/reflow and visible focus without clipping essential content. | Automated checks and manual inspection find no contrast failure in tested content; status and category meaning remain understandable in monochrome and at zoom/reflow. |
| **Audio and video** | Provide captions for prerecorded speech/video and appropriate transcripts or text alternatives. Do not place essential meaning only in sound or animation. | Each published media type has the required text alternative or caption track; captions can be enabled and remain synchronized in tested samples. |
| **Motor and interaction** | Provide adequate target spacing and predictable controls; avoid time limits that users cannot extend unless the underlying workflow requires them. | Complete core tasks with keyboard and supported assistive input; no action depends on precise dragging, hover alone, or a timed response without an accessible alternative. |
| **Motion and sensory needs** | Avoid flashing and unnecessary motion. Respect reduced-motion preferences and do not autoplay disruptive media. | With reduced motion enabled, essential content and controls work without non-essential animation or automatic playback. |
| **Low literacy** | Use plain-language labels, explain unfamiliar terms, break complex workflows into clear steps, and pair symbols with text. | For each critical task, reviewers can identify the required action, cost or eligibility condition, and next step from the displayed content without relying on an icon or unexplained term. Record and resolve observed critical misunderstandings. |
| **Low bandwidth** | Keep core navigation, text, safety controls, and essential actions usable without loading large images or video. Provide responsive media and let users avoid optional media. | Under a documented low-bandwidth test profile, complete core text-based discovery and safety tasks with media disabled or unavailable. Record the network profile and measured load baseline; do not claim offline operation unless separately implemented and tested. |
| **Language and locale** | Support the user's selected language where available and format currency, dates, time, units, addresses, and phone numbers for the selected locale. Provide a clear language/translation status. | Test each supported locale with representative sample content. No date, currency, unit, translated source, or right-to-left layout is mislabeled or silently converted. |

Core tasks for these tests include finding and comparing a public listing,
reading a Profile, saving an item, contacting a provider where available,
following an institutional Handoff, and reporting or changing a safety/privacy
setting. Test both successful and error states.

## Safe wording examples

The examples below are illustrative and are not quotations from a real
institution. When an official source exists, show it unchanged alongside any
plain-language explanation.

| Technical or risky wording | Safer user-facing explanation |
|---|---|
| “Eligibility criteria apply.” | “You may need to meet specific requirements. Review the institution's full requirements before applying.” |
| “Application received.” | “The application system confirmed it received your submission. This does not mean it has been approved.” |
| “Payment pending settlement.” | “The payment provider has not confirmed the payment yet. Check the status before trying again.” |
| “Verified provider.” | “We checked **[specific item]** with **[source]** on **[date]**. This check does not guarantee service quality or future availability.” |
| “External service handoff.” | “Continue to **[institution]’s own website** to complete this task. The institution controls its sign-in and records; BidhaaLink does not have your password for that service.” |
| “AI-generated explanation.” | “This is an AI-assisted explanation of **[source]**, last checked **[date if known]**. It is not the official wording. Read the original text or contact the issuing organization if anything is unclear.” |

The wording must not claim that a payment, application, booking, or external
record change succeeded unless the responsible system confirmed that state.

## Content and AI review checklist

Before publishing a critical instruction, official-content summary, or
AI-assisted explanation, confirm:

1. The source and owner are identified; the source text is preserved and
   accessible.
2. The summary or translation is visibly distinct from the original and its
   status is disclosed.
3. Names, dates, prices, units, eligibility conditions, negations, and
   consequences match the source.
4. The wording explains the user's next step and does not imply a guarantee or
   authority that the source does not provide.
5. High-impact or regulated content has the required human review; otherwise,
   uncertainty is disclosed and the user is directed to the official source.
6. The content passes the accessibility conditions above in its supported
   language, layout, and interaction state.

For official-source preservation, compare the displayed original against the
source text stored for that content. The comparison must find **zero
unapproved wording or condition changes**. Any deliberate correction or
replacement must be recorded by the source owner with provenance and a new
version; it must never be introduced as an AI summary or translation.

## Baseline and open decisions

No measured accessibility or comprehension baseline, supported-language list,
translation provider, or legal compliance assessment is established by this
document. **Baseline for this prompt: not measured.** The implementing domain
must record its test device, assistive technology, locale, content sample, and
network profile, then publish the observed results and resolve failures before
claiming conformance or performance.
