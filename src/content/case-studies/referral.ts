import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Source of truth (2026-12-18): two Figma files. (1) "Medicare" (Product
 * Design team, folder "Medicare-Jan 2025"): the client's MVP brief, a prepared
 * interview guide, a system map and grey wireframes dated Jan 2025. (2) The
 * hi-fi file, read from a copy in Product Design's drafts: referrer,
 * specialist and patient portals, Feb 2025, plus a six-step New Referral flow
 * with sample dates in July 2025 and a frame benchmarking ConsultMed's public
 * walkthrough video. A Shenll project for an Australian healthtech client who
 * is NOT named: the logo is a neutral "Refer" mark and the client's open
 * marketplace feature is renamed "Open Referrals" on every exported screen.
 * Confirmed by Naveen: the client wrote the MVP brief; the interviews were
 * prepared, not run. Build status was not confirmed, so none is claimed.
 * Provenance: VERIFIED = seen in the Figma files; RECONSTRUCTED = derived
 * afterwards from the screens; PROPOSED = recommended, not done.
 */
export const referralCaseStudy: StoryCaseStudy = {
  slug: "healthcare-referral",
  eyebrow: "Client project at Shenll · Australian healthtech",
  title: "Healthcare Referral Platform",
  subtitle:
    "A referral platform for Australian healthcare: GPs send a referral, specialists decide on it, and patients follow it, each in their own portal, with an open route where specialists bid for a referral.",
  intro: [
    "In Australia, seeing a specialist usually starts with a referral from a GP. An Australian healthtech client wanted to move that hand-off onto one platform, and gave us a written MVP brief: what a referrer, a specialist and a patient must at least be able to do. I took it from that brief to a system map, wireframes and three hi-fi portals at Shenll between January and July 2025.",
    "The interesting problem was routing. A referral can go to a named specialist, or out to every suitable specialist nearby, who can bid for it. Each route has different states, different people waiting on it, and different ways to stall. Most of my decisions are about keeping those routes clear without building two products.",
    "The client isn't named. The logo on these screens is a neutral mark, the client's marketplace feature is called Open Referrals here, and every patient, doctor and clinic is sample data. The interview guide was prepared but never run, and no usability testing was done; the page says so wherever it matters.",
  ],

  question: {
    label: "Design question",
    text: "How do you let a referral find the right specialist, by name or in the open, without the referrer, the specialist or the patient losing track of where it is?",
  },

  facts: [
    { label: "Type", value: "Client project at Shenll for an Australian healthtech client" },
    { label: "My role", value: "Product designer: brief to structure, wireframes and hi-fi UI" },
    { label: "Platform", value: "Desktop web app with referrer, specialist and patient portals, designed at 1440 px" },
    { label: "Tools", value: "Figma" },
    { label: "Timeline", value: "January to July 2025, from dates in the files" },
    { label: "Status", value: "Hi-fi design delivered to the client" },
    {
      label: "Evidence and limits",
      value:
        "Screens are the real designs with a neutral logo and sample data. The MVP brief came from the client. The interview guide was prepared, not run, and no usability tests were done. No outcome figures.",
      wide: true,
    },
  ],

  cover: {
    src: "/images/projects/ref-specialist-open.webp",
    alt: "Specialist referrals inbox: Pending Decision, Accepted, Expired and Declined filters, Open Referrals and Directed to tabs, and a table of referrals with Info, Query and Hide actions, patient, date of birth, location, referral and expiry dates, referrer and a status for each row.",
    label: "Verified · hi-fi, Feb 2025 · neutral logo, sample data",
  },

  keyDecisions: {
    heading: "Six decisions that shape the platform",
    items: [
      { text: "Two routes for one referral: directed to a named clinic, or open to specialists nearby.", target: "two-routes" },
      { text: "Open referrals collect bids, and the referrer chooses.", target: "bids" },
      { text: "Specialists triage from the row: info, query or hide, without opening every referral.", target: "triage" },
      { text: "Questions live on the referral as a thread, not in phone calls and faxes.", target: "queries" },
      { text: "The new referral form became a six-step flow with a draft and a full summary.", target: "wizard" },
      { text: "The brief's eligibility fields became a specialist's preferences.", target: "preferences" },
    ],
  },

  groups: [
    /* ---------------------------------------------------------------- 01 */
    {
      id: "context",
      index: "01",
      label: "Context",
      sections: [
        {
          id: "provenance",
          label: "How to read this page",
          heading: "What is evidence and what is reconstruction",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The Figma files hold a brief, a prepared interview guide, wireframes and finished screens. They don't hold research findings or test results, because there weren't any. Every artefact on this page carries one of three labels.",
              ],
            },
            {
              type: "table",
              caption: "Provenance labels used on this page",
              columns: ["Label", "What it means"],
              rows: [
                ["Verified", "Seen directly in the Figma files: the brief, the interview guide, the system map, wireframes, hi-fi screens and dates."],
                ["Reconstructed", "Made afterwards from the verified screens: the lifecycle, the swimlane and the role map. Not historical work."],
                ["Proposed", "A recommendation that was not done: interviews, usability tests, accessibility fixes, next features."],
              ],
            },
            {
              type: "table",
              caption: "Source register: where the verified facts come from",
              columns: ["Source", "What it establishes"],
              rows: [
                ["Requirements and research page", "The client's MVP brief, the interview guide for three user types, the system map and an ASCII flow"],
                ["Wireframe file, final page", "Grey wireframes for Referrals, Create Referral, Add Specialist and Add Patient, with sample dates in January 2025"],
                ["Hi-fi file: Referrer, Specialist and Patient sections", "Every portal screen on this page, with sample dates in February 2025"],
                ["Hi-fi file: New Referral frame", "The six-step referral flow, with sample dates in July 2025"],
                ["Hi-fi file: comparison frame", "Each step of ConsultMed's public walkthrough video placed beside the matching screen"],
              ],
            },
          ],
        },
        {
          id: "background",
          label: "Background",
          heading: "How a referral works in Australia",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**General context.** A GP refers a patient to a specialist, and the referral carries the patient's details, the reason, relevant history and the GP's questions. In Australia it also carries identifiers the brief treats as mandatory: the doctor's Medicare provider number and AHPRA registration, and the patient's Medicare number. Specialists differ in which patients they can take, which is why the brief asks about Workcover, TAC, DVA and bulk-billed patients.",
                "**In this product.** The platform gives each of the three parties a portal. The referrer creates and tracks referrals, the specialist decides on them, and the patient sees what is happening and what it cost.",
              ],
            },
            {
              type: "table",
              caption: "Australian terms used on the screens",
              columns: ["Term", "What it means here"],
              rows: [
                ["Medicare number / provider number", "The patient's public health insurance number; the doctor's billing identifier"],
                ["AHPRA number", "A health practitioner's national registration, used to verify an account"],
                ["Workcover, TAC, DVA", "Patients covered by workplace injury insurance, Victoria's Transport Accident Commission, or Veterans' Affairs"],
                ["Bulk billing", "The specialist bills Medicare directly, so the patient pays nothing out of pocket"],
                ["Priority populations", "Fields such as MRN, IHI, Aboriginal and Torres Strait Islander status and concession cards"],
              ],
            },
          ],
        },
        {
          id: "brief",
          label: "The brief",
          heading: "What the client asked for",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The client wrote a minimum feature list for the MVP. It is detailed about data and light on flow: it says what a referral must contain and which lists each role must see, but not how a referral moves between people. That gap is where the design work was.",
              ],
            },
            {
              type: "clusters",
              caption: "Verified: the client's MVP brief, condensed by role.",
              groups: [
                {
                  name: "Referrer (GP, clinic)",
                  items: [
                    "Profile with Medicare provider number, AHPRA number and clinic details",
                    "Post a referral: patient, Medicare number, specialist type, reason and history",
                    "Choose an open referral or a named one",
                    "See active, accepted, pending and expired referrals",
                  ],
                },
                {
                  name: "Specialist",
                  items: [
                    "Same identity fields, plus optional Workcover, TAC, DVA, bulk billing, telehealth and languages",
                    "See open referrals for their specialty in their state, and named ones to them",
                    "Accept, decline or hide each referral",
                  ],
                },
                {
                  name: "Patient (optional for MVP)",
                  items: [
                    "Profile with Medicare card details and private insurance",
                    "Current and past referrals, with specialist, date and status",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 02 */
    {
      id: "discovery",
      index: "02",
      label: "Discovery",
      sections: [
        {
          id: "interview-guide",
          label: "Interview guide",
          heading: "Questions prepared for three kinds of user",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Before any screen, I wrote an interview guide for referrers, specialists and patients. **The interviews were not run**: the project moved straight from the client's brief into design. I show the guide because it set the questions the design had to answer, not as research findings.",
              ],
            },
            {
              type: "clusters",
              caption: "Verified: the prepared interview guide, shortened. Not run.",
              groups: [
                {
                  name: "Referrers",
                  items: [
                    "How do you manage referrals today, and what goes wrong?",
                    "How do you make sure a referral has everything the specialist needs?",
                    "What updates do you expect after sending one?",
                    "What causes delays, and how do they affect your day?",
                  ],
                },
                {
                  name: "Specialists",
                  items: [
                    "What do you look for first in a referral?",
                    "Which details are often missing?",
                    "How do you reply to referrers and patients today?",
                  ],
                },
                {
                  name: "Patients",
                  items: [
                    "Was your last referral clear and easy to follow?",
                    "How do you keep track of appointments and updates?",
                    "When did you feel uninformed?",
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "benchmark",
          label: "Benchmark",
          heading: "Walking through an existing product step by step",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "ConsultMed is an Australian referral product with a public walkthrough video. In the hi-fi file I placed each step of that video beside the matching screen of ours: sign-up by profession, creating a referral, importing patient data from clinical software, and the referral list. I don't publish their frames here because they aren't mine.",
                "Two things in the walkthrough are visible in our later flow: patient details can come from an existing record rather than retyping, and a referral is built in clear steps. Whether the benchmark caused those choices isn't recorded, so I note it as context, not as a finding.",
              ],
            },
            {
              type: "list",
              items: [
                "Key design question 1: how does a referral reach a specialist when the GP doesn't know one by name?",
                "Key design question 2: what must a specialist see in the list to decide without opening every referral?",
                "Key design question 3: where do follow-up questions go, so they stay with the patient's referral?",
                "Key design question 4: how much of a long referral form can be asked for at once?",
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 03 */
    {
      id: "structure",
      index: "03",
      label: "Structure",
      sections: [
        {
          id: "system",
          label: "System map",
          heading: "Three portals around one referral",
          blocks: [
            {
              type: "architecture",
              title: "System map",
              caption:
                "Verified: redrawn from the system map on the requirements page. Each portal sees the same referral from its own side.",
              nodes: [
                { label: "GP portal", detail: "Creates the referral, follows up with the patient", badge: "Referrer" },
                { label: "Referral", detail: "Patient, reason, history, documents and status", badge: "Shared" },
                { label: "Specialist portal", detail: "Reviews, consults, sends appointment details", badge: "Specialist" },
                { label: "Patient portal", detail: "Appointments, referral updates and payments", badge: "Patient" },
                { label: "Billing", detail: "Payments and claim updates", badge: "Payments" },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-information-architecture.webp",
              width: 1600,
              height: 1408,
              alt: "Information architecture of the referral platform as a tree with three portals. Referrer: overview, referrals by status, new referral by open or directed route, referral details with info, queries and bids, payment history, profile. Specialist: overview, referrals split into open and directed, status filters, referral details, preferences, payment settings, payment history. Patient: active referrals, past referrals, referral details with cancel, transaction history, profile.",
              label: "Verified · redrawn in FigJam from the hi-fi design",
              caption: "Information architecture: the three portals and the screens in each.",
              annotations: [],
            },
            {
              type: "clusters",
              caption: "Verified: what each portal holds in the hi-fi design.",
              groups: [
                {
                  name: "Referrer",
                  items: ["Overview", "Referrals: Pending, Accepted, Expired", "New Referral", "Referral details: Info, Queries, Bids", "Payment history", "Profile"],
                },
                {
                  name: "Specialist",
                  items: ["Overview", "Referrals: Open Referrals and Directed to", "Pending, Accepted, Expired, Declined, Hidden", "Referral details", "Preferences and payment settings", "Payment history"],
                },
                {
                  name: "Patient",
                  items: ["Active referrals", "Past referrals", "Referral details", "Cancel a referral", "Transaction history", "Profile"],
                },
              ],
            },
          ],
        },
        {
          id: "lifecycle",
          label: "Lifecycle",
          heading: "One referral, three people waiting on it",
          blocks: [
            {
              type: "states",
              label: "Referral lifecycle",
              caption:
                "Reconstructed from the status labels on the screens: Received, Queried, Allocated, Accepted, Expired, Declined and Cancelled.",
              states: [
                { name: "Created", exception: "Saved as a draft" },
                { name: "Received", exception: "Hidden by a specialist" },
                { name: "Queried", exception: "Waiting on the referrer's reply" },
                { name: "Allocated or accepted", exception: "Declined, or cancelled by the patient" },
                { name: "Expired", exception: "No specialist took it in time" },
              ],
              outcome: "The patient sees the specialist, and the referral moves to past referrals.",
            },
            {
              type: "swimlane",
              caption: "Reconstructed: an open referral across the three portals.",
              lanes: ["Referrer", "Specialist", "Patient"],
              steps: [
                { lane: "Referrer", text: "Creates an open referral, visible within 5 miles", state: "Pending" },
                { lane: "Specialist", text: "Sees it under Open Referrals, asks a question", state: "Queried" },
                { lane: "Referrer", text: "Answers on the referral" },
                { lane: "Specialist", text: "Places a bid" },
                { lane: "Referrer", text: "Compares bids and chooses", state: "Allocated" },
                { lane: "Patient", text: "Sees the specialist and appointment", state: "Accepted" },
              ],
            },
          ],
        },
        {
          id: "wireframes",
          label: "Wireframes",
          heading: "Grey first: the brief as screens",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The first round turned the brief into four grey screens: a referral list, a create form, and forms to add a specialist and a patient. They answered the data question, what goes where, and exposed the flow question: one long create form, and a list that didn't yet separate open from named referrals.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-wire-create.webp",
              width: 1440,
              height: 1252,
              alt: "Grey wireframe of Create Referral: patient details at the top with a photo placeholder, then tabs for Referral Details, Medical History Records, Referrer Notes and Billing Information, fields for specialist type, name, clinic, AHPRA and Medicare numbers, reason for referral, priority, a date range and a document upload.",
              label: "Verified · wireframe, Jan 2025 · navigation cropped",
              caption: "The wireframe Create Referral: everything on one page, split by tabs.",
              annotations: [
                { text: "Patient details pinned above the tabs", x: 30, y: 15 },
                { text: "Four tabs hide most of the referral", x: 40, y: 36 },
                { text: "Priority and a date window per referral", x: 82, y: 61 },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-wire-referrals.webp",
              width: 1440,
              height: 992,
              alt: "Grey wireframe of the Referrals list: Received and Created tabs, filter chips for patient, specialist, date and status, and a table with ID, patient, date, specialist, reason, priority, appointment and status.",
              label: "Verified · wireframe, Jan 2025 · navigation cropped",
              caption: "The wireframe list: one table for referrals received and created, before open referrals existed as a route.",
              annotations: [],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 04 */
    {
      id: "decisions",
      index: "04",
      label: "Decisions",
      sections: [
        {
          id: "two-routes",
          label: "Decision 1",
          heading: "Two routes for one referral",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** The brief asks for open and named referrals, but a GP often doesn't know a specialist by name, and a named specialist may never answer. **Alternatives.** Two separate forms would duplicate everything; a single form with an optional name field hides the choice. **Decision.** One referral step with an explicit choice: Open Referrals, with a visibility of 5 miles, the city or the state, or Directed To, with a clinic and an optional doctor. A directed referral that stalls can be moved to Open Referrals from its detail page. **Trade-off.** Two routes mean two sets of states to explain in every list. **Benefit.** The GP decides how wide to cast, and has a way out when a named referral goes quiet.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-route-open.webp",
              width: 1440,
              height: 892,
              alt: "New Referral step 2, Referral Info: specialist type, date and reason, then a choice between Open Referrals and Directed To, with Open Referrals selected and visibility options for a 5-mile radius, the state or the city.",
              label: "Verified · hi-fi, Feb 2025 · neutral logo",
              caption: "Open route: the referrer sets how far the referral is visible.",
              annotations: [
                { text: "One explicit choice: open or directed", x: 27, y: 54 },
                { text: "Visibility: 5 miles, the state or the city", x: 30, y: 66 },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-route-named.webp",
              width: 1440,
              height: 946,
              alt: "The same step with Directed To selected: a required clinic name and an optional doctor name.",
              label: "Verified · hi-fi, Feb 2025 · neutral logo",
              caption: "Directed route: a clinic is required, a named doctor is optional.",
              annotations: [{ text: "Clinic required, doctor optional", x: 45, y: 62 }],
            },
          ],
        },
        {
          id: "bids",
          label: "Decision 2",
          heading: "Open referrals collect bids, and the referrer chooses",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** An open referral sent to every suitable specialist needs a way to end with one. First come, first served would reward speed, not fit. **Decision.** Specialists place a bid on an open referral, with their clinic and a note, and the referrer reads the bids on the referral and chooses. **Trade-off.** It adds a step for the referrer, and a wait while bids arrive. **Benefit.** The choice of specialist stays with the doctor who knows the patient.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-bids.webp",
              width: 1440,
              height: 940,
              alt: "Referral details for #RF00120 on the Bids tab: patient details and the referral, then three bids, each with a doctor's name, clinic, date and message. The referral is marked Open Referrals and Pending.",
              label: "Verified · hi-fi, Feb 2025 · neutral logo, sample data, placeholder text",
              caption: "Bids sit on the referral beside its details and queries.",
              annotations: [
                { text: "Info, Queries and Bids on one referral", x: 34, y: 20 },
                { text: "The route stays visible as a label", x: 79, y: 13 },
                { text: "Each bid: doctor, clinic, date and note", x: 37, y: 59 },
              ],
            },
          ],
        },
        {
          id: "triage",
          label: "Decision 3",
          heading: "Specialists triage from the row",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** A specialist sees every open referral for their specialty nearby, plus the ones named to them. Opening each one to decide doesn't scale. **Decision.** The inbox splits Open Referrals from Directed to, filters by decision state, and puts three actions on every row: Info, Query and Hide. Hidden referrals stay one checkbox away. **Trade-off.** Three small icon buttons per row are dense, so each carries a text label under it. **Benefit.** Most referrals can be dismissed, questioned or opened straight from the list.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-specialist-open.webp",
              width: 1600,
              height: 723,
              alt: "Specialist referrals inbox with Pending Decision, Accepted, Expired and Declined filters, Open Referrals and Directed to tabs, a Show Hidden Referral checkbox, and rows with Info, Query and Hide actions and statuses such as Received, Queried and Allocated.",
              label: "Verified · hi-fi, Feb 2025 · neutral logo, sample data",
              caption: "The specialist inbox: route tabs, decision filters and actions on every row.",
              annotations: [
                { text: "Filter by decision", x: 19, y: 19 },
                { text: "Open Referrals or Directed to", x: 20, y: 25 },
                { text: "Info, Query, Hide on every row", x: 19, y: 37 },
                { text: "Hidden referrals stay recoverable", x: 92, y: 19 },
              ],
            },
          ],
        },
        {
          id: "queries",
          label: "Decision 4",
          heading: "Questions live on the referral",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** The interview guide's recurring question was what happens when a referral is missing something. Without a place for it, the answer is a phone call or a fax that never joins the record. **Decision.** A Queries tab on every referral: the specialist picks a query type, such as a request for insurance status, writes the question, and the referrer replies in the same thread. The list shows the referral as Queried. **Trade-off.** Another tab to check, so a reply also raises a notification. **Benefit.** The question, the answer and the referral stay together for everyone who opens it later.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-queries.webp",
              width: 1440,
              height: 770,
              alt: "Referral details on the Queries tab: a query from a doctor typed as Request For Insurance Status, with a reply box and Submit button. At the top, a Move to Open Referrals button and Directed to and Pending labels.",
              label: "Verified · hi-fi, Feb 2025 · neutral logo, sample data, placeholder text",
              caption: "A query and its reply on a directed referral, with the way out to Open Referrals above.",
              annotations: [
                { text: "Move a stalled directed referral to the open route", x: 64, y: 17 },
                { text: "Each query has a type", x: 64, y: 69 },
                { text: "Reply in the same thread", x: 58, y: 87 },
              ],
            },
          ],
        },
        {
          id: "wizard",
          label: "Decision 5",
          heading: "From one long form to six clear steps",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** A referral carries patient identity, eligibility, the referral itself, history, medications, allergies, vitals and reports. The wireframe put it on one tabbed page; the first hi-fi split it into three steps. Both made it hard to see what was still missing. **Decision.** In the July round, six steps with a description under each: patient details, referral info, patient history, attachments, a full summary, then submit. Save Draft on every step, and Find Existing Patient so details aren't retyped. **Trade-off.** More steps make the flow look longer. **Benefit.** Each step asks one kind of question, and the summary lets the GP check the whole referral before a specialist sees it.",
              ],
            },
            {
              type: "compare",
              caption: "Verified: the same task in the February and July rounds.",
              sides: [
                {
                  label: "February: three steps",
                  steps: ["Patient details", "Referral info", "Patient history"],
                  note: "No summary and no draft.",
                },
                {
                  label: "July: six steps",
                  steps: ["Patient details, with priority populations", "Referral info", "Patient history", "Attachments", "Summary", "Submit"],
                  note: "Save Draft on every step.",
                },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-wizard-patient.webp",
              width: 1441,
              height: 1173,
              alt: "New Referral, step 1 of 6: a step list with descriptions on the left, and patient details on the right with a Find Existing Patient button, identity and contact fields, a Medicare number, and a Priority populations block with MRN, IHI and yes or no choices for private insurance, Aboriginal and Torres Strait Islander status and concession cards. Cancel, Save Draft and Next at the bottom.",
              label: "Verified · hi-fi, Jul 2025 · neutral logo, sample data",
              caption: "Step 1: patient details, with an existing-patient lookup and priority populations.",
              annotations: [
                { text: "Clinic switcher for referrers who work in several", x: 20, y: 11 },
                { text: "Six steps, each with what it asks for", x: 22, y: 30 },
                { text: "Reuse an existing patient instead of retyping", x: 82, y: 15 },
                { text: "Priority populations from the Australian context", x: 41, y: 70 },
                { text: "Save Draft on every step", x: 85, y: 97 },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-wizard-summary.webp",
              width: 1441,
              height: 1641,
              alt: "New Referral, step 5: a summary of patient details, the clinic and specialist the referral is directed to, treatment advice, present illness, past history, medications, an allergy marked Moderate, vital signs as chips, and an attached chest X-ray report.",
              label: "Verified · hi-fi, Jul 2025 · neutral logo, sample data",
              caption: "Step 5: the whole referral on one page before it is submitted.",
              annotations: [
                { text: "Who the referral is for, and where it goes", x: 50, y: 22 },
                { text: "History, medications and allergies", x: 50, y: 50 },
                { text: "Vitals as scannable chips", x: 66, y: 80 },
              ],
            },
          ],
        },
        {
          id: "preferences",
          label: "Decision 6",
          heading: "The brief's eligibility fields became preferences",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** The brief lists Workcover, TAC, DVA, bulk billing, telehealth and languages as optional profile details. As profile text, nobody would use them. **Decision.** They became a Preferences page: a yes or no for each patient type, a third option, At Discretion, for telehealth, and the languages spoken. **Trade-off.** Specialists have to set them before they are useful. **Benefit.** They are structured data the platform can match referrals against, rather than a paragraph on a profile. The matching rules themselves are not in the files, so I don't claim them.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-preferences.webp",
              width: 1440,
              height: 997,
              alt: "Specialist Preferences: Accepts Workcover, TAC, DVA and Bulk Bill patients each with Yes and No, Accepts telehealth consults with Yes, No and At Discretion, and a Languages Spoken dropdown. A Payment Settings tab beside it.",
              label: "Verified · hi-fi, Feb 2025 · neutral logo",
              caption: "Preferences: the brief's optional details as yes or no answers.",
              annotations: [
                { text: "One answer per patient type", x: 74, y: 25 },
                { text: "Telehealth allows At Discretion", x: 88, y: 50 },
                { text: "Languages spoken", x: 35, y: 61 },
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 05 */
    {
      id: "final",
      index: "05",
      label: "Final UI",
      sections: [
        {
          id: "screens",
          label: "Screens",
          heading: "The three portals",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The hi-fi file has about 90 screens across the three portals, including sign-up, profile, empty and expired states. A selection, with a neutral logo and sample data:",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/ref-referrer-list.webp",
              width: 1600,
              height: 820,
              alt: "Referrer's Referrals list with Pending decision, Accepted and Expired tabs, a patient-name filter open, and columns for specialist type, referral date, expiry, referral type marked Directed to or Open Referrals, allocated specialist and status.",
              label: "Verified · hi-fi, Feb 2025 · neutral logo, sample data",
              caption: "Referrer: every referral with its route, expiry and allocated specialist.",
              annotations: [
                { text: "Column filters on every field", x: 38, y: 32 },
                { text: "Route shown on each row", x: 75, y: 27 },
              ],
            },
            {
              type: "gallery",
              caption: "Verified · hi-fi · neutral logo, sample data.",
              items: [
                {
                  src: "/images/projects/ref-specialist-named.webp",
                  alt: "Specialist inbox on the Directed to tab, with a date filter open and extra accept and decline actions on each row.",
                  title: "Specialist: directed referrals",
                  label: "Feb 2025",
                },
                {
                  src: "/images/projects/ref-patient-active.webp",
                  alt: "Patient's Active Referrals: two referrals with referring doctor, dates, specialist type, route, allocated specialist and status Accepted or Pending.",
                  title: "Patient: active referrals",
                  label: "Feb 2025",
                },
                {
                  src: "/images/projects/ref-payments.webp",
                  alt: "Payment History table with specialist name, transaction ID and date, amount, payment method and a Successful, Pending or Failed status.",
                  title: "Payment history",
                  label: "Feb 2025",
                },
                {
                  src: "/images/projects/ref-v1-patient.webp",
                  alt: "February version of New Referral step 1 of 3: patient details with an Existing Patient toggle.",
                  title: "February: step 1 of 3",
                  label: "Earlier round",
                },
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 06 */
    {
      id: "reflection",
      index: "06",
      label: "Reflection",
      sections: [
        {
          id: "limits",
          label: "Limits",
          heading: "What this project didn't do",
          blocks: [
            {
              type: "challenges",
              items: [
                {
                  title: "The interviews were never run",
                  summary:
                    "The guide was ready, but design started from the client's brief. Every flow here is the brief plus my judgement, not what referrers or specialists told us.",
                },
                {
                  title: "No usability testing",
                  summary:
                    "The bid and query flows are the riskiest parts and were never put in front of a GP or specialist.",
                },
                {
                  title: "Placeholder text survived into hi-fi",
                  summary:
                    "Bids and queries still hold lorem ipsum. Realistic messages would have tested whether the layout holds a real clinical question.",
                },
                {
                  title: "Status relies on colour",
                  summary:
                    "Pending, Accepted and the route labels use coloured pills with small text. The text is there, but the contrast on yellow Pending pills needs checking.",
                },
              ],
            },
            {
              type: "clusters",
              caption: "Proposed next steps, not delivered work.",
              groups: [
                {
                  name: "Research",
                  items: ["Run the interview guide with five GPs and five specialists", "Test the bid flow: do referrers trust it?"],
                },
                {
                  name: "Product",
                  items: ["Reminders before an open referral expires", "Show why a specialist matches a referral", "Notify the patient when the route changes"],
                },
                {
                  name: "Quality",
                  items: ["Contrast check on every status pill", "Keyboard path through the six steps"],
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  closingNote: {
    heading: "The lesson I keep",
    body: "A brief can list every field and still leave out the hard part. Here the hard part was what happens between people: who waits, who answers, and what a referral does when nobody does. Designing the routes first made the screens easier.",
  },

  previousProject: {
    slug: "affirmative-assurance",
    title: "Hospital Affirmative Assurance System",
    line: "Moving hospital auditors from spreadsheets to one consistent workflow",
  },

  nextProject: {
    slug: "ai-agent-workflow",
    title: "Directing an AI agent to build and fix UI",
    line: "One real fix on this site, from bug report to live, with Claude Code",
  },

  published: "2026-12-18",
  updated: "2026-12-24",
  metadata: {
    title: "Healthcare Referral Platform: GP-to-specialist referral case study",
    description:
      "A Shenll project by Naveen Kumar for an Australian healthtech client: referrer, specialist and patient portals, open referrals with bids, and a six-step referral flow.",
  },
}
