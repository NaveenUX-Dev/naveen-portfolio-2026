import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Megathil: brand and product design case study.
 *
 * Sources, checked 24 December 2026:
 * - Naveen's Figma file "Megathil Mobile App": directions, logo work, user
 *   flow and final screens. The start date (7 March 2024) and the final logo
 *   date (22 June 2024) are written in that file.
 * - Google Play (India) and the App Store (India) for the store numbers, and
 *   the App Store version history for the September 2024 release.
 * - Contribution across the four products, confirmed by Naveen on
 *   27 September 2026.
 *
 * The information architecture, journey and product flow are drawn in FigJam:
 * "Megathil · Case Study IA, Journey & Product Flow" (key xcpiKw2DfZGO7tHuLyhGx3).
 *
 * Evidence rules:
 * - Store numbers carry their date. "1K+ downloads" is Google's own band, not
 *   a count of active users.
 * - No learning results, interviews, user testing or hiring outcomes are
 *   claimed. The Figma file holds no reason for choosing purple, so the page
 *   gives none.
 * - The client is not named. Portraits, sample names, QR codes and contact
 *   details are left out of every image.
 * - The Admin Panel and LMS are not in the Figma file, so they are described
 *   and not shown.
 */
export const megathilCaseStudy: StoryCaseStudy = {
  slug: "megathil",
  eyebrow: "Megathil",
  title: "Practise the interview before the interview",
  subtitle: "Designing the brand and the app that help final-year students prepare for campus interviews.",
  intro: [
    "Megathil teaches interview skills in short lessons. Students then answer out loud and get feedback from AI on how they spoke.",
  ],
  cover: {
    src: "/images/projects/megathil-cover.webp",
    alt: "The Megathil logo, a hummingbird wearing a graduation cap, beside three app screens: a home screen with lessons laid out as a path, a quiz that sorts outfits into appropriate and inappropriate, and a detailed analysis of a spoken answer.",
    label: "Product UI \u00b7 sample data",
  },

  factsHeading: "In short",
  facts: [
    {
      label: "Problem",
      value: "Students can read interview tips, but reading is not the same as answering out loud.",
    },
    {
      label: "My role",
      value: "Product designer. I led the brand design and worked on UX, UI and the design system.",
    },
    {
      label: "Key decision",
      value: "One path to follow, where each lesson opens the next.",
    },
    {
      label: "Timeline",
      value: "Started March 2024. On the App Store by September 2024.",
    },
    {
      label: "Proof",
      value: "1K+ downloads and 5.0 from 21 reviews on Google Play (24 December 2026).",
    },
    {
      label: "Status",
      value: "Live on Android, iPhone and the web. Learning results are not measured here.",
    },
  ],

  keyDecisions: {
    heading: "Three decisions that shaped it",
    items: [
      { text: "A path to follow, not a list of courses.", target: "path-not-list" },
      { text: "A wrong answer leads to another try.", target: "wrong-answers-teach" },
      { text: "Say it out loud, then see what to work on.", target: "practise-aloud" },
    ],
  },

  groups: [
    {
      id: "problem",
      index: "01",
      label: "The problem",
      sections: [
        {
          id: "first-interview",
          label: "The problem",
          heading: "The first interview is often the first practice.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Megathil is for final-year college students in India who are getting ready for campus interviews. What to wear, how to introduce yourself and how to handle a video call are all things you can read about.",
                "Speaking is harder to prepare for alone. You need to hear yourself answer, and someone has to tell you how it went. The app had to teach the basics and then get students talking.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "directions",
      index: "02",
      label: "Three directions",
      sections: [
        {
          id: "three-directions",
          label: "Early directions",
          heading: "I designed the app three ways first.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Each version covered the same main screens, from the first launch to the results. That made them easy to compare side by side.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/megathil-directions.webp",
              width: 1600,
              height: 1070,
              alt: "Three early home screens side by side. The first is a single column of coloured lesson cards. The second is a two-column grid of illustrated topic cards. The third has an In progress row above a list of topics.",
              label: "Early exploration",
              caption: "A list, a grid, and a home screen that starts with what is in progress.",
              annotations: [],
            },
            {
              type: "prose",
              paragraphs: [
                "The look changed a lot between them, but all three treated lessons as a catalogue. The student still had to choose where to begin. The final home screen answers that question for them.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "brand",
      index: "03",
      label: "The brand",
      sections: [
        {
          id: "creating-the-brand",
          label: "Creating the brand",
          heading: "From a letter M to a hummingbird in a graduation cap.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The logo had to feel empowering, professional and ready for work. I led the brand design alongside the app, so each idea could be tried on real screens.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/megathil-logo-steps.webp",
              width: 1600,
              height: 560,
              alt: "Three Megathil logos in order. First, a script letter M inside an open red diamond. Second, a navy graduate reaching for a red star. Third, the final hummingbird in violet, teal, lime and pink, wearing a graduation cap, with the tagline AI-powered career launchpad.",
              label: "Two earlier logos and the final one",
              caption: "The graduate carried the idea of study. The final bird keeps the cap and adds movement.",
              annotations: [],
            },
            {
              type: "prose",
              paragraphs: [
                "The final mark joins two pictures: a hummingbird and a graduation cap. The name is set in Amaranth, a typeface with soft curves that suit the wings. The final logo is dated 22 June 2024.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/megathil-logo-use.webp",
              width: 1600,
              height: 440,
              alt: "The final logo in three uses: the full logo with a navy name on white, the same logo with a white name on the app's purple header, and the hummingbird alone as an icon.",
              caption: "Full colour on white, a white name on purple, and the bird alone when space is small.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "path",
      index: "04",
      label: "One path",
      sections: [
        {
          id: "path-not-list",
          label: "Decision: a path, not a course list",
          heading: "The home screen shows where you are and what comes next.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Lessons sit on one path, grouped into units such as Interview readiness, Organisation and you, and Your resume. Finished lessons are green, the next one is yellow, and later units stay locked.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/megathil-path.webp",
              width: 1600,
              height: 1097,
              alt: "Three final Megathil screens. Home shows the Interview readiness unit with three lessons ticked, Tell me about yourself marked as next, and two locked units below. A Dress to impress lesson shows a tip about wearing a classic watch, with five progress squares on top. A quiz asks the student to sort a hairstyle into Appropriate or Inappropriate and replies Nicely done.",
              label: "Product UI \u00b7 sample data",
              caption: "From the path, into a short lesson, then a quiz on the same topic.",
              annotations: [
                { text: "One yellow step marks the next lesson.", x: 24.6, y: 40.3 },
                { text: "Squares show how much of the lesson is left.", x: 54.5, y: 21.2 },
                { text: "Sorting outfits checks the lesson without more reading.", x: 88.4, y: 71 },
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "The trade-off is freedom. Someone with an interview tomorrow may want one lesson from a locked unit, and a path makes that harder to reach.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "answers",
      index: "05",
      label: "Wrong answers",
      sections: [
        {
          id: "wrong-answers-teach",
          label: "Decision: wrong answers teach",
          heading: "\u201cNot quite yet\u201d comes with another try.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Quizzes have three replies, not two. A wrong answer and a partly right answer look different, and both lead to Try again. The student sees which choices were off before moving on.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/megathil-answers.webp",
              width: 1600,
              height: 1092,
              alt: "Three quiz screens from the Dress to impress lesson. A wrong choice is red with the message Not quite yet, you can do it, keep trying. A partly right answer shows three green choices and one red with You're almost there, try again. A right answer shows four green choices with There you go and a Continue button.",
              label: "Earlier teal version",
              caption: "Wrong, almost and right each have their own message and next step.",
              annotations: [],
            },
            {
              type: "prose",
              paragraphs: [
                "Each reply uses words and an icon as well as colour, so the result does not depend on telling red from green.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "practice",
      index: "06",
      label: "Practice",
      sections: [
        {
          id: "practise-aloud",
          label: "Decision: practise out loud",
          heading: "Record an answer, then see what to work on.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "\u201cTell me about yourself\u201d is a speaking exercise. The flow first asks for consent to use the recording. Then the student picks video or audio, records, and can retry before submitting.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/megathil-practice.webp",
              width: 1600,
              height: 1092,
              alt: "Three speaking practice screens. The first offers video, which also checks body language, or audio, which checks the voice only. The second asks whether to retry or submit a 45 second recording. The third is a detailed analysis with an overall score and separate results for fluency, emotion, speech rate, vocabulary and content relevance.",
              label: "Product UI \u00b7 sample data",
              caption: "Choose how to answer, check the recording, then read the feedback.",
              annotations: [],
            },
            {
              type: "prose",
              paragraphs: [
                "One score would not tell a student what to change. The analysis separates fluency, speech rate, vocabulary and content relevance, with an explanation and tips for each part.",
              ],
            },
          ],
        },
        {
          id: "mock-interviews-rewards",
          label: "Mock interviews and rewards",
          heading: "Practice with a person, paid for with gems.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "After practising alone, students can book a 30-minute mock interview. They choose an interviewer, a date and a time, and the interviewer\u2019s feedback appears in the app afterwards.",
                "In this design a booking costs gems. Students earn gems and points through lessons and quizzes, or buy gems in the app. Badges and a leaderboard by college and department sit alongside.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "beyond",
      index: "07",
      label: "Beyond the app",
      sections: [
        {
          id: "website-and-flyer",
          label: "Website and flyer",
          heading: "The same brand, off the phone.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I carried the brand to the website and a flyer. Both lead with the logo, the purple and real app screens, so what people see first matches what they download.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/megathil-flyer.webp",
              width: 1600,
              height: 1297,
              alt: "Top part of the Megathil flyer. A phone showing the lesson path sits on a purple curve, beside the logo and the line Unlock your careers with Megathil, your AI powered interview preparation app.",
              label: "Flyer, top part",
              caption: "The lesson path from the app is the main picture on the flyer.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "outcome",
      index: "08",
      label: "Outcome",
      sections: [
        {
          id: "outcome-reflection",
          label: "Outcome",
          heading: "It is live and people use it. The learning still needs proof.",
          blocks: [
            {
              type: "stats",
              caption: "Public store numbers, checked on 24 December 2026.",
              items: [
                {
                  value: "1K+",
                  label: "downloads on Google Play",
                  note: "Google shows a range, not an exact count. Downloads are not active users.",
                },
                {
                  value: "5.0",
                  label: "rating on Google Play",
                  note: "From 21 reviews.",
                },
                {
                  value: "4.3",
                  label: "rating on the App Store in India",
                  note: "From 6 ratings, so it is only an early signal.",
                },
                {
                  value: "1.7",
                  label: "latest iPhone version",
                  note: "Released in June 2026. Version 1.0 came out in September 2024.",
                },
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "These numbers show the app is out and still being updated. They do not show whether students interview better. I don\u2019t have data on lesson completion, repeat practice or job offers.",
                "The first thing I would check is whether a student\u2019s second recording improves on the first, and whether they can say what they changed.",
              ],
            },
          ],
        },
      ],
    },
  ],

  process: {
    label: "See the full process",
    description: "Information architecture, UX journey, product flow, one lesson screen by screen, and who did what.",
    sections: [
      {
        id: "information-architecture",
        label: "Information architecture",
        heading: "Four tabs, with the lesson path first.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Home holds the lessons, grouped into five units. Library, Leaderboard and Profile support them, so a student who only wants the next lesson never has to leave Home.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/megathil-information-architecture.webp",
            width: 1600,
            height: 1428,
            alt: "Information architecture of the Megathil app as a tree. Launching the app leads to login and profile, then four tabs. Home holds Interview readiness, Organisation and you, Your resume, and units 4 and 5, each with its lessons. Library holds videos and posts. Leaderboard ranks overall, by college and by department. Profile holds gems, activity, settings and invite friends. A note says mock interviews are a separate flow outside the four tabs.",
            label: "Drawn in FigJam",
            caption: "The structure of the app, taken from its own screens.",
            annotations: [],
          },
        ],
      },
      {
        id: "ux-journey",
        label: "UX journey",
        heading: "From first login to a better answer.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The journey has seven stages. For each one I set what the student needs beside what the app does. The needs are my design assumptions, because I have no student interviews to support them.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/megathil-journey.webp",
            width: 1600,
            height: 1266,
            alt: "Student journey in seven stages, each with a need and what the app does. Get started: log in with a mobile number and code. Find the next lesson: one path with the next step in yellow. Learn: small steps. Check: right, almost or not yet, with another try. Speak: consent, record, retry. Improve: separate results for fluency, speech rate, vocabulary and content relevance. Meet an interviewer: a 30-minute mock interview booked with gems.",
            label: "Drawn in FigJam",
            caption: "Each stage answers one need before the next begins.",
            annotations: [],
          },
        ],
      },
      {
        id: "product-flow",
        label: "Product flow",
        heading: "Four paths that all lead back to Home.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start runs once. Learn repeats for every lesson, Speak adds the recorded answer, and the mock interview brings in a person. The two dashed loops are where a student can try again.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/megathil-product-flow.webp",
            width: 1600,
            height: 1248,
            alt: "Product flow in four rows. Start: splash, intro screens, mobile number, one-time code, basic profile, optional referral code, Home path. Learn: open a lesson, read short steps, answer a question, try again if wrong, lesson complete, timed quiz, result and review. Speak: consent, video or audio, record, record again if not happy, processing, level complete, detailed analysis. Meet a person: choose an interviewer, read their profile, pick a time, pay with gems, booking confirmed, 30-minute interview, read the feedback.",
            label: "Drawn in FigJam",
            caption: "The full product flow, from first launch to interviewer feedback.",
            annotations: [],
          },
        ],
      },
      {
        id: "lesson-flow",
        label: "Lesson flow",
        heading: "One lesson, mapped to the last screen.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Dress to impress has three versions: all, male and female. The flow maps every screen for each one, including wrong answers, the timed quiz and the result summary.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/megathil-lesson-flow.webp",
            width: 2400,
            height: 1484,
            alt: "User flow for the Dress to impress lesson in three rows: all, male and female. Each row runs from choosing a guide, through lesson steps and questions with right and wrong states, to lesson complete, a timed sorting quiz, the quiz result and a result summary.",
            label: "From the design file",
            caption: "Three versions of one lesson, connected screen by screen.",
            annotations: [],
          },
        ],
      },
      {
        id: "team-and-role",
        label: "Team and role",
        heading: "Four products, one wider team.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Megathil is four connected products: the mobile app, the website, an Admin Panel and an LMS for managing lessons. I worked across all four. This page shows the app and the brand.",
            ],
          },
          {
            type: "table",
            caption: "My part in the work.",
            columns: ["Area", "What I did"],
            rows: [
              ["Brand", "Led the logo, colour and type, and their use on the app, website and flyer"],
              ["Product and UX", "Requirement analysis, structure, user flows, wireframes and interaction design"],
              ["UI and design system", "Visual design, components, type and colour tokens, and prototypes"],
              ["AI and backend", "Worked with both teams on how the AI features behave in the product"],
            ],
          },
          {
            type: "prose",
            paragraphs: [
              "Shenll\u2019s wider team handled development, testing and release.",
            ],
          },
        ],
      },
    ],
  },

  previousProject: {
    slug: "dopamint",
    title: "Dopamint",
    line: "Making AI-led crypto actions reviewable before anything moves",
  },

  nextProject: {
    slug: "mg-living-solutions",
    title: "MG Living Solutions",
    line: "Getting the nearest caregiver to a resident's alert",
  },

  published: "2026-10-08",
  updated: "2026-12-24",
  metadata: {
    title: "Megathil: interview practice app case study",
    description:
      "How Naveen Kumar designed the brand and app for Megathil, which helps final-year students practise campus interviews. Live on Android and iPhone.",
  },
}
