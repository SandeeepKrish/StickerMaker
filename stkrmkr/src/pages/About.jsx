import { motion } from "framer-motion";
import { useRef } from "react";
import StickerIcon1 from "../assets/sticker1.png";
import StickerIcon2 from "../assets/sticker2.png";
import StickerIcon3 from "../assets/sticker3.png";

export default function About() {
  const howItWorksRef = useRef(null);

  const scrollToHowItWorks = () => {
    howItWorksRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const stepCardVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0px 0px 20px rgb(236, 72, 153)",
      transition: { duration: 0.3 },
    },
  };

  const iconVariants = {
    hover: {
      scale: 1.2,
      rotate: [0, 10, -10, 0],
      transition: { duration: 0.6, repeat: Infinity },
    },
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center bg-white px-6 md:px-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Main About Section */}
      <div className="max-w-5xl mx-auto text-center py-16">
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          About Us
        </motion.h1>

        <motion.p
          className="text-gray-600 text-lg md:text-xl mb-10 leading-relaxed"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          Welcome to{" "}
          <span className="font-bold text-indigo-600">Sticker Maker</span> —
          where your memories get a creative twist. Upload your photo and watch
          it transform into a fun, cartoon-style sticker. Perfect for sharing
          with friends or printing.
        </motion.p>

        {/* CTA Button */}
        
      </div>

      {/* HOW IT WORKS SECTION */}
      <div ref={howItWorksRef} className="w-full bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            How It Works 🚀
          </motion.h2>

          {/* Timeline Layout */}
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-12">
            {/* Connecting Line */}
            <div className="absolute hidden md:block top-1/2 left-0 w-full h-1 bg-indigo-200 z-0"></div>
            <div className="absolute md:hidden left-1/2 top-0 h-full w-1 bg-indigo-200 z-0"></div>

            {/* Step 1 */}
            <motion.div
              className="relative z-10 flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-md w-full md:w-1/3 cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover="hover"
              variants={stepCardVariants}
              transition={{ duration: 0.7 }}
            >
              <motion.img
                src={StickerIcon1}
                alt="Upload"
                className="w-20 mb-4"
                variants={iconVariants}
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                1. Upload Photo
              </h3>
              <p className="text-gray-600">Select your photo and upload it in seconds.</p>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              className="relative z-10 flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-md w-full md:w-1/3 cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover="hover"
              variants={stepCardVariants}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <motion.img
                src={StickerIcon2}
                alt="Convert"
                className="w-20 mb-4"
                variants={iconVariants}
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                2. Convert to Sticker
              </h3>
              <p className="text-gray-600">
                Our AI turns your photo into a cartoon-style sticker.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              className="relative z-10 flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-md w-full md:w-1/3 cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover="hover"
              variants={stepCardVariants}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              <motion.img
                src={StickerIcon3}
                alt="Download"
                className="w-20 mb-4"
                variants={iconVariants}
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                3. Download & Share
              </h3>
              <p className="text-gray-600">
                Save your sticker & share it instantly with your friends.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
