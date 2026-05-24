import { useEffect, useState } from "react";

function EyeTracker() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(e) {
      setMousePos({
        x: e.clientX,
        y: e.clientY,
      });
    }

    window.addEventListener("mousemove", handleMouseMove);

    // cleanup (VERY IMPORTANT)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div>
      {/* debug */}
      <p>Mouse X: {mousePos.x}</p>
      <p>Mouse Y: {mousePos.y}</p>
    </div>
  );
}

export default EyeTracker;