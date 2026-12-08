
export const defaultEvents = [
  {
    id: 1,
    title: "Annual Tech Fest",
    category: "Technology",
    date: "2026-12-20",
    location: "Main Auditorium",
    description:
      "Join our annual technology festival featuring coding competitions, workshops and innovative projects.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600"
  },
  {
    id: 2,
    title: "Cultural Festival",
    category: "Cultural",
    date: "2026-12-25",
    location: "College Ground",
    description:
      "Enjoy music, dance, performances and cultural activities organized by students.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600"
  },
  {
    id: 3,
    title: "Coding Competition",
    category: "Technology",
    date: "2026-12-28",
    location: "Computer Lab",
    description:
      "Showcase your programming skills and compete with other talented students.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"
  }
];

export const getSavedEvents = () => {
  const savedEvents = localStorage.getItem("events");

  return savedEvents
    ? JSON.parse(savedEvents)
    : defaultEvents;
};
