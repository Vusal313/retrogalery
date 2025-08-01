import React, { useState } from "react";
import { motion } from "framer-motion";
import Lightbox from "./Lightbox";
import imgList from "../assets/galleryData";

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="p-6 bg-gradient-to-tr from-yellow-50 via-white to-gray-100 min-h-screen">
      <h1 className="text-5xl font-['VT323'] text-center text-[#5e412f]">
        Retro Qalereya
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {imgList.map((img, idx) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative rounded-xl overflow-hidden border-4 border-[#d1a37f] bg-[#fff8e7] shadow-[4px_4px_0px_#c89d7c] hover:shadow-[6px_6px_0px_#aa7e5b] transition-all duration-300 cursor-pointer"
            key={idx}
            onClick={() => setSelectedImg(img)}
          >
            <img
              src={img.src}
              alt={img.title}
              className="w-full h-60 object-cover"
            />
            <div className="absolute bottom-0 left-0 bg-[#5e412f] text-[#fff8e7] text-sm font-bold px-2 py-1">
              {img.title}
            </div>
          </motion.div>
        ))}
      </div>
      {selectedImg && (
        <Lightbox image={selectedImg} onClose={() => setSelectedImg(null)} />
      )}
    </div>
  );
}
