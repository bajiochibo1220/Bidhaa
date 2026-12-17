# Education and training domain boundary

Reserved boundaries for 13 education subtypes, programs, courses, admissions, scholarships, and public profiles. This package defines module layout only; it does not implement models, workflows, APIs, persistence, or production integrations.

## Package boundaries

- `subtypes`: partition point for the 13 education subtype implementations.
- `programs`: reserved boundary for education program organization.
- `courses`: reserved boundary for course organization.
- `admissions`: reserved boundary for admissions processes.
- `scholarships`: reserved boundary for scholarship programs.
- `public-profiles`: reserved boundary for public education profiles.

This package may depend on approved shared infrastructure only. It must not expose infrastructure or application-specific implementation details.
