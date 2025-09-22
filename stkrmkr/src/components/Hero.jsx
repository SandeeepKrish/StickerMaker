import { motion } from "framer-motion";
import sticker1 from "../assets/sticker1.png";
import sticker2 from "../assets/sticker2.png";
import sticker3 from "../assets/sticker3.png";
import sticker4 from "../assets/sticker4.png";
import sticker5 from "../assets/sticker5.png";
import sticker6 from "../assets/sticker6.png";

const stickers = [sticker1, sticker2, sticker3, sticker4, sticker5, sticker6];

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center bg-white px-6 md:px-20 overflow-hidden pt-20">
            {/* Animated Floating Stickers */}
            {stickers.map((sticker, index) => {
                const size = 200 + Math.random() * 150; // Larger sticker size in px
                const startX = Math.random() * 100; // % from left
                const startY = Math.random() * 100; // % from top
                const rotateDir = Math.random() > 0.5 ? 1 : -1; // Rotation direction

                return (
                    <motion.img
                        key={index}
                        src={sticker}
                        alt={`Floating Sticker ${index}`}
                        className="absolute z-0"
                        style={{
                            width: `${size}px`,
                            top: `${startY}%`,
                            left: `${startX}%`,
                            opacity: 0.8,
                        }}
                        animate={{
                            x: [
                                `${Math.random() * 100 - 50}%`,
                                `${Math.random() * 100 - 50}%`,
                                `${Math.random() * 100 - 50}%`,
                            ],
                            y: [
                                `${Math.random() * 100 - 50}%`,
                                `${Math.random() * 100 - 50}%`,
                                `${Math.random() * 100 - 50}%`,
                            ],
                            rotate: [0, 360 * rotateDir, 0],
                        }}
                        transition={{
                            duration: 15 + Math.random() * 10,
                            repeat: Infinity,
                            repeatType: "mirror",
                            ease: "easeInOut",
                        }}
                    />
                );
            })}

            {/* Heading */}
            <motion.h1
                className="text-6xl md:text-7xl font-bold text-black text-center relative z-10 cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.1, color: "#ec4899" }}
                transition={{ duration: 1 }}
            >
                Welcome to <span className="text-pink-500">Sticker Maker</span>
            </motion.h1>
        </section>
    );
}
