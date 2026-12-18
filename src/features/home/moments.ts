/** The states each product's key moment moves through, in order. */
export const moments: Record<string, { states: string[]; caption: string }> = {
  "shenll-hrms": {
    states: ["Attendance pending", "Verified", "Ready to run", "Payroll run"],
    caption: "Payroll waits on attendance, and says so.",
  },
  "mg-living-solutions": {
    states: ["Button pressed", "Nearest alerted", "On my way", "Resolved"],
    caption: "An alert reaches the nearest caregiver, who takes it in one tap.",
  },
  dopamint: {
    states: ["Ask", "Review", "Sign", "Done"],
    caption: "The AI suggests; nothing moves until the user reviews and signs.",
  },
  megathil: {
    states: ["Assess", "Learn", "Practise", "Interview-ready"],
    caption: "Assessment, learning and practice feed one path to readiness.",
  },
  "care-search": {
    states: ["Search", "Answer", "Plan", "Ask consent"],
    caption: "Search becomes an agent, and stops for consent before it acts.",
  },
  "affirmative-assurance": {
    states: ["Tested", "Exception raised", "Response in", "Closed"],
    caption: "Every control is tested the same way, answered, then closed.",
  },
  "healthcare-referral": {
    states: ["Open referral", "Queried", "Bids in", "Allocated"],
    caption: "An open referral is questioned, bid on, then given to one specialist.",
  },
}
