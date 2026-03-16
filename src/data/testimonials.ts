import { Testimonial, FAQItem } from "../types";

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Beate Reich",
    avatar: "BR",
    rating: 5,
    text: "Unsere Tochter liebt den Schwimmkurs sobald sie am Beckenrand zu sitzen und keine Angst zu haben, dass mein Kind untergehen könnte und ihm zu zuschauen, wie sie Delfin schwimmen.",
    timeAgo: "vor 1 Jahr",
    source: "google",
  },
  {
    id: 2,
    name: "Karin Christine Abele",
    avatar: "KA",
    rating: 5,
    text: "Es gibt nichts schöneres als am Beckenrand zu sitzen und keine Angst zu haben, dass mein Kind untergehen könnte und ihm in vollen Zügen genießt.",
    timeAgo: "vor 2 Jahren",
    source: "google",
  },
  {
    id: 3,
    name: "Anna Treppo",
    avatar: "AT",
    rating: 5,
    text: "Meine Kinder lieben das Wasser, daher ist für mich ganz klar dass sie zu Alfred in den Schwimmkurs gehen müssen. Wir freuen uns schon auf den nächsten Kurs mit ihm.",
    timeAgo: "vor 1 Monat",
    source: "google",
  },
  {
    id: 4,
    name: "Maria Hofer",
    avatar: "MH",
    rating: 5,
    text: "Absolut toller Kurs! Mein Sohn hatte anfangs große Angst vor dem Wasser, aber nach dem ersten Kursblock war er nicht mehr zu bremsen. Sehr empfehlenswert!",
    timeAgo: "vor 3 Monaten",
    source: "google",
  },
];

export const faqs: FAQItem[] = [
  {
    id: 1,
    question: "What is the ideal age to start swimming lessons?",
    answer:
      "Children can start swimming lessons as early as 2–3 years old with our specially designed toddler modules. We offer age-appropriate programs from toddlers all the way through adult learners, so it's never too late to start.",
  },
  {
    id: 2,
    question: "How long does a typical swimming course last?",
    answer:
      "Our standard courses run for 8 weeks with one session per week. Advanced modules may extend to 10 weeks. Each session is approximately 45–60 minutes depending on the age group.",
  },
  {
    id: 3,
    question: "What should my child bring to swimming lessons?",
    answer:
      "Please bring a swimsuit, towel, flip flops, and a small bag for wet items. We recommend goggles for children aged 4 and older. For toddlers, swim diapers are required.",
  },
  {
    id: 4,
    question: "Can parents watch during classes?",
    answer:
      "Yes, parents are welcome to watch from the designated viewing area. For our toddler modules (ages 2–3), a parent or guardian must accompany the child in the water.",
  },
  {
    id: 5,
    question: "Is there a waiting list for popular courses?",
    answer:
      "Some of our popular courses fill up quickly. We recommend booking early via our online booking system to secure your preferred time slot. You can join the waiting list directly from our booking page.",
  },
];
