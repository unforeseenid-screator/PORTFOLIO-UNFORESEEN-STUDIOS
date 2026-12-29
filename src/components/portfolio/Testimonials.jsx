import { Star } from "lucide-react";

export const Stars = ({ rating = 5, size = 18 }) => (
  <div className="flex gap-1" data-testid="testimonial-rating-star">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={size}
        className={i <= rating ? "fill-[#F5B301] text-[#F5B301]" : "text-black/10 dark:text-white/20"}
      />
    ))}
  </div>
);

export default function Testimonials() {
  return null;
}
