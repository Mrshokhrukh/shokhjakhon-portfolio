import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CursorOne = () => {
    const [pos, setPos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
        window.addEventListener('mousemove', handleMove);
        return () => window.removeEventListener('mousemove', handleMove);
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 w-3 h-3 rounded-full bg-white mix-blend-difference pointer-events-none z-[10000]"
            animate={{ x: pos.x - 16, y: pos.y - 16 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
        />
    );
};

export default CursorOne