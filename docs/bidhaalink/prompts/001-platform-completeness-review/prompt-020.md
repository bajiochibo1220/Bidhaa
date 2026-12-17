# Supplemental prompt 020 — PROFESSIONAL PROFILE & CV/RESUME

> Original source prompt number: 102. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 101 (Badges) is complete.
NOW BUILD: Professional Profile & CV/Resume.
GOES IN: /kernel/professional-profile
PURPOSE: Every user has a professional profile (education, certifications, achievements, experience, skills, CV) that
feeds AI job matching and displays in the social feed.
DELIVERABLES:
1. PRISMA MODELS
• ProfessionalProfile: id, userId, headline, summary, yearsOfExperience, currentRole, currentCompany, availability
(open-to-work/not-looking/open-to-offers), visibility, createdAt, updatedAt
• Education: id, userId, institution, degree, fieldOfStudy, startDate, endDate, grade, description, verified, verifiedBy,
verifiedAt
• Certification: id, userId, name, issuer, issueDate, expiryDate, credentialId, credentialUrl, skills[], verified, verifiedBy,
verifiedAt

• Achievement: id, userId, title, description, date, category, evidence[], verified
• WorkExperience: id, userId, company, role, startDate, endDate, isCurrent, description, responsibilities[],
achievements[], skills[], references[]
• Skill: id, userId, name, level (beginner/intermediate/advanced/expert), yearsOfExperience, endorsements[], verified,
verifiedBy
• Endorsement: id, skillId, endorsedBy, createdAt
• PortfolioItem: id, userId, title, description, type (project/case-study/publication/open-source), url, images[], date,
skills[]
• Language: id, userId, language, proficiency (basic/conversational/fluent/native), certification
• Reference: id, userId, name, title, organization, contactEmail, contactPhone, relationship, recommendationText,
verified, verifiedAt
• Recommendation: id, userId, fromUserId, text, isPublic, createdAt
• CV: id, userId, fileUrl, extractedData (JSON), generatedAt, updatedAt
• JobPreference: id, userId, jobTypes[], sectors[], locations[], employmentType[], salaryExpectation, availability,
remoteOk, willingToRelocate
2. SECTIONS
A. Headline & Summary
• Headline (one line, e.g., "Software Engineer | 5 years | Python, AWS")
• Summary (paragraph)
• Years of experience
• Current role
• Current company
• Availability
B. Education
• Institution, degree, field, dates, grade
• Verification (if institution confirms)
C. Certifications
• Name, issuer, dates, credential ID, URL
• Verification (if issuer confirms)
• Skills gained
D. Achievements
• Title, description, date, category
• Evidence (photo, document, link)
• Verification
E. Work Experience
• Company, role, dates, description

• Responsibilities, achievements, skills
• References
F. Skills
• Name, level, years
• Endorsements (from peers)
• Verification (through tests, optional)
G. CV/Resume
• Upload PDF/DOCX
• AI extracts content
• Build from scratch
• Export PDF/DOCX/JSON
H. Portfolio
• Projects, case studies, publications, open source
• URLs, images, skills
I. Languages
• Language, proficiency, certification
J. References
• Name, title, organization, contact (private)
• Relationship, recommendation text
• Verification
K. Recommendations
• From peers, managers, clients, students
• Text recommendation
L. Endorsements
• Skills endorsed by peers
• Anti-abuse
M. Job Preferences
• Job types wanted (from registration)
• Sectors
• Locations
• Employment type (full-time, part-time, contract, gig)
• Salary expectation
• Availability

• Remote OK
• Willing to relocate
3. PRIVACY
Each section can be:
• Public
• Recruiters only
• Contacts only
• Private
4. AI EXTRACTION
Upload CV → AI extracts:
• Education
• Certifications
• Work experience
• Skills
• Languages
• Achievements
User reviews and edits extracted data.
5. CV BUILDER
• Build from profile data
• Choose template (modern, classic, creative)
• Choose sections to include
• Choose language
• Generate PDF
• Download
6. DISPLAY IN FEED
Feed card shows:
• Name + badges (top 3)
• Headline (if professional profile)
• Top 3 certifications (compact)
• Top 3 achievements (compact)
• Years of experience
• Link to full professional profile
7. VIEW PROFESSIONAL PROFILE

Public profile page:
• Headline, summary
• Education
• Certifications
• Achievements
• Work experience
• Skills
• Portfolio
• Languages
• Recommendations
• Endorsements
• [Contact] [Message] [Save]
8. ADMIN UI
• User profile management (view only, with consent)
• Verification queue (education, certifications)
• Report management
9. NOTIFICATIONS
• Someone endorsed your skill → notification
• Someone recommended you → notification
• Someone viewed your profile → notification (if enabled)
• Verification approved → notification
10. TESTS
• Unit: each section
• Integration: profile → feed display
• Integration: CV upload → extraction
• Integration: AI job matching uses profile
• E2E: complete profile → matched jobs
CONFIRMATION:
Report files, sections, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Professional Profile:
text
← John Doe 3nnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn

[Cover]
[Photo]
John Doe 3nnn
Software Engineer
Python, AWS, 5 years
n Open to work
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Contact] [Message] [Save]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[About][Education][Certifications]
[Achievements][Experience][Skills]
[Portfolio][Languages][Recommendations]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
About:
Senior software engineer with 5
years of experience building
scalable systems...
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Education:
n BSc Computer Science
University of Nairobi
2015-2019 · First Class
Verified 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Certifications:
n AWS Certified Solutions Architect
Amazon Web Services
2023 · No expiry
Credential ID: AWS-12345
Verified 3
n Google Cloud Professional
Google
2022 · Expires 2025
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Achievements:
n Hackathon Winner 2024
Nairobi Tech Week

nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Experience:
n Senior Software Engineer
Safaricom
2022-Present
• Built payment systems
• Led team of 5
n Software Engineer
Equity Bank
2019-2022
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Skills:
Python (Expert · 15 endorsements)
AWS (Advanced · 12)
React (Advanced · 10)
SQL (Expert · 18)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[View full profile]
Phone — CV Upload:
text
← CV/Resume
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Current CV:
[Johndoe_CV.pdf]
Uploaded: Nov 1, 2025
[Download] [Replace] [Delete]
AI-Extracted Data:
3 Education (2 items)
3 Certifications (3 items)
3 Work Experience (3 items)
3 Skills (12 items)
3 Languages (3 items)
[Review & Edit Extracted Data]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Build CV from Profile →]

[Choose Template]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Profile completion: ≥ 60% of users
CV upload: ≥ 30% of job seekers
Verification rate: ≥ 25%
Feed display: 100%
AI extraction accuracy: ≥ 85%
Profile → job match: 100% (feeds engine)


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.
