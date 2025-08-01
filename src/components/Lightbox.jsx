import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { AiOutlineClose } from "react-icons/ai";
import { useSwipeable } from "react-swipeable";

export default function Lightbox({ image, onClose }) {
  // Esc düyməsi ilə bağlamaq üçün:
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // Swipe yönləndirmə yoxdur, çünki sadəcə bağlamaq üçün swipe tətbiq olunur
  const swipeHandlers = useSwipeable({
    onSwipedDown: () => onClose(),
    trackMouse: true,
  });

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      {...swipeHandlers}
    >
      <motion.div
        className="relative bg-[#fff8e7] border-4 border-[#d1a37f] rounded-lg max-w-xl w-full shadow-lg"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
      >
        <button
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-2 right-2 text-[#5e412f] text-3xl hover:text-[#d1a37f] transition"
        >
          <AiOutlineClose />
        </button>
        <img
          src={image.src}
          alt={image.title}
          className="w-full h-auto rounded-b-lg select-none"
          draggable={false}
        />
        <div className="p-4 text-[#5e412f] font-semibold text-center">
          <h2 className="text-xl mb-2">{image.title}</h2>
          <p className="text-sm">{image.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
