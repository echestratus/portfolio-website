# Project Evidence Report

This report records what each published project can prove, and what the website deliberately does not claim.

Evidence levels (internal only):
1. Public live deployment and/or public repository.
2. Local source code plus genuine UI captures or deployment configuration. For on-site infrastructure, contemporaneous field notes and original video can supply equivalent evidence.
3. Portfolio PDF or specification documents only.
4. Unverified claim — not published.

The website never prints these numbers. It states the evidence in plain language on each project page.

## Published projects

| Project | Level | Public deployment | Public repo | Visual evidence | Notes |
|---|---|---|---|---|---|
| 7Oz Espresso | 1 | https://7oz-espresso.com | Yes | Live homepage capture | Staff dashboard is private |
| QRJA | 1 | https://qrja.id/id | No | 4 preview captures and 2 product videos | In development. The author confirmed the previous Job Talentio launch was cancelled. Indonesia, Uzbekistan and Kazakhstan are planned markets. |
| Hadith Hotel HMS | 1 | Internal production + staging | No | 6 captures from staging, PII and amounts masked | Repository private; walkthrough on request |
| Mecca Hotel | 2 | On-site engagement | — | 2 on-site video stills | Field notes and chats support network diagnostics. The author's brief records computer, CCTV, and key-card setup. |
| EGI Optik IMS | 2 | Internal production | No | 3 captures from production | Limited live data set; repository private |
| EGI Resources Holding | 1 | https://egiresources.com | No | Live homepage capture | Private repository |
| Saji Nusantara | 2 | https://saji-nusantara.com | No | Live homepage capture | Pre-launch checklist still open |
| Humble 8 | 1 | https://humble8.com | No | Live homepage capture | Private repository |
| Hotel Kampoeng Indonesia | 1 | https://hotel-kampoengindonesia.com | No | 4 live captures (home, rooms, gallery, booking) | Attribution confirmed by the author; headers contain active domains only |
| EGI Optics | 1 | https://egi-optics.com | Yes | Live homepage capture | Contribution limited to theme QA and content |
| VILERT | 2 | None | No | 4 specification visuals | Team prototype; CSV export and three-role RBAC unimplemented |
| Smart Camera Lobster | 3 | None | No | 3 PDF visuals | Team final project, 2023; individual contribution undocumented |
| HerbCam | 3 | None | No | 3 PDF visuals | Source not in workspace |
| TenunSantara | 3 | None | No | 3 PDF visuals | Source not in workspace |
| Drite Attire | 3 | None | No | 3 PDF visuals | Freelance client project; source not in workspace |
| Peworld | 3 | None | No | 3 PDF visuals | Source not in workspace |
| Blanja | 3 | None | No | 3 PDF visuals | Bootcamp team project |
| Mama Recipe | 3 | None | No | 3 PDF visuals | Front-end responsibility documented in PDF |

## Formerly excluded project

### Hotel Kampoeng Indonesia (`hotel-kampoeng-indonesia`)

**Included, with a stated attribution basis.**

- The repository is a complete Next.js hotel booking site, live at `hotel-kampoengindonesia.com`.
- Git history attributes 86 commits to `muaz`, 14 to `muazbachtiar-sketch`, and 1 to `liza.fedotova`; no commit is attributable to Farhan Nur Hakim.
- The author has explicitly confirmed that he worked on it for EGI Resources' Kampoeng Indonesia property business.
- The project page therefore states the live domain, the verified site features, and the fact that attribution rests on the author's confirmation rather than Git history. The sync report records the same limitation.

## Hadith Hotel on-premise infrastructure

The Hadith Hotel infrastructure work is published as a section of the site and as an employment highlight, not as a project case study, because it has no screenshots that can be shown without exposing internal addressing.

- **Basis:** the author's written account of the engagement, including configuration details and the test results reproduced below.
- **Published:** the work performed (key-only SSH, restricted jump host, Kerio firewall and VPN rules, RDP over tunnel and VPN, Nginx with Let's Encrypt, container recovery, AD groundwork) and the fact that the public health endpoint reported database and storage ready.
- **Withheld:** public and private IP addresses, internal hostnames, VPN network ranges, account names, certificate paths, and any credential.
- **Not claimed:** a live audit. The site states that the description reflects the configuration and test results at the time of the engagement.

## Screenshot provenance

- **Live captures** (`egi-resources`, `egi-optics`, `7oz-cafe`, `humble8`, `saji-nusantara`) were captured with headless Chrome in November 2026 from the public URLs listed above.
- **Hadith Hotel HMS** (`hadith-hms/`) — six captures from the staging deployment (`stage-hms.egiresources.com`) using a temporary OWNER account that was created for the capture and deleted immediately afterwards: rooms, housekeeping, reservations, warehouse, purchasing, and assets.
- **EGI Optik IMS** (`egi-ims/`) — three captures from the production deployment using a temporary admin account that was created for the capture and deleted immediately afterwards: scan workstation, barcode labels, and sign-in.
- **Portfolio PDF images** (`drite-attire`, `peworld`, `blanja`, `mama-recipe`, `herbcam`, `tenunsantara`, `lobster-monitoring`, `vilert`) were extracted from `Farhan_Nur_Hakim_Portfolio_Summary.pdf`, image by image, then converted to WebP. Their captions state that they come from the portfolio or specification document.
- **Wireframes were rejected:** `dev-battalion/Spesifikasi Dashboard (1).docx` contains 16 embedded images, but they are placeholder wireframes (grey boxes, empty states) rather than runtime captures, so none were used.
- **QRJA** (`qrja/`) — four public preview captures from 18 December 2026: candidate homepage at desktop and mobile widths, job search and filters, and the employer landing page.
- **QRJA walkthroughs** — the owner supplied a 2:49 overview and a 5:57 demo. In the longer demo, vacancy creation starts around 0:30, candidate search at 1:13, CV scoring at 1:47, QRistie at 2:49, and QR recruitment at 4:10. These are demonstrations of product functionality. The registration email is masked in the web copy. Both files retain the complete timeline and have Indonesian and English WebVTT tracks.
- **Mecca Hotel** (`mecca-hotel/`) uses a server-room walkthrough still at 01:48 and a room key-card test still at 00:16.8. Both were extracted from December 2026 on-site recordings. The CCTV recording was reviewed as evidence for playback testing.
- No image was generated, mocked up, or edited to hide missing functionality. No stock photography is presented as a product screenshot.
- Project screenshots are WebP files up to 1800 px wide. QRJA captures use quality 86 to keep interface text readable.

## Data protection during capture

Screenshots of client systems were reviewed before publication. Mecca Hotel's public stills were selected to avoid identifiable surveillance footage, room identifiers, and detailed network mappings.

| Risk | Handling |
|---|---|
| Guest names, email addresses, phone numbers | Blurred in the reservation screenshot |
| Monetary amounts, supplier pricing | Blurred in purchasing and inventory views |
| Passport / identity numbers | Pages showing them (front office, guest detail) were not captured |
| Revenue reports | Report and folio screens were not published |
| Account lifecycle | Temporary accounts were deleted from the database after capture; verified zero rows remaining |

## Claims that were removed or narrowed

| Potential claim | Why it is not published |
|---|---|
| "Built VILERT's RBAC, CSV export, and WhatsApp alerts" | The specification describes all three. Alerting **is** implemented (Twilio WhatsApp, Gmail, Telegram); CSV export and the three-role model are not. The page states exactly which parts exist. |
| "Developed Hotel Kampoeng Indonesia" | No attributable Git evidence. Project excluded. |
| "Built EGI Optics" | Only three theme/content commits. Page describes a theme-and-content contribution. |
| "Sole developer of QRJA" | The current private monorepo has multiple contributors. The case study separates the team's AI and interview features from Farhan's verified work on CV processing, search, recruiter tools, support, payments, accessibility and deployment. |
| "Led Smart Camera Lobster" | Team final project; individual contribution not documented. Page says "team contributor". |
| "Deployed to production" for internal systems | Sign-in pages are public but the systems are internal. Pages say "internal / restricted" and omit the URL. |
| Numerical skill percentages | No defensible basis. Not used. |
| Client testimonials or business metrics | None available. Not used. |

## Known limitations

1. Git commit counts include merges and co-authored work; they are evidence of involvement, not a precise ownership percentage.
2. Internal systems cannot show their operational screens without exposing client data.
3. The portfolio PDF is the only source for several academic and client projects; it is presented as such.
4. Live URLs can change after the audit date. The deployment guide explains how to re-verify them.

## PDF review on 18 December 2026

- The portfolio PDF features the [QRJA preview](https://qrja.id/id). The earlier Job Talentio work appears in the project history. The old staging screenshots and repository links have been retired.
- The EGI Optik Inventory System screenshots show the production data set available during the November 2026 audit.
- The PDFs describe QRJA as in development and list the author's role as Full Stack Web Developer, alongside IT Support and Infrastructure. The portfolio index links to the website case study for each documented project.
