# BidhaaLink

BidhaaLink is a future-state, social-first discovery and connection platform.

This repository is being established in greenfield implementation order. Product specifications, architecture decisions and bounded implementation prompts live in `docs/bidhaalink/`.

## Implementation status

- Repository bootstrap: in progress
- Shared Kernel: not started
- Social Feed: not started
- Sector domains: not started

The specifications describe target behavior and do not assert that a live production service, licensed provider integration or regulated capability currently exists.

## Repository rules

- Implement one numbered prompt at a time.
- Preserve domain and Shared Kernel boundaries.
- Use real contracts and explicit unconfigured states for external providers.
- Trace requirements to code, tests or documented decisions.
- Report validation evidence before advancing.

## Initial inventory

- `docs/bidhaalink/` - source specifications and sequential implementation prompts.
- `README.md` - repository purpose and implementation status.
- `LICENSE-DECISION.md` - pending open-source or proprietary licensing decision.
- `.gitignore` - excludes local environment, build and secret-bearing artifacts.
