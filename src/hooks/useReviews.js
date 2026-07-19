import { useState, useEffect } from "react";

const seedReviews = {
  "living things|linkin park": [
    { name: "Alex", rating: 5, text: "One of LP's best albums. Every track hits hard." },
    { name: "Jordan", rating: 4, text: "Solid album, great production throughout." },
  ],
  "the fragile|nine inch nails": [
    { name: "Sam", rating: 5, text: "A masterpiece. Trent Reznor is a genius." },
  ],
  "a thousand suns|linkin park": [
    { name: "Morgan", rating: 4, text: "Bold and experimental. Took a few listens to really appreciate it." },
  ],
  "vessel|twenty one pilots": [
    { name: "Casey", rating: 5, text: "The album that started it all for me. Incredible." },
    { name: "Taylor", rating: 3, text: "Good but a bit overhyped in my opinion." },
  ],
  "morning view|incubus": [
    { name: "Riley", rating: 5, text: "Perfect summer album. Aqueous Transmission is a masterpiece." },
  ],
  "minutes to midnight|linkin park": [
    { name: "Drew", rating: 4, text: "A bold shift in sound. What I've Done is iconic." },
    { name: "Avery", rating: 5, text: "Aging like fine wine. The Little Things Give You Away is stunning." },
  ],
  "one more light|linkin park": [
    { name: "Quinn", rating: 4, text: "Different but beautiful. The title track hits hard." },
  ],
  "not the actual events|nine inch nails": [
    { name: "Blake", rating: 4, text: "Short but intense. Burning Bright is incredible." },
  ],
};

export function useReviews() {
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem("reviews");
    return saved ? JSON.parse(saved) : seedReviews;
  });

  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);

  const addReview = (albumKey, review) => {
    setReviews((prev) => ({
      ...prev,
      [albumKey]: [...(prev[albumKey] || []), { ...review, date: new Date().toLocaleDateString() }],
    }));
  };

  return { reviews, addReview };
}
