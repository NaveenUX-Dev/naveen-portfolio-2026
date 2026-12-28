import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Source of truth (2026-12-04):
 * - Naveen: sole designer for the iOS and Android apps; "MG Living
 *   Solutions" may be named; names and details in the screens are sample
 *   data; the claim model (alerts go to every staff member on shift, whoever
 *   is nearest takes it) is his decision.
 * - Public store listings, read 2026-12-04: App Store id6670203733 (seller
 *   Medical Guardian, version 1.0.29, Oct 22) and Google Play com.mgliving
 *   (updated 21 Oct 2026). Feature statements (alert sources, escalation to
 *   the 24/7 monitoring center, alarm history, role-based access) come from
 *   those listings.
 * - Screens: the store screenshot sets in the "MG- Senior Living Mobile App"
 *   Figma file. The iPad set is not published: it carries names that are not
 *   sample data.
 *
 * Process chapter (2026-12-14): competitor rows come from the RCare Mobile,
 *   PalCare Mobile and Arial Mobile App Store listings, read that day; the
 *   lifecycle and screen map are redrawn from the shipped app's statuses
 *   (Open, In Progress, closed) and screens; the QA icons are from the
 *   Figma file's Design Draft page.
 *
 * Not published because none were supplied: research, usage or
 * response-time figures, timeline and team. The problem chapter frames the
 * design problem from how the product works; it does not claim how staff
 * worked before.
 */
export const mglivingCaseStudy: StoryCaseStudy = {
  slug: "mg-living-solutions",
  eyebrow: "MG Living Solutions · Mobile app",
  title: "Getting the nearest caregiver to a resident's alert",
  subtitle:
    "A staff app for senior-living communities, designed for iOS and Android and live on both stores.",
  intro: [
    "MGLiving is the staff app for MGLiving Solutions, an emergency-call system for senior-living communities. When a resident presses a pendant, pulls a cord or falls, nurses and caregivers get the alert on their phone: who needs help, where they are, and what happened.",
    "I was the sole designer for the iOS and Android apps. Both are live on the App Store and Google Play.",
  ],

  facts: [
    { label: "Role", value: "Sole product designer, iOS and Android" },
    { label: "Users", value: "Nurses, caregivers and community staff" },
    { label: "Platforms", value: "iOS and Android" },
    { label: "Status", value: "Live on the App Store and Google Play" },
    { label: "Tools", value: "Figma" },
  ],

  keyDecisions: {
    heading: "Three decisions that shaped the app",
    items: [
      {
        text: "Send every alert to everyone on shift, and let the nearest person take it.",
        target: "nearest-takes-it",
      },
      {
        text: "Put the resident's exact location in the alert.",
        target: "location-first",
      },
      {
        text: "Separate emergencies from requests at a glance.",
        target: "triage",
      },
    ],
  },

  groups: [
    {
      id: "problem",
      index: "01",
      label: "Problem",
      sections: [
        {
          id: "the-problem",
          label: "The problem",
          heading: "An alert is only as fast as the first person who sees it.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "A senior-living community can span several floors and buildings, and staff don't stay in one place during a shift. Residents can raise an alert in many ways: a help pendant, a pull cord, a wall button, a fall-detection sensor or a door sensor.",
                "That shapes the design problem. The alert has to reach staff wherever they are, tell them enough to act without looking anything up, and make it clear which calls are already being handled.",
              ],
            },
            {
              type: "callout",
              label: "Design question",
              text: "How might staff on the move see an alert, know where to go, and know whether someone is already handling it?",
            },
            {
              type: "figure",
              src: "/images/projects/mgliving-cover.webp",
              width: 1600,
              height: 1000,
              alt: "Three MGLiving iPhone screens. Home shows emergency alert counts for fall detection and emergency alerts, a non-emergency count for assistance requests, and recent notifications with Open and In Progress statuses. New Alert shows a resident's button-press alert with bed, room, floor and building, and On My Way and Unavailable to Assist actions. Event details show staff, resolution and status fields with Send to Monitoring Center and Update buttons. Sample data.",
              label: "App Store screenshots · sample data",
              caption:
                "Home, a new alert, and the event record: the path from alert to resolution.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "process",
      index: "02",
      label: "Process",
      sections: [
        {
          id: "method",
          label: "Method",
          heading: "How this chapter is built",
          blocks: [
            {
              type: "callout",
              label: "A note on method",
              text: "This chapter uses material that can be shown publicly: the shipped app, its store listings, the Figma files, and a comparison with how other staff-alert apps handle the same moment. Diagrams are redrawn from the shipped app, and the comparison was made from public App Store listings in December 2026.",
            },
          ],
        },
        {
          id: "landscape",
          label: "Landscape",
          heading: "How other staff-alert apps handle the same moment",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Every senior-living alert app has to answer the same question: who gets the alert, and how does everyone else know it's taken? The established apps mostly answer it with zones.",
              ],
            },
            {
              type: "table",
              caption: "Compared from each app's public App Store listing, December 2026.",
              columns: ["App", "Who gets the alert, and how it's taken"],
              rows: [
                [
                  "RCare Mobile",
                  "Goes to the caregivers responsible for answering. “I Got It” claims the call, everyone sees who claimed it, and the alarm stops.",
                ],
                [
                  "PalCare Mobile",
                  "Zones decide which caregivers get alerts from each wing, floor or apartment. Stages: Alert, Acknowledge, Arrive, Complete.",
                ],
                [
                  "Arial Mobile",
                  "Alarms follow each caregiver's assigned zone. Accepting tells coworkers who is responding; unanswered alarms escalate.",
                ],
                [
                  "MGLiving",
                  "Goes to everyone on shift. The nearest person taps On My Way; anyone who can't help taps Unavailable to Assist.",
                ],
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "MGLiving makes a different bet. Instead of deciding in advance who covers which floor, it lets the person who is actually closest take the alert. The cost is that every phone on shift sees every alert, the alert-fatigue risk that zones are built to manage. That trade-off is the heart of Decision 1.",
              ],
            },
          ],
        },
        {
          id: "lifecycle",
          label: "Alert lifecycle",
          heading: "Map the alert's life before drawing screens",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "An alert moves through three states, and every screen in the app exists to move it to the next one, or to show where it is.",
              ],
            },
            {
              type: "states",
              label: "Alert lifecycle, redrawn from the shipped app",
              states: [
                { name: "Open", exception: "Unavailable to Assist" },
                { name: "In Progress", exception: "Send to Monitoring Center" },
                { name: "Closed" },
              ],
              outcome: "A closed alert keeps its record in Alert History and Event History.",
              caption:
                "Staff who can't help say so instead of staying silent; staff who need outside help escalate to the 24/7 monitoring center.",
            },
            {
              type: "figure",
              src: "/images/projects/mgliving-information-architecture.webp",
              width: 1600,
              height: 852,
              alt: "Information architecture of the MGLiving staff app as a tree with five main screens. Home: emergency counts, assistance requests, recent notifications. New Alert: resident's location, On My Way, Unavailable to Assist. Alert History: alert totals and alert list. Event History: event details with staff, resolution, status and Monitoring Center. Residents: resident list, and resident details with location, emergency contact, assigned device and medical information.",
              label: "Drawn in FigJam from the shipped app",
              caption: "The app's main screens, the same on iOS and Android: urgency counts on Home, who and where on New Alert, every alert and its record in the histories, and each resident's details.",
              annotations: [],
            },
            {
              type: "figjam",
              title: "MGLiving UX Process & Alert-Claim Flow",
              caption:
                "FigJam mapping of the shift-wide alert broadcast, nearest-caregiver claim model, and monitoring center escalation.",
              phases: [
                {
                  phase: "Domain & Benchmark",
                  notes: [
                    "Reviewed senior-living alert apps (RCare, PalCare, Arial)",
                    "Identified delay risk when alerts route to one fixed assignee",
                    "Mapped physical movement across floors & buildings",
                  ],
                },
                {
                  phase: "Claim & Triage Model",
                  notes: [
                    "Broadcast alerts to all on-shift staff",
                    "Let nearest caregiver claim with one tap ('On My Way')",
                    "Separate Emergency vs Non-Emergency visually & by copy",
                  ],
                  accent: "cobalt",
                },
                {
                  phase: "IA & Wireframes",
                  notes: [
                    "5-screen flat IA: Home, New Alert, Alert/Event History, Residents",
                    "Put resident bed, room, floor & building at top of alert",
                    "Added 'Unavailable to Assist' & 24/7 Monitoring Center escalation",
                  ],
                },
                {
                  phase: "iOS & Android Delivery",
                  notes: [
                    "Designed unified iOS & Android flows in Figma",
                    "Created distinct QA app icon marks for test builds",
                    "Shipped live on App Store and Google Play",
                  ],
                },
              ],
              flowTitle: "Resident Alert to Caregiver Resolution Flow",
              flowNodes: [
                { label: "Resident triggers alert", kind: "start" },
                { label: "Broadcast to shift", kind: "step" },
                { label: "Nearest taps On My Way", kind: "decision", branch: "Unavailable? Stays open for others" },
                { label: "Escalate to 24/7 center?", kind: "decision", branch: "If needed: handoff logged" },
                { label: "Resolved & archived", kind: "end" },
              ],
            },
            {
              type: "wireframe",
              title: "Structural Wireframes — Alert Triage & Location Card",
              caption:
                "Low-fidelity wireframe hierarchy ensuring exact resident location and one-tap claim sit above secondary history.",
              frames: [
                {
                  name: "Home Triage Dashboard",
                  role: "Nurse / Caregiver",
                  zones: [
                    { label: "Urgency Counters", detail: "Emergency vs Non-Emergency active alert counts", span: "full" },
                    { label: "Active Alert List", detail: "Time elapsed, alert source (pendant/cord/fall), claim status", span: "full" },
                  ],
                },
                {
                  name: "New Alert Detail",
                  role: "Nearest Caregiver",
                  zones: [
                    { label: "Exact Location", detail: "Building → Floor → Room → Bed + Resident name", span: "full" },
                    { label: "Primary Action", detail: "On My Way (1-tap claim) + Unavailable to Assist", span: "full" },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "details",
          label: "Details",
          heading: "Small details: a test build you can't mistake for the live app",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I also designed the icon for the QA build, trying five placements for the QA mark so the test build is easy to tell apart from the live app on a phone's home screen.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/mgliving-qa-icons.webp",
              width: 1640,
              height: 360,
              alt: "Five versions of the MGLiving Solutions app icon on a purple-to-red gradient, each placing the QA mark differently: top right, below the wordmark, in a white badge at top left, above the wordmark, and at the bottom.",
              label: "Design exploration · Figma",
              caption: "Five placements for the QA mark on the test build's icon.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "decisions",
      index: "03",
      label: "Decisions",
      sections: [
        {
          id: "nearest-takes-it",
          label: "Decision 1",
          heading: "Send the alert to everyone on shift, and let the nearest person take it",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Several staff are on shift at the same time, and they move between floors and buildings. Tying an alert to one fixed person would mean waiting for someone who might be two buildings away. So every alert goes to all staff on shift, and whoever is nearest can take it.",
                "Taking it is one tap: **On My Way**. Someone who can't help says so with **Unavailable to Assist**, instead of leaving the alert unanswered. Each alert carries a status (Open, then In Progress), so staff can see which calls are already being handled.",
              ],
            },
            {
              type: "flow",
              label: "From alert to help",
              caption: "Whoever is closest responds; nobody waits for an assignment.",
              steps: [
                { text: "Resident raises an alert", actor: "Resident" },
                { text: "Every staff member on shift is notified", actor: "System" },
                { text: "The nearest staff member taps On My Way", actor: "Staff" },
                { text: "Staff record the resolution and status", actor: "Staff" },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/mgliving-claim.webp",
              width: 1224,
              height: 1244,
              alt: "Two MGLiving iPhone screens. New Alert: a resident's button-press alert with event time, bed, room, floor, building and staff name, an On My Way button and an Unavailable to Assist link. Event details: the alert summary above Staff, Resolution and Status dropdowns, with Send to Monitoring Center and Update buttons. Sample data.",
              label: "App Store screenshots · sample data",
              caption:
                "One tap to take the alert; the event record then captures who handled it and how it ended.",
              annotations: [],
            },
          ],
        },
        {
          id: "location-first",
          label: "Decision 2",
          heading: "Put the resident's exact location in the alert",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "In an emergency the first question is “where?”. Every alert shows the resident's bed, room, floor and building, with what triggered it and when, so staff can head straight there without opening a resident record.",
              ],
            },
            {
              type: "table",
              caption: "What each part of the alert answers",
              columns: ["In the alert", "The question it answers"],
              rows: [
                ["Resident and trigger (button press, fall detection)", "Who needs help, and how serious is it?"],
                ["Bed, room, floor and building", "Where do I go?"],
                ["Event time", "How long has this been waiting?"],
                ["Staff", "Who is already on it?"],
              ],
            },
          ],
        },
        {
          id: "triage",
          label: "Decision 3",
          heading: "Separate emergencies from requests at a glance",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Not every call is an emergency. Home splits **Emergency alerts** (fall detection, emergency button) from **Non-emergency alerts** (assistance needed), each with a live count, then lists recent notifications with their status. The red emergency count is the first thing a nurse sees.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/mgliving-triage.webp",
              width: 1224,
              height: 1244,
              alt: "Two MGLiving iPhone screens. Home: emergency alert counts for fall detection and emergency alerts, a non-emergency count for assistance-needed requests, and a recent notifications list with Open and In Progress statuses. Alert History: totals for alerts, open or in-progress alerts and closed alerts, above a list of alerts with type, time and status. Sample data.",
              label: "App Store screenshots · sample data",
              caption:
                "Home and Alert History: counts by urgency, then every alert with its type, time and status.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "loop",
      index: "04",
      label: "Closing the loop",
      sections: [
        {
          id: "every-alert-ends",
          label: "Closing the loop",
          heading: "Every alert ends with a record",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Taking an alert is the start, not the end. The event record captures which staff member handled it, the resolution and the status. **Send to Monitoring Center** escalates the event to the 24/7 monitoring center when staff need outside help, and Alert History and Event History keep the full record for review.",
              ],
            },
          ],
        },
        {
          id: "residents",
          label: "Residents",
          heading: "Residents and their devices",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Residents and Resident Management give staff the context around an alert: where each resident lives, their emergency contact, the device they wear (such as a standard pendant) and their medical information.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/mgliving-residents.webp",
              width: 1224,
              height: 1244,
              alt: "Two MGLiving iPhone screens. Residents: a list of residents, each with resident ID, bed, room, floor and building. Resident Management: one resident's details with location, emergency contact, assigned device such as a standard pendant, and medical information. Sample data.",
              label: "App Store screenshots · sample data",
              caption:
                "The resident list and a resident's record: location, emergency contact, device and medical information.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "platforms",
      index: "05",
      label: "Platforms",
      sections: [
        {
          id: "ios-and-android",
          label: "Platforms",
          heading: "One design for iOS and Android",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I designed both apps as one product: the same alert, the same actions and the same layout on iPhone and Android, so staff who switch devices, and communities that use both, don't have to relearn anything.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/mgliving-platforms.webp",
              width: 1242,
              height: 1244,
              alt: "Two MGLiving Android screens from the Google Play listing: Home with emergency and non-emergency alert counts and recent notifications, and a New Alert with the resident's location and an On My Way button. Sample data.",
              label: "Google Play screenshots · sample data",
              caption: "The Android app, matching the iPhone design screen for screen.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "outcome",
      index: "06",
      label: "Outcome",
      sections: [
        {
          id: "where-it-is-now",
          label: "Outcome",
          heading: "Where it is now",
          blocks: [
            {
              type: "table",
              caption: "Status of the app",
              columns: ["Area", "Outcome"],
              rows: [
                ["Status", "Live on the App Store and Google Play"],
                ["Maintenance", "Still being updated in October 2026 (version 1.0.29 on the App Store)"],
                ["Platforms", "iOS and Android, designed end to end by me as the sole designer"],
                ["Product", "Every alert shows who, where and what, and can be taken in one tap"],
              ],
            },
          ],
        },
        {
          id: "learned",
          label: "What I learned",
          heading: "What I learned",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "In emergency response, the interface's job is to remove questions: who needs help, where they are, and whether anyone is already going. Designing for staff who are walking between buildings, not sitting at a desk, decided what belonged on the first screen.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "What I'd measure next",
          heading: "What I'd measure next",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Time from alert to On My Way, and how often staff tap Unavailable to Assist, to check whether sending every alert to everyone on shift starts to cause alert fatigue as a community grows. If it does, zones could be an option on top of the nearest-person model. These are proposals, not shipped features.",
              ],
            },
          ],
        },
      ],
    },
  ],

  previousProject: {
    slug: "megathil",
    title: "Megathil",
    line: "Practise the interview before the interview",
  },

  nextProject: {
    slug: "affirmative-assurance",
    title: "Hospital Affirmative Assurance System",
    line: "Moving hospital auditors from spreadsheets to one consistent workflow",
  },

  published: "2026-12-04",
  updated: "2026-12-24",
  metadata: {
    title: "MG Living Solutions: emergency alert app case study",
    description:
      "How Naveen Kumar designed the MGLiving staff app for iOS and Android: senior-living alerts that show who needs help and where, taken by the nearest staff.",
  },
}
