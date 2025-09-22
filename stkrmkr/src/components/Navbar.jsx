import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black bg-opacity-50 text-white flex justify-between px-20 py-10 z-50">
      <h1 className="text-[40px] font-bold">⚡ Futuristic</h1>
      <div className="flex gap-6 font-bold text-[24px]"> {/* increased gap and font size */}
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}
