/**
 * Clickable objects in the room. Rects and corners are in SOURCE IMAGE PIXELS
 * (assets/room.webp, 1672 × 941). When the image is replaced, re-measure these.
 *
 * Copy is a DRAFT for Naveen to confirm or rewrite.
 */
export const IMAGE_SIZE = { width: 1672, height: 941 }

/** Monitor glass, clockwise from top-left. assets/screen.webp is mapped onto it. */
export const SCREEN_QUAD = [
  [519, 405],
  [976, 430],
  [978, 607],
  [520, 611],
]

export const HOTSPOTS = [
  {
    id: "monitor",
    dive: true, // clicking dives through the screen into the work
    rect: [519, 405, 978, 611],
    kicker: "Monitor",
    title: "Step into the work",
  },
  {
    id: "books",
    rect: [0, 640, 275, 780],
    kicker: "Books",
    title: "The reading stack",
    body: "Science and nature, space exploration, AI and the future, world history.",
  },
  {
    id: "figures",
    rect: [150, 340, 495, 530],
    kicker: "Statue and toys",
    title: "Desk companions",
    body: "A few small figures that keep the desk from feeling like an office.",
  },
  {
    id: "frames",
    rect: [1530, 155, 1650, 555],
    kicker: "Photo frames",
    title: "For a better tomorrow",
    body: "The wall I look at between tasks: a poster, a space print and a few photos.",
  },
  {
    id: "window",
    rect: [560, 40, 1400, 380],
    kicker: "Window",
    title: "The view",
    body: "A city grown into a forest. The future this room imagines, and the kind worth designing for.",
  },
]
