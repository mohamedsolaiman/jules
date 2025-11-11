'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-900">
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        drag
        dragConstraints={{
          top: -50,
          left: -50,
          right: 50,
          bottom: 50,
        }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Image
            src="/bmo-transparent.png"
            alt="BMO"
            width={300}
            height={300}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
