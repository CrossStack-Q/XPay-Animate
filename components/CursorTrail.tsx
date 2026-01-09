// "use client";

// import { useRef } from "react";
// import styles from "@/components/Cursor.module.css";

// const CursorTrail = () => {
//   const container = useRef<HTMLDivElement>(null);

//   const manageMouseMove = (e: React.MouseEvent) => {
//     if (!container.current) return;

//     const rect = container.current.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;

//     const div = document.createElement("div");
//     div.className = styles.circle;
//     div.style.left = `${x}px`;
//     div.style.top = `${y}px`;

//     container.current.appendChild(div);

//     setTimeout(() => div.remove(), 800);
//   };

//   return (
//     <div className={styles.main}>
//       <div
//         ref={container}
//         onMouseMove={manageMouseMove}
//         className={styles.container}
//       />
//     </div>
//   );
// };

// export default CursorTrail;

"use client";

import { useEffect, useRef } from "react";
import styles from "@/components/Cursor.module.css";

const CursorTrail = () => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!container.current) return;

      const div = document.createElement("div");
      div.className = styles.circle;
      div.style.left = `${e.clientX}px`;
      div.style.top = `${e.clientY}px`;

      container.current.appendChild(div);

      setTimeout(() => div.remove(), 800);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className={styles.main}>
      <div ref={container} className={styles.container} />
    </div>
  );
};

export default CursorTrail;
