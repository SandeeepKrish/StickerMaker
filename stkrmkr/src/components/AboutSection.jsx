import { motion } from "framer-motion";
import StickerIcon1 from "../assets/sticker1.png";
import StickerIcon2 from "../assets/sticker2.png";
import StickerIcon3 from "../assets/sticker3.png";

export default function About() {
  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-white px-6 md:px-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          About Us
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-gray-600 text-lg md:text-xl mb-10 leading-relaxed"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          Welcome to{" cccc"}
          <span className="font-bold text-indigo-600">Sticker Maker</span> —
          where your memories get a creative twist. Simply upload your photo and
          watch it transform into a fun, cartoon-style sticker. Perfect for
          personal use, sharing with friends, or even printing.
        </motion.p>

        {/* Sticker Previews */}
        <motion.div
          className="flex justify-center flex-wrap gap-6 mb-12"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <motion.img
            src={StickerIcon1}
            alt="Sticker preview"
            className="w-28 h-28 object-cover rounded-xl shadow-lg"
            whileHover={{ scale: 1.1, rotate: 5 }}
          />
          <motion.img
            src={StickerIcon2}
            alt="Sticker preview"
            className="w-28 h-28 object-cover rounded-xl shadow-lg"
            whileHover={{ scale: 1.1, rotate: -5 }}
          />
          <motion.img
            src={StickerIcon3}
            alt="Sticker preview"
            className="w-28 h-28 object-cover rounded-xl shadow-lg"
            whileHover={{ scale: 1.1, rotate: 5 }}
          />
        </motion.div>

        {/* CTA Button */}
        <motion.button
          className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
         
        </motion.button>
      </div>
    </motion.div>
  );
}
