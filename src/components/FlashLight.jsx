import { useEffect, useState } from "react";

export default function FlashLight() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(e) {
      setMousePosition({ x: e.clientX, y: e.clientY });
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      className="fixed pointer-events-none -z-10"
      style={{
        left: mousePosition.x - 380, // offset for bigger size
        top: mousePosition.y - 380,
      }}
    >
      {/* MAIN GLOW */}
      <div className="w-[45rem] h-[45rem] bg-pink-300/25 rounded-full blur-[160px]" />

      {/* OPTIONAL SECOND SOFT LAYER */}
      <div className="absolute inset-0 w-[55rem] h-[55rem] bg-pink-200/20 rounded-full blur-[200px]" />
    </div>
  );
}
