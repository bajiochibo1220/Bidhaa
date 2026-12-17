# Emergency Demo State

One-sentence description: Emergency demos should stage explicit local confirmation and missing-location states while keeping live providers visibly unconfigured.

## What Happened
Prompt 043 added `/emergency` by composing local React state around the existing Prompt 042 emergency boundaries. The UI exposes location selection/save, missing-location, SOS confirmation/cancellation, nearest-ER fixtures, and target KPI text without representing provider delivery or dispatch as live success.

## Takeaway
Keep emergency UI states explicit and reversible. A demo location may unlock local nearest-ER fixtures, but it must not turn an SOS confirmation into a claim that an ambulance, hospital, or notification provider was contacted. The provider and live-KPI disclosures belong in the page itself and in Prompt progress evidence.

## History
- 2026-12-14 (BidhaaLink/prompt-043): initial emergency demo state and provider-boundary learning.
