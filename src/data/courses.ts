import { Course } from "../types";

export const courses: Course[] = [
  {
    id: 1,
    icon: "swimmer-baby",
    title: "Special modules for 2-3 year olds",
    description:
      "Our programs are perfectly tailored to the needs of 2 and 3 year old children, introducing them to water in a safe and fun environment.",
    ageGroup: "2–3 years",
    duration: "8 weeks",
  },
  {
    id: 2,
    icon: "swimmer-advanced",
    title: "Swimming to the next level",
    description:
      "Perfect your technique and further build your endurance and speed in the water. For swimmers ready to excel.",
    ageGroup: "6–14 years",
    duration: "10 weeks",
  },
  {
    id: 3,
    icon: "swimmer-beginner",
    title: "Water fun for beginners",
    description:
      "Our module courses offer 4, 5 and 6 year old children a relaxed and joyful introduction to swimming.",
    ageGroup: "4–6 years",
    duration: "8 weeks",
  },
];
