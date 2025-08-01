import React from "react";
import { motion } from "framer-motion";
import { AiOutlineClose } from "react-icons/ai";

export default function Lightbox({ image, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="relative bg-[#fff8e7] border-4 border-[#d1a37f] rounded-xl p-4 shadow-[6px_6px_0px_#c89d7c] max-w-3xl w-full"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
      >
        <button
          className="absolute top-2 right-2 text-red-500 text-2xl"
          onClick={onClose}
        >
          <AiOutlineClose />
        </button>
        <img src={image.src} alt={image.title} className="w-full rounded" />
        <p className="mt-2 text-sm text-gray-700 text-center">
          {image.description}
        </p>
      </motion.div>
    </motion.div>
  );
}
