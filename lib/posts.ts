import type { Grad } from "./site-data"

export type Post = {
  slug: string
  category: string
  date: string
  readTime: string
  author: string
  grad: Grad
  title: string
  excerpt: string
  body: string[]
  quote: string
  bodyEnd: string[]
}

export const posts: Post[] = [
  {
    slug: "rituals",
    category: "Wraparound care",
    date: "12 Jun 2026",
    readTime: "5 min read",
    author: "Hannah Price",
    grad: "mint",
    title: "Five calm-down rituals for the after-school witching hour",
    excerpt: "That tricky stretch between pick-up and bedtime doesn't have to be a battle. Here's how our coaches help children wind down.",
    body: [
      "Every parent knows the after-school witching hour — that overtired, overstimulated window where small things become big feelings. It's completely normal, and it's something our coaches plan for carefully.",
      "The trick isn't to add more activity. It's to give children a predictable rhythm they can lean on, so the end of the day feels calm rather than chaotic. A settled child at 5pm is a settled child at bedtime.",
      "Here are five simple rituals we use at our after-school clubs — and they work just as well at home.",
    ],
    quote: "A settled afternoon is the quiet secret behind a happy bedtime.",
    bodyEnd: [
      "Start with a snack and a sit-down. Hunger is behind more meltdowns than most of us realise. A proper snack and five minutes of quiet resets the whole afternoon.",
      "Then build in one slow, hands-on activity — drawing, reading, or a quiet game — before any high-energy play. Children settle faster when they're met where they are, not pushed straight into noise.",
    ],
  },
  {
    slug: "breakfast",
    category: "Wraparound care",
    date: "3 Jun 2026",
    readTime: "4 min read",
    author: "Marcus Bell",
    grad: "lime",
    title: "Breakfast club: why a good morning sets up a good day",
    excerpt: "A calm, well-fed start changes everything. Inside the small routines that make mornings easier for the whole family.",
    body: [
      "Mornings are hard. Between getting everyone dressed, fed and out the door, it's easy for the day to start frazzled — and that mood often follows children into the classroom.",
      "Our breakfast clubs exist to take that pressure off. Children arrive to a warm, friendly space, a proper breakfast, and time to ease into the day before lessons begin.",
    ],
    quote: "A calm morning is the easiest gift you can give a school day.",
    bodyEnd: [
      "Teachers tell us the difference is real: children who've had a settled start are readier to learn and quicker to focus. And parents get to start their own day knowing their child is happy and looked after.",
    ],
  },
  {
    slug: "safe",
    category: "Safeguarding",
    date: "28 May 2026",
    readTime: "6 min read",
    author: "Priya Shah",
    grad: "teal",
    title: "How we keep your child safe, every single session",
    excerpt: "Safeguarding isn't a checkbox for us — it's the foundation everything else is built on. Here's exactly what that looks like.",
    body: [
      "Peace of mind starts with safety. Before a single child walks through the door, every coach has been consent-cleared, DBS-checked and safeguarding-trained — and that training never stops.",
      "We keep careful ratios, structured sign-in and sign-out, and clear records of who is collecting whom. Nothing is left to chance.",
    ],
    quote: "Safeguarding is the foundation everything else is built on.",
    bodyEnd: [
      "Just as important is the everyday culture: coaches who know each child by name, notice when something's off, and create a space where children feel genuinely looked after.",
    ],
  },
  {
    slug: "routine",
    category: "Wraparound care",
    date: "19 May 2026",
    readTime: "5 min read",
    author: "Hannah Price",
    grad: "mint",
    title: "Homework, snacks and downtime: inside our after-school routine",
    excerpt: "A look at how we balance energy and calm so children come home settled, fed and ready to wind down.",
    body: [
      "A good after-school club is a careful balance. Too much structure and children feel like they're still at school; too little and the room tips into chaos.",
      "Our sessions move through clear phases — arrival and snack, a window for homework or quiet activity, then active play, then a calm wind-down before pick-up.",
    ],
    quote: "Balance is everything — energy when they need it, calm when they don't.",
    bodyEnd: [
      "By the time you arrive, your child has run around, had a snack, maybe finished some homework, and started to settle. That's the rhythm that gets them home ready for tea and bed.",
    ],
  },
  {
    slug: "settling",
    category: "Parenting",
    date: "9 May 2026",
    readTime: "4 min read",
    author: "Marcus Bell",
    grad: "lime",
    title: "Settling in: helping anxious children love wraparound care",
    excerpt: "New routines can feel daunting for little ones. Gentle, practical ways to make those first weeks easier.",
    body: [
      "For some children, a new club is exciting. For others, it's daunting — and that's completely okay. The goal of those first weeks isn't to rush, it's to build trust.",
      "We pair new children with a familiar coach, keep the first few sessions predictable, and let them join in at their own pace.",
    ],
    quote: "Trust is built in small, predictable moments — not big gestures.",
    bodyEnd: [
      "A few weeks in, the change is lovely to watch: the child who hovered at the edge is now leading the game. That's what settling in really looks like.",
    ],
  },
  {
    slug: "reviews",
    category: "Reviews",
    date: "1 May 2026",
    readTime: "3 min read",
    author: "Priya Shah",
    grad: "teal",
    title: "What 25,000 parents told us about peace of mind",
    excerpt: "We read every review. Here's what families value most about Premier wraparound care — and what we're working on next.",
    body: [
      "With more than 25,000 five-star reviews, we're lucky to hear from families every day. But the score matters less than the words behind it.",
      "Two themes come up again and again: reliability, and the feeling that someone genuinely cares about their child.",
    ],
    quote: "Parents don't rave about logistics — they rave about feeling cared for.",
    bodyEnd: [
      "That's the bar we hold ourselves to. Not just safe, reliable childcare — but care that feels personal, every single day.",
    ],
  },
]

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

