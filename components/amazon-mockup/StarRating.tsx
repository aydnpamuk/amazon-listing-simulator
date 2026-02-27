import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, size = 'w-4 h-4' }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.3;

  return (
    <div className="flex" role="img" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        if (i < fullStars) {
          return <Star key={i} className={`${size} fill-[#FFA41C] text-[#FFA41C]`} />;
        }
        if (i === fullStars && hasHalf) {
          return (
            <div key={i} className={`relative ${size} text-transparent`}>
              <Star className={`${size} text-[#FFA41C] absolute top-0 left-0 stroke-2`} />
              <div className="absolute top-0 left-0 overflow-hidden w-[50%] h-full text-[#FFA41C]">
                <Star className={`${size} fill-current absolute top-0 left-0`} />
              </div>
            </div>
          );
        }
        return <Star key={i} className={`${size} fill-transparent text-[#FFA41C] stroke-2`} />;
      })}
    </div>
  );
};

export default StarRating;
