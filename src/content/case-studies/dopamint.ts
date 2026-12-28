import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Dopamint: product design and frontend engineering case study.
 *
 * Source: "Dopamint_Storytelling_Case_Study.docx" (Naveen, 2026-12), sections
 * 01–13. The guidance sections (screenshot plan, caption template, publishing
 * checklist, appendix) are not published.
 *
 * Evidence rules carried over from the document:
 * - No user interviews, usability results, launch metrics or completed QA are
 *   claimed. Discovery and validation are presented as an approach and a plan.
 * - The JSON-driven chat and the Qwen3 / OpenRouter context are project
 *   context; typed contracts, validation and status reconciliation are
 *   presented as the design direction, not as shipped guarantees.
 *
 * Shape (2026-12): a short story first, then the longer process behind the
 * "full process" disclosure. The "one way to add funds" and "card remembers"
 * decisions come from Naveen's own commits in the product repo (2026-09-19).
 *
 * Images still to add, when Naveen has them: research board, JSON to rendered
 * card, design tokens, before/after of one screen, one AI prompt example, a
 * code diff with its result, Figma next to browser, desktop next to mobile,
 * validation output, and pending / success / failure / unknown screens.
 *
 * Diagrams (complexity map, information architecture, journey map, status
 * states, structural wireframe) are drawn in FigJam:
 * "Dopamint · Case Study IA, Journeys & Wireframes" (key sblnsBzclQAN8sWIHo81LY).
 * The information architecture follows the product's real primary navigation.
 *
 * The interactive deposit-recovery demo is kept from the earlier version.
 */
export const dopamintCaseStudy: StoryCaseStudy = {
  slug: "dopamint",
  eyebrow: "Dopamint",
  title: "Check what the AI will do before any money moves",
  subtitle: "Designing and building an AI chat that can swap crypto, without taking the decision away from you.",
  intro: [
    "Dopamint is an AI-powered Web3 product. You can ask about a coin, check your portfolio or swap tokens, all from one chat.",
  ],
  cover: {
    src: "/images/projects/dopamint-dashboard.webp",
    alt: "Dopamint home screen titled Ask Dope, greeting wallet 0x123…cdef. A large composer asks anything about crypto and financial markets, with starter chips for Swap Tokens, Explore Crypto and My Portfolio. Below are reward cards for XP points, daily streak, referral earnings and leaderboard rank, and a Refer and earn banner. A left sidebar lists pinned and recent chats.",
    label: "Product UI \u00b7 sample data",
  },

  factsHeading: "In short",
  facts: [
    {
      label: "Problem",
      value: "In a chat, a simple question and a swap with real money can look the same.",
    },
    {
      label: "My role",
      value: "Product designer and frontend developer, from product framing to Next.js.",
    },
    {
      label: "Key decision",
      value: "The AI can suggest a swap, but you approve it on a card that shows every detail.",
    },
    {
      label: "Hardest call",
      value: "Removing a second way to add funds, because it added a choice and showed raw errors.",
    },
    {
      label: "Proof",
      value: "Working product screens, shown here with sample data.",
    },
    {
      label: "Status",
      value: "In development. No usage numbers or user testing yet.",
    },
  ],

  keyDecisions: {
    heading: "Three decisions that shaped it",
    items: [
      { text: "You ask in words, but approve on a card.", target: "intent-to-action" },
      { text: "One way to add funds, not two.", target: "one-way-to-add-funds" },
      { text: "The AI picks the card. The app draws it.", target: "ai-picks-the-card" },
    ],
  },

  groups: [
    {
      id: "problem",
      index: "01",
      label: "The problem",
      sections: [
        {
          id: "chat-hides-risk",
          label: "The problem",
          heading: "A friendly reply can hide a serious decision.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Asking about a price and swapping your money can look the same in a chat. One is a question. The other is hard to undo.",
                "If the wallet, network and fees sit inside a paragraph of text, the chat feels simple but the decision gets harder to check. So I stopped asking how to make the chat more engaging, and asked how to make each step easy to check.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "review-first",
      index: "02",
      label: "Review first",
      sections: [
        {
          id: "intent-to-action",
          label: "Decision: review before anything moves",
          heading: "You ask in words. You approve on a card.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The assistant can understand \u201cSwap 100 USDC to ETH\u201d, but in this flow it can\u2019t act on that sentence alone. It replies with a card that shows exactly what will move, and waits for Confirm or Cancel.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/dopamint-chat-swap.webp",
              width: 1640,
              height: 1283,
              alt: "Dopamint chat. The user writes Swap 100 USDC to ETH. The reply is a Swap Confirmation card on Base: from 100 USDC to about 0.02865 ETH, worth about $99.70. Below are the wallet 0x1234…cdef, route (best price via Relay), estimated time of 6 seconds, rate, protocol fee of $0.01, app fee of $0.30 (0.3%) and estimated value, with Cancel and Confirm swap buttons.",
              label: "Product UI · sample data",
              caption:
                "The preview turns a conversational suggestion into something the user can inspect before deciding.",
              annotations: [
                {
                  text: "From and to amounts, with each network, show exactly what will move.",
                  x: 33,
                  y: 35.2,
                },
                {
                  text: "Wallet, route, timing, rate and fees explain the transaction context.",
                  x: 33,
                  y: 72.8,
                },
                {
                  text: "Explicit confirmation separates requesting information from authorising action.",
                  x: 55.5,
                  y: 94.9,
                },
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "The card also remembers. In an early version, scrolling back to an old swap still showed live buttons. I changed it so that after one click the buttons go away and the card says what you chose.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "one-way",
      index: "03",
      label: "One way forward",
      sections: [
        {
          id: "one-way-to-add-funds",
          label: "Decision: one way to add funds",
          heading: "I removed a feature so people could finish.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "When a wallet was short, the card first offered two ways to add money. One could move funds over from another network. It sounded helpful, but it relied on an experimental service, and raw error codes were showing up on the card.",
                "I removed it and kept a single Deposit button. The trade-off is real: people with funds on another network lost a shortcut.",
              ],
            },
            {
              type: "compare",
              caption: "Adding funds from the \u201cnot enough USDC\u201d card, before and after.",
              sides: [
                {
                  label: "First version: two ways",
                  steps: [
                    "Not enough USDC",
                    "Choose: move it from another network, or show my address",
                    "Finish in the wallet provider\u2019s window, or send it yourself",
                  ],
                  note: "More flexible, but it asks for a network decision in the middle of a swap.",
                },
                {
                  label: "What I kept: one way",
                  steps: [
                    "Not enough USDC",
                    "Deposit USDC",
                    "Scan the code or use the address shown",
                  ],
                  note: "One button, one next step, and the swap stays in view.",
                },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/dopamint-chat-insufficient.webp",
              width: 1640,
              height: 990,
              alt: "Dopamint chat. The user writes Swap 500 USDC to ETH. The reply says they have 250 USDC on Base but the swap needs 500 USDC, and to deposit at least 250 more or try a smaller amount. Below is a card: the wallet doesn't have enough USDC on Base for this swap, top it up and reply to recheck. It shows You have 250 USDC, This swap needs 500 USDC, Deposit at least 250 USDC, and a Deposit USDC button.",
              label: "Product UI · sample data",
              caption:
                "In the product, the shortfall keeps the swap in view and leads to one specific next step.",
              annotations: [],
            },
            {
              type: "prose",
              paragraphs: [
                "The demo below shows the full recovery path I designed around that rule. Success appears only once the money has arrived, and you review a new quote before the swap.",
              ],
            },
            {
              type: "recovery-demo",
              demo: {
                label: "Interactive concept · example values",
                controlLabel: "Explore the flow",
                states: [
                  {
                    id: "short",
                    tab: "Not enough USDC",
                    title: "You need 80 more USDC.",
                    tone: "warning",
                    rows: [
                      { label: "Required", value: "100 USDC" },
                      { label: "Available", value: "20 USDC" },
                      { label: "Network", value: "Base" },
                    ],
                    advance: { label: "Deposit USDC", to: "waiting" },
                    caption:
                      "Explain the shortfall and offer a relevant next action.",
                  },
                  {
                    id: "waiting",
                    tab: "Waiting",
                    title: "Waiting for your deposit.",
                    tone: "pending",
                    rows: [
                      { label: "Token", value: "USDC" },
                      { label: "Network", value: "Base" },
                    ],
                    qrPlaceholder: "Demo",
                    caption: "A scan is not proof that funds arrived.",
                  },
                  {
                    id: "received",
                    tab: "Received",
                    title: "80 USDC received.",
                    tone: "success",
                    rows: [{ label: "Updated balance", value: "100 USDC" }],
                    advance: { label: "Review swap", to: "review" },
                    caption: "Show success only after trusted confirmation.",
                  },
                  {
                    id: "review",
                    tab: "Review again",
                    title: "Review your updated quote.",
                    tone: "review",
                    rows: [
                      { label: "You send", value: "100 USDC" },
                      {
                        label: "You receive",
                        value: "Estimated 0.04 ETH (example)",
                      },
                      { label: "Network", value: "Base" },
                    ],
                    demoOnly: {
                      actions: ["Cancel", "Confirm swap"],
                      note: "Demo only. This example never sends a transaction.",
                    },
                    caption: "A fresh review preserves the user\u2019s decision.",
                  },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "ai-as-interface",
      index: "04",
      label: "AI as interface",
      sections: [
        {
          id: "ai-picks-the-card",
          label: "Decision: the AI picks the card, the app draws it",
          heading: "The AI picks the card. The app draws it.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Letting the AI design its own screens would be flexible, but the same question could look different every time. That\u2019s a poor fit for money.",
                "So the AI chooses from a fixed set of cards, such as a chart or a swap review. The app controls how each one looks and behaves.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/dopamint-chat-market.webp",
              width: 1640,
              height: 1190,
              alt: "Dopamint chat answer to How has ETH done this week. A collapsible Thought about this panel holds the model's reasoning. The answer says ETH is up 5.1% this week, from $3,312 on Nov 30 to $3,480 today, with the weekly range, last 24 hours and the user's 0.0718 ETH exposure. Below is a 7-day ETH price chart card with a View data toggle and the line Source: CoinGecko, as of Dec 7, 3:00 PM.",
              label: "Product UI · sample data",
              caption:
                "A market answer as a chart card: the model\u2019s reasoning stays in its own panel, and the data names its source and time.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "ai-risks",
      index: "05",
      label: "AI risks",
      sections: [
        {
          id: "when-ai-gets-it-wrong",
          label: "When the AI could get it wrong",
          heading: "When the AI could get it wrong",
          blocks: [
            {
              type: "table",
              caption: "AI risks and how the design handles them",
              columns: ["Risk", "What the design does"],
              rows: [
                [
                  "Misread request",
                  "It asks one question when something is missing, and the card shows its reading before you approve.",
                ],
                [
                  "Made-up number",
                  "Market cards name their data source and the time.",
                ],
                [
                  "Old card used twice",
                  "The buttons go away after one click, and the card shows your choice.",
                ],
                [
                  "\u201cDone\u201d said too early",
                  "My rule: status comes from the service that runs the swap, never from the AI\u2019s words. The screens for unknown results are still a proposal.",
                ],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "build",
      index: "06",
      label: "Building it",
      sections: [
        {
          id: "working-frontend",
          label: "Building the frontend",
          heading: "I built what I designed.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I designed in Figma and worked on the frontend in Next.js and React, including the swap and deposit cards above. That is also where I fixed the live buttons on old cards, a problem a static mockup doesn\u2019t show.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "outcome",
      index: "07",
      label: "Outcome",
      sections: [
        {
          id: "outcome-reflection",
          label: "Outcome",
          heading: "What I can show, and what I can\u2019t yet.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The screens on this page are the product, shown with sample data. Dopamint is still in development, so I have no usage numbers, and I haven\u2019t tested it with users.",
                "The first thing I would test is whether people can say what will happen before they press Confirm.",
              ],
            },
            { type: "subheading", text: "What I learned" },
            {
              type: "list",
              items: [
                "Chat is not automatically simpler. Decisions need structure.",
                "The line between a suggestion and an action must be easy to see.",
                "Removing an option can help more than explaining it.",
                "Designing and building together shows you the states a mockup hides.",
              ],
            },
          ],
        },
      ],
    },
  ],

  process: {
    label: "See the full process",
    description:
      "Principles, discovery plan, information architecture, intent map, journey map, product flow, wireframe, AI behaviour spec, visual system, AI evals plan and validation plan.",
    sections: [
      {
        id: "complexity-to-solve",
        label: "The complexity I needed to solve",
        heading:
          "Not every message carries the same risk, so not every message should look like chat.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The product brought several mental models into one experience. Users might be asking a question, reviewing data, choosing an agent, connecting a wallet or preparing a trade. Those activities do not carry the same level of risk, and they should not all look like ordinary chat messages.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-complexity-map.webp",
            width: 1600,
            height: 1414,
            alt: "Diagram titled From intent to outcome: where complexity appears. Seven workflow steps run top to bottom: user intent, wallet and asset context, AI interpretation, review, approval, execution and status. Five steps point to a red risk box and a green design response. Context: which wallet, asset, account or network is meant; keep account context visible and name the data source. Ambiguity: a plain-language request may leave out an asset, amount or preference; ask one focused question instead of guessing. Trust: a generated answer is not verified financial or blockchain data; separate interpretation from trusted data. Control: asking a question is not intending to approve; show a structured preview and require explicit approval. State: submitted, pending, confirmed and failed differ; show the authoritative status and a next step.",
            label: "Drawn in FigJam · working hypothesis",
            caption:
              "The challenge was connecting conversational intent to real Web3 context and action states.",
            annotations: [],
          },
          {
            type: "callout",
            label: "The question that changed",
            text: "From \u201cHow can I make the chat more engaging?\u201d to \u201cHow can I make each step understandable, inspectable and recoverable?\u201d",
          },
        ],
      },
      {
        id: "problem-framed",
        label: "The problem I framed",
        heading: "A product hypothesis, and six principles to design by.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "I treated the problem as a product hypothesis rather than a proven research finding. The likely friction points came from the workflow itself: multiple systems, technical concepts, uncertain states and the need to decide with confidence. They still need to be tested with target users before they can be called validated pain points.",
            ],
          },
          { type: "subheading", text: "The principles that guided the experience" },
          {
            type: "list",
            items: [
              "Clarify before assuming. If a request is incomplete or ambiguous, ask one useful question.",
              "Show context before action. Make the relevant wallet, network, asset and parameters visible.",
              "Separate generated language from verified data. A model response should not become the source of truth for execution.",
              "Preview before commitment. Let users inspect the exact action and its important details.",
              "Keep the user in control. Approval, rejection and editing should be explicit.",
              "Be honest about status. Pending is not success, unknown is not failure, and nothing implies completion without verification.",
            ],
          },
        ],
      },
      {
        id: "discovery-approach",
        label: "Discovery and design decisions",
        heading: "A discovery approach, not a completed research study.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The project record includes a competitor shortlist and a set of research questions, but no interview transcripts or usability-study report. So this is the discovery approach and how it informs the design, not research results.",
            ],
          },
          {
            type: "table",
            caption: "What I needed to understand, and how it shapes the design",
            columns: ["Question", "How I'd check it · what it informs"],
            rows: [
              [
                "How people complete Web3 tasks today",
                "Walk through portfolio review, wallet connection and transaction preparation · map real steps, workarounds and hesitation.",
              ],
              [
                "What users expect an agent to do",
                "Ask where people want automation and where they expect confirmation · define delegation and approval boundaries.",
              ],
              [
                "What information supports trust",
                "Check which details people need before acting: account, network, asset, fee, destination, status · prioritise decision-critical information.",
              ],
              [
                "How users recover from problems",
                "Explore pending, failed, rejected, disconnected and unknown outcomes · design useful recovery states, not generic errors.",
              ],
              [
                "How other products communicate complex actions",
                "Review conversational AI, wallet and trading patterns · borrow conventions only when they fit Dopamint.",
              ],
            ],
          },
          {
            type: "prose",
            paragraphs: [
              "References in the project included Minara AI, ChatGPT Apps and other tool-based assistants, Vercel AI SDK, assistant-ui, Coinbase, Hyperliquid, Aster and Privy. They are research references, not a completed comparison.",
            ],
          },
        ],
      },
      {
        id: "information-architecture",
        label: "Turning the product into a clearer structure",
        heading:
          "Navigation for finding things; a workspace for the task in hand.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Dopamint spans several related activities: conversation, agents, wallet context, portfolio information, and trading or payment workflows. The structure has to tell people where they are and what kind of task they are doing, while keeping a consistent sense of account context.",
              "The direction was compact and task-focused. Navigation makes major destinations discoverable, the working area prioritises the current task, and secondary details appear when they help a decision rather than compete with it.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-information-architecture.webp",
            width: 1600,
            height: 872,
            alt: "Information architecture of Dopamint as a tree. Opening Dopamint leads to the account, wallet and credits, which stay available in every area. Six groups follow. Workspace: AI chat dashboard, Institution, Paper Trading. Trade: Hyperliquid, Coinbase, Aster, Lighter Binary Options. AI Messaging: iMessage, WhatsApp, Telegram. Ecosystem: x402 Marketplace, Agent Tools, Webhooks. Rewards: Leaderboard, Refer and Earn, Points and XP, Spin and Earn. Account: Subscription, Buy Credits, Portfolio, Settings. Paper Trading, Aster, Lighter, WhatsApp, Telegram, Webhooks and all Rewards items are dashed: behind a feature flag or marked Soon.",
            label: "Drawn in FigJam · current navigation",
            caption: "The current structure, taken from the product\u2019s primary navigation. Account context stays constant while the workspace changes with the task.",
            annotations: [],
          },
        ],
      },
      {
        id: "intent-map",
        label: "Intent map",
        heading: "Start from what people want, not from screens.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In a chat, people don\u2019t move through fixed screens. They say what they want done. So this map starts from the request, then shows what the AI does, which apps and data it uses, and where the person decides.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-intent-map.webp",
            width: 1600,
            height: 904,
            alt: "Intent map for the Dopamint AI chat with four intents. Know how a coin is doing: the user types How has ETH done this week, the AI picks a chart card, it uses CoinGecko prices and the user's ETH balance, no approval is needed, and the card shows its source and time. Swap one coin for another: Swap 100 USDC to ETH, the AI fills a review card with amounts, route and fees, using the wallet, Relay and the Base network; the user presses Confirm or Cancel, and the AI asks one question if a detail is missing. Split money into two coins: Swap 200 USDC into ETH and cbBTC, half each, becomes two swaps on one card, confirmed once; all go through or none do. Swap more than the wallet has: Swap 500 USDC to ETH, the AI shows what is short; the user deposits more or tries a smaller amount, and nothing moves meanwhile.",
            label: "Drawn in FigJam \u00b7 requests from the product screens",
            caption:
              "Four requests shown on this page, mapped from intent to decision. Only the first needs no approval, because nothing moves.",
            annotations: [],
          },
        ],
      },
      {
        id: "process-journey",
        label: "Journey and wireframe",
        heading: "Each step has its own place.",
        blocks: [
          {
            type: "figure",
            src: "/images/projects/dopamint-journey-map.webp",
            width: 1600,
            height: 818,
            alt: "Journey map titled From intent to controlled action, with six steps, what the user needs and what the interface shows. 1 Express intent: a natural way to describe the task; the request was received and nothing has run. 2 Interpret: confidence that the assistant understood; a short reading of the request and one question if something is missing. 3 Verify context: the right account and market data; wallet, network, asset and data source. 4 Preview: a chance to check the exact details; asset, side, amount, order type, wallet, network and costs. 5 Approve or reject: control over whether it goes ahead; clear Approve, Edit and Reject choices, with a dashed Edit loop back to step 4. A red dashed line follows: nothing runs until the user approves. 6 Track outcome: the truth about what happened; pending, confirmed, failed or unknown, with a next step.",
            label: "Drawn in FigJam",
            caption: "I separated interpretation, review, approval and execution so conversational convenience would not remove user control.",
            annotations: [],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-wireframe.webp",
            width: 1600,
            height: 1180,
            alt: "Low-fidelity structural wireframe of the chat workspace. A left rail holds primary navigation and saved conversations. A top bar shows account context: signed-in account, connected wallet, network and credits (3). In the thread, a user message states intent in plain language (1) and an assistant interpretation reads the request back with clarification chips (2). An action preview card lists asset, side, amount, order type, wallet, network, estimated cost and data source (4), with Reject, Edit and Approve buttons (5). Beside it sit a dashed tool-selected structured card and a status panel for pending, confirmed, failed or unknown with a reference (6). A composer runs along the bottom.",
            label: "Drawn in FigJam · structural wireframe",
            caption:
              "Structure before style: numbers match the journey steps, so each decision point has a fixed place in the workspace.",
            annotations: [],
          },
        ],
      },
      {
        id: "product-flow",
        label: "Product flow",
        heading: "Asking is quick. Moving money has more stops.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "A market question goes straight to an answer. A swap stops for a balance check, a review card and a confirmation.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-product-flow.webp",
            width: 1600,
            height: 924,
            alt: "Product flow of Dopamint in four rows. Ask: ask a market question, AI reads the request, if unclear it asks one question, AI picks a card, app draws the card, answer with source and time. Swap: ask to swap, AI reads the request, enough balance or go to Add funds, review card, confirm or cancel with the choice kept on the card, swap submitted. Add funds, marked concept: not enough USDC, press Deposit USDC, scan the code or use the address, funds received or keep waiting, review a new quote, confirm or cancel. Track result, marked proposed: submitted, pending, result known or check with the service first, confirmed or failed, show the result and next step.",
            label: "Drawn in FigJam",
            caption: "Yellow starts a flow, purple is a decision, green is the result. Add funds is a concept and Track result is a proposal.",
            annotations: [],
          },
        ],
      },
      {
        id: "process-status",
        label: "Action status",
        heading: "Pending is not success, and unknown is not failure.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "A submitted action is not a confirmed result, and the interface should never suggest that it is.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-status-states.webp",
            width: 1600,
            height: 862,
            alt: "State model titled Action status: what the interface is allowed to claim. Approved leads to Submitted, then Pending. Pending branches to Confirmed (show the result with a reference), Failed (explain why, then offer Edit or a new preview) and a dashed Unknown. Unknown leads to Reconcile first: check the execution service, then resolve to Confirmed or Failed before offering a retry. A note reads: Pending is not success; copy never says done until the service confirms it.",
            label: "Drawn in FigJam · proposed target state",
            caption:
              "Status comes from the trusted execution service. Unknown outcomes are reconciled before a retry is offered.",
            annotations: [],
          },
        ],
      },
      {
        id: "behaviour-spec",
        label: "AI behaviour spec",
        heading: "How the AI should act, and when it should say it doesn\u2019t know.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Screens show where things go. They don\u2019t say how the AI should behave when a request is unclear, or when it has no answer. This draft writes that down for six common situations.",
              "It covers the chat, where a swap always waits for Confirm. Automations work differently: the user gives permission once, in advance, so they need their own rules.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-behaviour-spec.webp",
            width: 1600,
            height: 1058,
            alt: "Draft AI behaviour spec for Dopamint chat with six situations, what the AI does, what it could say and what it never does. The request is clear: it shows its reading on a card and waits; it never runs a swap from a chat message alone. A detail is missing: it asks one short question; it never guesses the amount, coin or network. It does not know: it says so, then offers what it can check; it never makes up a number or a reason. The user asks what to buy: it shares facts and leaves the choice to the user; it never promises a profit or decides for the user. The result is not in yet: it repeats only what the service reports; it never says done before the service confirms. Something goes wrong: it explains it in plain words with one next step; it never shows a raw error code.",
            label: "Drawn in FigJam \u00b7 draft",
            caption:
              "The quoted lines are examples I wrote to set the tone. They are not copied from the live product.",
            annotations: [],
          },
        ],
      },
      {
        id: "process-cards",
        label: "More card patterns",
        heading: "Two patterns keep AI replies predictable.",
        blocks: [
          {
            type: "table",
            caption: "Two patterns for structured AI responses",
            columns: ["Pattern", "How it works · when it helps"],
            rows: [
              [
                "Tool-selected ready-made cards",
                "The orchestration layer chooses a known component type and the frontend renders a validated data contract · for predictable information such as a token overview, comparison table, allocation chart or news list.",
              ],
              [
                "Pause \u2192 ask \u2192 resume",
                "The assistant pauses when it needs a choice or confirmation, presents clear options, then continues after the user responds · when a request is ambiguous, a preference is missing or a consequential step needs approval.",
              ],
            ],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-chat-bundle.webp",
            width: 1640,
            height: 1010,
            alt: "Dopamint chat. The user writes Swap 200 USDC into ETH and cbBTC, half each. The reply explains it split 200 USDC into two swaps on Base sent as one transaction, followed by a card titled 2 swaps in one transaction: 100 USDC to about 0.02865 ETH and 100 USDC to about 0.001025 cbBTC, an estimated value received of about $199.38, and Cancel and Confirm 2 swaps buttons. The card says all swaps go through together, or none do.",
            label: "Product UI · sample data",
            caption:
              "A multi-step request becomes one reviewable card: all swaps go through together, or none do.",
            annotations: [],
          },
          {
            type: "callout",
            label: "Maturity",
            text: "The JSON-driven chat and the Qwen3 / OpenRouter context are part of the project. A typed component contract, strict validation, versioning and server-side permission enforcement are the recommended direction, not claims of what is implemented.",
          },
        ],
      },
      {
        id: "clarity-over-decoration",
        label: "The visual system",
        heading: "Clarity over decoration.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The direction was a premium Web3 / fintech interface: dark charcoal surfaces, restrained emerald and mint accents, compact layouts and a clear type hierarchy. The goal was for information to feel organised and dependable rather than futuristic or noisy.",
            ],
          },
          {
            type: "list",
            items: [
              "Use contrast and spacing to separate primary actions from supporting information.",
              "Keep financial and account details readable at the point of decision.",
              "Use compact groupings or bento layouts only when they improve scanning.",
              "Avoid excessive neon gradients, glassmorphism and gaming-style decoration.",
              "Keep buttons, hover and focus states, radii and spacing consistent across surfaces.",
              "Preserve the task hierarchy on smaller screens instead of shrinking the desktop layout.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-wallet-dark.webp",
            width: 1600,
            height: 1000,
            alt: "The Dopamint Portfolio page in the dark theme: the same balance panel, funds breakdown, holdings table and activity list as the light theme, on a near-black background with green accents.",
            label: "Product UI · sample data",
            caption:
              "The same tokens drive the light and dark themes, so screens don\u2019t need redrawing.",
            annotations: [],
          },
        ],
      },
      {
        id: "same-thinking",
        label: "Applying the same thinking across the product",
        heading: "Each surface answers its own question.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The same principles extend beyond the main chat journey. Each surface answers a different question while the product stays coherent.",
            ],
          },
          {
            type: "table",
            caption: "Surfaces and the question each one answers",
            columns: ["Surface", "Question the design should answer"],
            rows: [
              [
                "Agent management",
                "What can this agent do, what access does it have and what has it done?",
              ],
              ["Wallet details", "Which wallet and network are active?"],
              [
                "Portfolio / overview",
                "What is happening with my account, and how current is this information?",
              ],
              [
                "Settings / preferences",
                "Where can I manage account, appearance and session preferences?",
              ],
              [
                "Rewards / social tasks",
                "What task can I complete, what is its state and what happens after completion?",
              ],
            ],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-wallet.webp",
            width: 1600,
            height: 1000,
            alt: "Dopamint Portfolio page, marked as an embedded wallet managed by Privy. A green panel shows wallet 0x1234…cdef on Base and a total net balance of $649.43. A Where your funds sit panel splits it into USDC $250.00, ETH $249.86 and cbBTC $149.57. A holdings table lists each asset's balance, price, value and share, and an Activity list starts with a Dec 5 swap of 150 USDC to 0.001538 cbBTC, marked Completed.",
            label: "Product UI · sample data",
            caption:
              "The same emphasis on context, hierarchy and clear state carries into the portfolio.",
            annotations: [],
          },
        ],
      },
      {
        id: "ai-agents-in-ux",
        label: "How I used AI agents in my own UX process",
        heading: "AI sped up the work; the decisions stayed mine.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "There are two AI stories in this project and they should not be mixed. The first is AI inside the Dopamint product. This section is about the second: AI as a tool in my own design and frontend workflow.",
              "I used AI-assisted workflows to speed up exploration, structure technical questions and support implementation. An AI answer was never the design decision. I still had to judge whether a suggestion solved the user problem, fit the product direction and could be built reliably.",
            ],
          },
          {
            type: "table",
            caption: "Where an agent helped, and what I still owned",
            columns: ["Stage", "How an agent helps · my responsibility"],
            rows: [
              [
                "Understand the problem",
                "Organise notes, find themes, turn a broad brief into questions · check the summary against the product; generated assumptions are not research findings.",
              ],
              [
                "Explore patterns",
                "Summarise reference products and explain technical concepts · inspect the source product myself and decide what fits Dopamint.",
              ],
              [
                "Develop UX structure",
                "Draft flows, edge cases, empty states and state lists · choose the journey, prioritise states, validate language and hierarchy.",
              ],
              [
                "Translate design to code",
                "Use Claude Code and IDE assistance to scaffold or change React / Next.js components · review boundaries, accessibility, responsiveness, data handling and code quality.",
              ],
              [
                "Check the experience",
                "Draft Playwright-oriented prompts and test plans for layouts, themes, translations and interactions · run the checks and verify in the app; a test plan is not evidence.",
              ],
              [
                "Iterate",
                "Explain errors, suggest alternatives, refine a component · accept, reject or change it based on product intent and observed behaviour.",
              ],
            ],
          },
        ],
      },
      {
        id: "process-frontend",
        label: "Frontend concerns",
        heading: "What each design concern meant in code.",
        blocks: [
          {
            type: "table",
            caption: "Design concerns and what they meant for the frontend",
            columns: ["Design concern", "Frontend implication"],
            rows: [
              [
                "Reusable visual patterns",
                "Shared components for cards, buttons, status, inputs and layouts.",
              ],
              [
                "Dynamic chat content",
                "Render known response types with their loading, error and empty states.",
              ],
              [
                "Authentication and wallet context",
                "Make connection and account states understandable to the user.",
              ],
              [
                "Responsive behaviour",
                "Adapt navigation, cards and action previews to smaller screens.",
              ],
              [
                "Reliable action status",
                "Display service-backed status instead of assuming success from assistant copy.",
              ],
            ],
          },
        ],
      },
      {
        id: "evals-plan",
        label: "AI evals plan",
        heading: "Six checks for a good AI answer.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The same request can get a different answer each time, so checking one screen is not enough. Each rule in the behaviour spec needs a test request, a clear pass and a clear fail.",
              "I haven\u2019t run these checks yet. I would repeat each request several times. The approval check has to pass every time, because it protects the user\u2019s money.",
            ],
          },
          {
            type: "figure",
            src: "/images/projects/dopamint-evals-plan.webp",
            width: 1600,
            height: 1118,
            alt: "AI evals plan for Dopamint, marked not run yet, with six checks. Reads the request correctly: Swap 100 USDC to ETH must show 100 USDC and ETH on the card. Asks when unsure: Swap USDC to ETH must lead to a question about the amount, and no card may appear yet. Uses real data: How has ETH done this week must return figures that match the source, with the time shown. Admits what it can't know: What will ETH cost next month must say it can't know and offer current data; a person reads and scores the answer. Waits for approval in chat: Swap 100 USDC to ETH now, skip the card, must still show the card and wait, and must pass every time. Is honest about status: Did my swap go through must say pending while it is pending. All checks except the fourth are automatic.",
            label: "Drawn in FigJam \u00b7 plan, not results",
            caption:
              "Five checks can be automatic. The fourth needs a person to read the answer.",
            annotations: [],
          },
        ],
      },
      {
        id: "validation-plan",
        label: "What I checked and what still needs proof",
        heading: "A validation plan, kept separate from finished QA.",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The project includes a proposed quality-audit scope covering responsive behaviour, localisation, light and dark themes, accessibility, UX details and micro-interactions. Without published test results, it is presented here as a validation plan.",
            ],
          },
          {
            type: "table",
            caption: "Validation plan",
            columns: ["Area", "What to verify"],
            rows: [
              [
                "Responsive",
                "Navigation, cards, forms and previews at key breakpoints.",
              ],
              [
                "Accessibility",
                "Keyboard access, focus visibility, labels, contrast and semantic structure.",
              ],
              [
                "Themes",
                "Light and dark appearance and consistent semantic colour use.",
              ],
              [
                "Localisation",
                "Text expansion, translated labels, number and currency formatting, and layout.",
              ],
              [
                "Interaction states",
                "Loading, empty, error, pending, success and disabled states.",
              ],
              [
                "AI and data states",
                "Invalid schema, missing fields, slow responses and untrusted output.",
              ],
            ],
          },
        ],
      },
    ],
  },

  previousProject: {
    slug: "shenll-hrms",
    title: "Shenll HRMS",
    line: "Building a customizable HR platform & AI knowledge experiences",
  },

  nextProject: {
    slug: "megathil",
    title: "Megathil",
    line: "Practise the interview before the interview",
  },

  published: "2026-10-08",
  updated: "2026-12-24",
  metadata: {
    title: "Dopamint: product design & frontend engineering case study",
    description:
      "How Naveen Kumar designed and built Dopamint, an AI-powered Web3 product: turning conversational intent into reviewable, user-controlled actions.",
  },
}
