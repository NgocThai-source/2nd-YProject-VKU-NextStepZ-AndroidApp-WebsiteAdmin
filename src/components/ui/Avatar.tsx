import { motion } from 'framer-motion';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showBorder?: boolean;
  className?: string;
}

const sizeClasses = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
};

const borderSizes = {
  xs: 'p-0.5',
  sm: 'p-0.5',
  md: 'p-0.5',
  lg: 'p-[2px]',
  xl: 'p-1',
};

export default function Avatar({
  src,
  name,
  size = 'md',
  showBorder = false,
  className = '',
}: AvatarProps) {
  const imageSrc = src || '/default-avatar.svg';

  const inner = (
    <img
      src={imageSrc}
      alt={name}
      className={`${sizeClasses[size]} rounded-xl object-cover`}
    />
  );

  if (showBorder) {
    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        className={`${borderSizes[size]} rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 inline-flex ${className}`}
      >
        {inner}
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`inline-flex ${className}`}
    >
      {inner}
    </motion.div>
  );
}
