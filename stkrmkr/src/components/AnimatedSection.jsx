import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import axios from "axios";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedSection() {
  const sectionRef = useRef();
  const stickerRef = useRef(); //  new ref for animation
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [sticker, setSticker] = useState(null);
  const [loading, setLoading] = useState(false);

  // Scroll animation
  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 60%",
          scrub: true,
        },
      }
    );
  }, []);

  // Animate sticker when it changes
  useEffect(() => {
    if (sticker && stickerRef.current) {
      gsap.fromTo(
        stickerRef.current,
        { opacity: 0, scale: 0.7, boxShadow: "0 0 0px #ff80bf" },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          boxShadow: "0 0 25px #ff80bf",
          onComplete: () => {
            gsap.to(stickerRef.current, {
              boxShadow: "0 0 10px #ff80bf",
              repeat: -1,
              yoyo: true,
              duration: 1.5,
              ease: "sine.inOut",
            });
          },
        }
      );
    }
  }, [sticker]);

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  // Handle upload to backend
  const handleUpload = async () => {
    if (!file) return alert("Please select a file first!");
    setLoading(true);
    const formData = new FormData();
    formData.append("photo", file);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/stickers/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setSticker(response.data.url); //  use backend URL directly
    } catch (error) {
      console.error(error);
      alert("Something went wrong while processing your sticker.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="h-screen flex flex-col items-center justify-center bg-black text-white px-6"
    >
      <h2 className="text-4xl font-bold mb-6">Create Your Sticker ✨</h2>

      {/* ChatGPT-style box */}
      <div className="w-full max-w-2xl bg-gray-900 rounded-2xl shadow-lg p-6 flex flex-col gap-4">
        {/* Upload Preview */}
        {preview && (
          <div className="flex justify-center">
            <img
              src={preview}
              alt="preview"
              className="w-40 h-40 object-cover rounded-xl border border-gray-700"
            />
          </div>
        )}

        {/* Upload input */}
        <label className="cursor-pointer border border-gray-700 rounded-xl px-4 py-3 bg-gray-800 hover:bg-gray-700 transition text-center">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          {file ? file.name : "📂 Upload a photo"}
        </label>

        {/* Upload button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className="px-6 py-3 bg-pink-500 hover:bg-pink-600 rounded-xl font-medium text-white transition disabled:bg-gray-600"
        >
          {loading ? "Processing..." : " Convert to Sticker"}
        </button>

        {/* Sticker result */}
        {sticker && (
          <div className="flex flex-col items-center gap-2 mt-4">
            <h3 className="text-lg font-semibold">Your Sticker:</h3>
            <img
              ref={stickerRef} // 👈 for GSAP animation
              src={sticker}
              alt="sticker"
              className="w-40 h-40 object-contain rounded-xl border border-gray-700 bg-white"
            />
            <a href={sticker} download className="mt-2 text-pink-400 hover:underline">
              ⬇️ Download Sticker
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
