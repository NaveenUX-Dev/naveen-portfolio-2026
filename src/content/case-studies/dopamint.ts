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
 * - "Image to add" callouts mark slots that need Naveen's own artefacts.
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
  title: "Making complex Web3 actions understandable and user-controlled",
  subtitle:
    "A product design and frontend engineering story about an AI-powered Web3 product, and keeping consequential decisions with the user.",
  intro: [
    "I was working on Dopamint, an AI-powered Web3 product exploring how people could interact with wallets, portfolio information, agents and trading-related workflows through a more conversational experience.",
    "At first glance the opportunity looked like a chat interface: let people describe what they want and let an AI assistant help. The deeper design challenge was not making chat look intelligent. It was making complicated and potentially consequential actions easier to understand without taking control away from the user.",
    "Someone dealing with Web3 may need to think about an asset, wallet, network, permissions, fees, order details and transaction status. If those details are hidden inside a conversational reply, the experience may feel simple while the actual decision becomes harder to inspect. That became the lens for my work: simplify the journey, make important information visible at the right moment, and keep the user in control of decisions that matter.",
  ],
  question: {
    label: "The problem I framed",
    text: "How might I help users express Web3 intent naturally while making the assistant\u2019s interpretation, the data behind it and any consequential action clear enough for the user to review and control?",
  },

  facts: [
    {
      label: "Product",
      value: "Dopamint, an AI-powered Web3 / DeFi product",
    },
    { label: "My role", value: "Product Designer + Frontend Developer" },
    { label: "Platform", value: "Web" },
    {
      label: "Work areas",
      value:
        "Product framing, UX strategy, information architecture, user journeys, interaction design, Figma exploration and React / Next.js frontend work",
      wide: true,
    },
    {
      label: "AI in the product",
      value:
        "Qwen3 accessed through OpenRouter. The chat renders interface elements from JSON returned with the model response.",
      wide: true,
    },
    {
      label: "Design direction",
      value:
        "A premium, compact Web3 / fintech UI: dark charcoal surfaces, emerald and mint accents, clear hierarchy and restrained decoration",
      wide: true,
    },
    {
      label: "Evidence boundary",
      value:
        "No verified user interviews, usability-study results, launch metrics or completed QA are claimed. The story describes design reasoning and product direction without inventing outcomes.",
      wide: true,
    },
  ],

  keyDecisions: {
    heading: "Decisions that shaped the experience",
    items: [
      {
        text: "Interpretation, review, approval and execution are separate steps, so convenience never removes control.",
        target: "intent-to-action",
      },
      {
        text: "The model chooses from supported components; the application owns data, rendering and execution.",
        target: "ai-as-interface",
      },
      {
        text: "Status comes from the execution service, never from assistant text. Pending is not success.",
        target: "action-status",
      },
    ],
  },

  groups: [
    /* 01 — STORY */
    {
      id: "story",
      index: "01",
      label: "Snapshot",
      sections: [
        {
          id: "snapshot",
          index: "01",
          label: "Project snapshot",
          heading: "One conversational home for questions, data and actions.",
          blocks: [
            {
              type: "figure",
              src: "/images/projects/dopamint-dashboard.webp",
              width: 1600,
              height: 1000,
              alt: "Dopamint home screen titled Ask Dope, greeting wallet 0x123…cdef. A large composer asks anything about crypto and financial markets, with starter chips for Swap Tokens, Explore Crypto and My Portfolio. Below are reward cards for XP points, daily streak, referral earnings and leaderboard rank, and a Refer and earn banner. A left sidebar lists pinned and recent chats.",
              label: "Product UI · sample data",
              caption:
                "Dopamint explores a conversational interface for navigating AI-assisted Web3 workflows.",
              annotations: [],
            },
            {
              type: "prose",
              paragraphs: [
                "My role combined product design and frontend development: product framing, UX structure, information architecture, user journeys, interaction design, Figma exploration and the React / Next.js frontend.",
                "This case study reads as a sequence of design decisions. A few large screens and diagrams carry the evidence rather than a gallery of every screen.",
              ],
            },
          ],
        },
      ],
    },

    /* 02 — COMPLEXITY */
    {
      id: "complexity",
      index: "02",
      label: "Complexity",
      sections: [
        {
          id: "complexity-to-solve",
          index: "02",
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
      ],
    },

    /* 03 — PROBLEM & PRINCIPLES */
    {
      id: "problem",
      index: "03",
      label: "Problem",
      sections: [
        {
          id: "problem-framed",
          index: "03",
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
      ],
    },

    /* 04 — DISCOVERY */
    {
      id: "discovery",
      index: "04",
      label: "Discovery",
      sections: [
        {
          id: "discovery-approach",
          index: "04",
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
            {
              type: "callout",
              label: "Image to add",
              text: "Research and reference board: competitor screenshots with source names, capture dates, short notes and the interaction patterns studied.",
            },
          ],
        },
      ],
    },

    /* 05 — STRUCTURE */
    {
      id: "structure",
      index: "05",
      label: "Structure",
      sections: [
        {
          id: "information-architecture",
          index: "05",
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
              height: 1078,
              alt: "Information architecture diagram. Dopamint sits above a persistent account context bar: signed-in account and connected wallet, credits and saved conversations stay available in every area. Six groups branch from it. Workspace: Dashboard (AI chat home and saved conversations), Institution (AI roundtable), Paper Trading. Trade: Hyperliquid perpetuals, Coinbase, Aster perpetuals, Lighter Binary Options. AI Messaging: iMessage, WhatsApp (soon), Telegram (soon). Ecosystem: x402 Marketplace, Agent Tools (automations), Webhooks. Rewards: Leaderboard, Refer and Earn, Points and XP, Spin and Earn. Account: Subscription, Buy Credits, Portfolio (wallet details), Settings. Dashed items are behind a feature flag or marked Soon.",
              label: "Drawn in FigJam · current navigation",
              caption:
                "The current structure, taken from the product\u2019s primary navigation. Account context stays constant while the workspace changes with the task.",
              annotations: [],
            },
          ],
        },
      ],
    },

    /* 06 — INTENT TO CONTROLLED ACTION */
    {
      id: "interaction",
      index: "06",
      label: "Key interaction",
      sections: [
        {
          id: "intent-to-action",
          index: "06",
          label: "From intent to controlled action",
          heading:
            "Interpretation, review, approval and execution as separate steps.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The clearest way to explain the design is one end-to-end journey. A person expresses an intent in natural language. The system interprets it, asks for missing details, retrieves the relevant context and presents a structured proposal. The person reviews it and explicitly approves or rejects it. Only then does the execution layer proceed, and the interface reports the verified result.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/dopamint-journey-map.webp",
              width: 1600,
              height: 1274,
              alt: "Journey map titled From intent to controlled action, with three columns: step, what the user needs, and what the interface communicates. 1 Express intent: a natural way to describe the task; the request was received and nothing has executed. 2 Interpret: confidence the assistant understood; a concise interpretation and one focused question if something is missing. 3 Verify context: confidence the right account and data are used; wallet, network, asset and data source. 4 Preview: a chance to inspect exact parameters; asset, side, amount, order type, wallet, network and costs. 5 Approve or reject: control over whether the action proceeds; clear Approve, Edit and Reject, no implied consent. A dashed Edit loop returns from step 5 to step 4. A red execution boundary follows: nothing runs until the user approves. 6 Track outcome: pending, confirmed, failed or unknown, with a next step and a reference.",
              label: "Drawn in FigJam",
              caption:
                "I separated interpretation, review, approval and execution so conversational convenience would not remove user control.",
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
          ],
        },
        {
          id: "action-status",
          label: "Execution and status",
          heading: "Pending is not success, and unknown is not failure.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I treated transaction status as part of the experience, not as a final line of assistant copy. A submitted action is not a confirmed outcome, and the interface should never imply completion without verification.",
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
            {
              type: "callout",
              label: "Implementation guardrail",
              text: "The interface should not treat model-generated text as proof that an action succeeded. Status must come from the trusted execution or data service.",
            },
            {
              type: "prose",
              paragraphs: [
                "Recovery follows the same rule. When a swap needs more funds than the wallet holds, the product keeps the swap in view, names the exact shortfall and leads to one next step. The concept below walks through it; success appears only after a trusted confirmation, and the user reviews a fresh quote before anything moves.",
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
              type: "callout",
              label: "Image to add",
              text: "Pending, success, failure and unknown-state screens, if they exist. Any state not yet designed is labelled as future work.",
            },
          ],
        },
      ],
    },

    /* 07 — AI AS INTERFACE */
    {
      id: "generative-ui",
      index: "07",
      label: "AI as interface",
      sections: [
        {
          id: "ai-as-interface",
          index: "07",
          label: "Making AI responses useful as interface",
          heading:
            "The model picks from supported components; the application owns the rest.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "A chat transcript is not always the best way to communicate structured information. A token overview, a comparison, a portfolio allocation or a list of news items can be easier to scan as a dedicated component. In Dopamint the chat renders interface elements from JSON returned with the model response.",
                "I explored two patterns to make this interaction more predictable.",
              ],
            },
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
              type: "prose",
              paragraphs: [
                "The implication: the model should not be free to invent arbitrary interface structures. It selects from a controlled set of supported components and provides data the application validates. The frontend owns rendering, interaction states and visual consistency; trusted backend services own permissions and execution.",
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
              label: "Image to add",
              text: "JSON response to rendered component: a sanitised payload on the left and the component it renders on the right, with wallet addresses and API values removed.",
            },
            {
              type: "callout",
              label: "Maturity",
              text: "The JSON-driven chat and the Qwen3 / OpenRouter context are part of the project. A typed component contract, strict validation, versioning and server-side permission enforcement are the recommended direction, not claims of what is implemented.",
            },
          ],
        },
      ],
    },

    /* 08 — VISUAL SYSTEM */
    {
      id: "visual-system",
      index: "08",
      label: "Visual system",
      sections: [
        {
          id: "clarity-over-decoration",
          index: "08",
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
            {
              type: "callout",
              label: "Image to add",
              text: "Design system: the colour tokens, type scale, spacing, radii, buttons, cards, form fields and status colours actually used.",
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Before and after: one early and one later version of the same screen, annotated for hierarchy, grouping, information priority, action clarity and responsive behaviour.",
            },
          ],
        },
      ],
    },

    /* 09 — ACROSS THE PRODUCT */
    {
      id: "across-product",
      index: "09",
      label: "Across the product",
      sections: [
        {
          id: "same-thinking",
          index: "09",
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
      ],
    },

    /* 10 — AI IN MY PROCESS */
    {
      id: "ai-process",
      index: "10",
      label: "AI in my process",
      sections: [
        {
          id: "ai-agents-in-ux",
          index: "10",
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
            {
              type: "callout",
              label: "Image to add",
              text: "One complete, redacted example: the problem given to the agent, the prompt, its output, what I changed or rejected, and the final Figma or code result.",
            },
            {
              type: "callout",
              label: "Image to add",
              text: "AI-assisted frontend iteration: a Claude Code or IDE screenshot or Git diff for a meaningful UI change, paired with the resulting browser screenshot.",
            },
          ],
        },
      ],
    },

    /* 11 — FRONTEND */
    {
      id: "frontend",
      index: "11",
      label: "Frontend",
      sections: [
        {
          id: "working-frontend",
          index: "11",
          label: "Translating the design into a working frontend",
          heading: "The work didn\u2019t stop at the Figma frame.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Because my role combined design and frontend development, I also worked out how the experience would be structured as reusable React / Next.js components and how dynamic states would appear in the browser.",
                "The frontend is built in Next.js, with Privy authentication and a chat integration using Qwen3 through OpenRouter, along with wallet and network context, session handling and backend integration.",
              ],
            },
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
            {
              type: "callout",
              label: "Image to add",
              text: "Figma to browser: the same screen in Figma and in the running frontend, side by side at the same viewport, with intentional differences annotated.",
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Responsive implementation: one key flow at desktop and mobile widths, including a meaningful interaction state.",
            },
          ],
        },
      ],
    },

    /* 12 — VALIDATION */
    {
      id: "validation",
      index: "12",
      label: "Validation",
      sections: [
        {
          id: "validation-plan",
          index: "12",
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
            {
              type: "callout",
              label: "Image to add",
              text: "Validation evidence: only real output, such as a Playwright report, an accessibility audit, dated responsive screenshots or a short before-and-after issue log.",
            },
          ],
        },
      ],
    },

    /* 13 — OUTCOME */
    {
      id: "outcome",
      index: "13",
      label: "Outcome",
      sections: [
        {
          id: "outcome-reflection",
          index: "13",
          label: "Outcome and reflection",
          heading: "A product direction and a frontend, without invented numbers.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "What I can substantiate is a product direction and frontend effort that connect conversational AI with structured Web3 workflows. My contribution spans product framing, UX structure, interaction design, visual exploration and frontend implementation.",
                "I am not including adoption, conversion, retention, task-completion or revenue figures, because no verified numbers exist for this case study.",
              ],
            },
            { type: "subheading", text: "What I learned" },
            {
              type: "list",
              items: [
                "Conversational UI is not automatically simpler. It needs structure when the user is making a decision.",
                "In financial workflows, the boundary between suggestion and execution must be visible.",
                "Generative UI works best when the model chooses from controlled patterns and the application validates the data.",
                "AI tools can speed up design and implementation, but the designer still owns the quality of the decision.",
                "Combining design and frontend work makes it easier to consider component behaviour, states and constraints early.",
              ],
            },
            {
              type: "quote",
              text: "My goal with Dopamint was not to put a chatbot on top of Web3. It was to make complex workflows easier to understand while keeping the user informed and in control.",
            },
          ],
        },
      ],
    },
  ],

  previousProject: {
    slug: "shenll-hrms",
    title: "Shenll HRMS",
    line: "Building a customizable HR platform & AI knowledge experiences",
  },

  nextProject: {
    slug: "care-search",
    title: "Care Search",
    line: "Healthcare search that can find, answer and act",
  },

  metadata: {
    title: "Dopamint: product design & frontend engineering case study",
    description:
      "How Naveen Kumar designed and built Dopamint, an AI-powered Web3 product: turning conversational intent into reviewable, user-controlled actions.",
  },
}
