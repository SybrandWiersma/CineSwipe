import { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { FaCheck, FaTimes, FaStar, FaCalendarAlt } from 'react-icons/fa';

type Movie = {
  imdb_id: number;
  title_name: string;
  title_averageRating: number;
  title_releaseDate: string;
  title_discription: string;
  title_imageUrl: string;
};

export default function SwipeableCard({
  movie,
  onSwipe,
  index,
}: {
  movie: Movie;
  onSwipe: (dir: string) => void;
  index: number;
}) {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-20, 20]);

  const overlayColor = useTransform(
    x,
    [-100, 0, 100],
    ['rgba(255, 0, 0)', 'rgba(0, 0, 0, 0)', 'rgba(0, 255, 0)']
  );
  const overlayOpacity = useTransform(x, [-100, -20, 0, 20, 100], [0.35, 0.2, 0, 0.2, 0.35]);

  const acceptOpacity = useTransform(x, [0, 100], [0, 1]);
  const rejectOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x > 100) onSwipe('right');
    else if (info.offset.x < -100) onSwipe('left');
  };

  const releaseYear = new Date(movie.title_releaseDate).getFullYear();

  return (
    <motion.div
      style={{
        x,
        rotate,
        zIndex: 100 - index,
        scale: index === 0 ? 1 : 1 - index * 0.05,
        top: index * 8,
        opacity: index < 4 ? 1 : 0, // show max 3 deep
        position: 'absolute',
        width: '300px',
        height: '500px',
        borderRadius: '16px',
        overflow: 'hidden',
        backgroundColor: 'transparent',
        boxShadow: index === 0 ? '0 8px 24px rgba(0,0,0,0.25)' : '0 4px 12px rgba(0,0,0,0.1)',
        transition: 'all 0.2s ease',
      }}
      drag={index === 0 ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={index === 0 ? handleDragEnd : undefined}
    >
      {/* Overlay */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: overlayColor,
          opacity: overlayOpacity,
          mixBlendMode: 'multiply',
          zIndex: 4,
          pointerEvents: 'none',
        }}
      />

      {/* Image & content */}
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <img
          src={movie.title_imageUrl}
          alt={movie.title_name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none',
          }}
        />

        {/* Icons */}
        <motion.div style={{ position: 'absolute', top: 20, left: 20, color: 'green', fontSize: '2rem', opacity: acceptOpacity, zIndex: 5 }}>
          <FaCheck />
        </motion.div>
        <motion.div style={{ position: 'absolute', top: 20, right: 20, color: 'red', fontSize: '2rem', opacity: rejectOpacity, zIndex: 5 }}>
          <FaTimes />
        </motion.div>

        {/* Info overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            width: '100%',
            background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)',
            padding: '16px',
            color: 'white',
            zIndex: 6,
            boxSizing: 'border-box',
          }}
        >
          <h3 style={{ fontSize: '1.2rem', marginBottom: '6px', fontWeight: 600 }}>{movie.title_name}</h3>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.85rem', marginBottom: '8px', gap: '8px' }}>
            <span><FaCalendarAlt style={{ marginRight: 4 }} /> {releaseYear}</span>
            <span><FaStar style={{ color: '#fcd34d', marginRight: 4 }} /> {movie.title_averageRating}</span>
          </div>

          {/* Description */}
          <p
            style={{
              fontSize: '0.8rem',
              lineHeight: 1.3,
              textShadow: '0 1px 3px rgba(0,0,0,0.9)',
              marginBottom: '10px',
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: showFullDescription ? 'unset' : 3,
              whiteSpace: showFullDescription ? 'normal' : 'initial',
            }}
          >
            {movie.title_discription}
          </p>

          {/* Toggle */}
          <span
            onClick={() => setShowFullDescription(prev => !prev)}
            style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              textDecoration: 'underline',
              cursor: 'pointer',
            }}
          >
            {showFullDescription ? 'Show Less' : 'Show More'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
