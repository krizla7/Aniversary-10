export interface TimelineMilestone {
  id: string;
  chapter: string;
  title: string;
  description: string;
  placeholderLabel: string;
  defaultCaption: string;
}

export interface ReasonItem {
  number: string;
  title: string;
  description: string;
}

export interface GallerySlotData {
  id: string;
  label: string;
  defaultCaption: string;
}

export interface FavouriteMomentItem {
  id: string;
  prompt: string;
  message: string;
}

export interface PromiseItem {
  id: string;
  title: string;
  description: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'timeline-1',
    chapter: '01 · Where It All Started',
    title: 'The Beginning of Us',
    description:
      'What started as two paths crossing turned into something neither of us wanted to walk away from. From those early conversations, there was a warmth and comfort with you that felt different from anything else.',
    placeholderLabel: 'Add a Photo of Our Beginning',
    defaultCaption: 'Where our story began',
  },
  {
    id: 'timeline-2',
    chapter: '02 · Joy & Laughter',
    title: 'Beautiful Memories Created',
    description:
      'The effortless laughs, the quiet moments side by side, and the simple joy of sharing everyday life with you. Even ordinary days started feeling meaningful simply because you were part of them.',
    placeholderLabel: 'Add a Happy Memory',
    defaultCaption: 'One of our favourite memories',
  },
  {
    id: 'timeline-3',
    chapter: '03 · Tested & Real',
    title: 'The Difficult Moments We Faced',
    description:
      'Our journey has not only been easy skies. We have had hard conversations, misunderstandings, and moments that tested our patience. Yet even when things felt heavy, neither of us gave up on what we were building.',
    placeholderLabel: 'Add a Photo That Means Something',
    defaultCaption: 'Standing together through every season',
  },
  {
    id: 'timeline-4',
    chapter: '04 · Wisdom Together',
    title: 'The Lessons We Learned',
    description:
      'Every challenge taught us something valuable — how to listen with softer hearts, how to speak honestly without hurting each other, and how love is something you show through patience and action.',
    placeholderLabel: 'Add a Special Moment',
    defaultCaption: 'Learning and understanding each other',
  },
  {
    id: 'timeline-5',
    chapter: '05 · Becoming Stronger',
    title: 'Growth, Patience & Commitment',
    description:
      'Through it all, we have grown closer, calmer, and more intentional. Thank you for choosing patience when it mattered most, and for showing me what real commitment looks like day after day.',
    placeholderLabel: 'Add a Photo of Us',
    defaultCaption: 'Growing stronger side by side',
  },
  {
    id: 'timeline-6',
    chapter: '06 · Today',
    title: 'Celebrating 10 Months Together',
    description:
      'Ten months may look like a number on a calendar, but to me it represents every laugh, every lesson, every late-night reassurance, and every reason I am grateful it is you beside me.',
    placeholderLabel: 'Add Our 10-Month Photo',
    defaultCaption: 'Happy 10 Months, Precious',
  },
];

export const LOVE_LETTER_TEXT = `Happy Anniversary bae 🎉❤️

Tbh I still can't believe we've reached this far. The last 10 months with you have been the best. I know we've had our worst days, but yk that's how the journey is. Thank you for your love, your patience and the efforts you've been putting into this relationship. I love you so much my msupa💗

I might not be your first guy, but I promise you I'll be the best for you. Cheers to us, to more months and years together bae. Nakupendaaaa sanaaaa🫶🏽

Aki istg bae, you're the best. I'd rather have arguments with you and fix everything than ever leave you. You're a part of me atp, all I want is you bae 🫂

You're truly PRECIOUS. Starting from your beauty, bae you're sooooo hoooot 😍😛

Bae, you're my best isw. I loooove youuuuu sooo muchhh, and I pray that God binds us together until the very end of our lifetime 🫶🏽

You truly are the love of my life, Precious 😌❤️`;

export const REASONS_LIST: ReasonItem[] = [
  {
    number: '01',
    title: 'Your Kindness',
    description:
      'The genuine warmth in how you care for people and the softness you bring into my world without even trying.',
  },
  {
    number: '02',
    title: 'Your Patience With Me',
    description:
      'You have stayed patient through my imperfections and misunderstandings, giving us room to learn and grow instead of walking away.',
  },
  {
    number: '03',
    title: 'Your Smile',
    description:
      'Seeing you smile has a way of fixing even my hardest days. It is honestly one of my favourite sights in the world.',
  },
  {
    number: '04',
    title: 'Your Personality',
    description:
      'Your humour, your energy, and the realness of who you are make every moment with you feel alive and effortless.',
  },
  {
    number: '05',
    title: 'Your Understanding Heart',
    description:
      'You try to see past the surface and actually understand what I am feeling, even when I struggle to put it into words.',
  },
  {
    number: '06',
    title: 'The Way You Love',
    description:
      'Your love is not loud just for show — it is steady, loyal, and deeply felt in the way you show up for me.',
  },
  {
    number: '07',
    title: 'The Effort You Put In',
    description:
      'I notice every time you try, every time you check in, and every small sacrifice you make to keep us strong.',
  },
  {
    number: '08',
    title: 'The Peace You Bring',
    description:
      'Being with you feels like home. Around you, I do not have to pretend or guard myself — I can just breathe and be me.',
  },
  {
    number: '09',
    title: 'The Little Things You Do',
    description:
      'Your voice, your random check-ins, the way you remember small details — those little things mean more than you know.',
  },
  {
    number: '10',
    title: 'Simply Being You',
    description:
      'You do not have to change who you are to be enough for me. Everything that makes you Precious is why you hold my heart.',
  },
];

export const GALLERY_SLOTS: GallerySlotData[] = [
  { id: 'gallery-1', label: 'Memory 01', defaultCaption: 'Us, being ourselves' },
  { id: 'gallery-2', label: 'Memory 02', defaultCaption: 'My favourite smile' },
  { id: 'gallery-3', label: 'Memory 03', defaultCaption: 'Laughter I never want to end' },
  { id: 'gallery-4', label: 'Memory 04', defaultCaption: 'Better together' },
  { id: 'gallery-5', label: 'Memory 05', defaultCaption: 'A quiet moment I treasure' },
  { id: 'gallery-6', label: 'Memory 06', defaultCaption: 'Still my favourite person' },
  { id: 'gallery-7', label: 'Memory 07', defaultCaption: 'Every detail matters' },
  { id: 'gallery-8', label: 'Memory 08', defaultCaption: '10 Months & counting' },
];

export const FAVOURITE_MOMENTS: FavouriteMomentItem[] = [
  {
    id: 'moment-1',
    prompt: 'My favourite thing about you.',
    message:
      'How deeply you care without making it feel forced. There is a softness and strength in you at the same time — the way you look at me, listen to me, and still make me laugh even when I am trying to act serious.',
  },
  {
    id: 'moment-2',
    prompt: "A moment I'll never forget.",
    message:
      'The moments when things were not easy, yet instead of letting pride win, we chose to talk, forgive, and hold onto each other. Realising that you wanted us to work just as much as I did is something I will always carry with me.',
  },
  {
    id: 'moment-3',
    prompt: 'What I appreciate most about us.',
    message:
      'That we do not have to be perfect to be real. We have learned from mistakes, grown in patience, and created a space where both of us can be honest, vulnerable, and truly known.',
  },
  {
    id: 'moment-4',
    prompt: 'Something I look forward to experiencing with you.',
    message:
      'More peaceful adventures, celebrating bigger milestones together, watching you achieve the things you pray and work hard for, and building even richer memories as we keep growing side by side.',
  },
  {
    id: 'moment-5',
    prompt: 'What makes our relationship special.',
    message:
      'The intention behind it. It is not built on pretending everything is always effortless — it is built on two people choosing each other, putting in real effort, and caring enough to grow together.',
  },
];

export const PROMISES_LIST: PromiseItem[] = [
  {
    id: 'promise-1',
    title: 'Communicating Better',
    description:
      'Sharing what is on my heart openly instead of shutting down, and speaking to you with gentleness even when a conversation feels uncomfortable.',
  },
  {
    id: 'promise-2',
    title: 'Being Honest & Loyal',
    description:
      'Staying true to you in every space — with my words, my actions, and my choices — so you never have to doubt where you stand with me.',
  },
  {
    id: 'promise-3',
    title: 'Listening & Understanding',
    description:
      'Listening to actually understand your feelings, not just waiting for my turn to reply, and making sure your voice always feels heard and safe.',
  },
  {
    id: 'promise-4',
    title: 'Appreciating Your Efforts',
    description:
      'Never overlooking the little and big things you do for us, and reminding you often how grateful I am for the energy you pour into our love.',
  },
  {
    id: 'promise-5',
    title: 'Growing Together',
    description:
      'Choosing maturity, teamwork, and patience as we keep learning each other — standing as partners through every new chapter ahead.',
  },
  {
    id: 'promise-6',
    title: 'Never Taking Your Love For Granted',
    description:
      'Remembering every day that having you in my life is a gift, not something to get comfortable with or stop cherishing.',
  },
];
