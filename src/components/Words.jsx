import React, { useEffect, useRef, useState } from "react";
import "../css/FloatingWords.css";

export default function FloatingWords({ name1 = "Alpha", name2 = "Beta", number = 100 }) {
    const containerRef = useRef(null);
    const MAX_WORDS = Number(number); // 🔒 limit total floating words
    const [words, setWords] = useState([
        {
            id: 1,
            label: name1,
            x: 200,
            y: 200,
            dx: 2,
            dy: 2,
            type: "name1",
        },
    ]);

    useEffect(() => {
        let animationId;

        const moveWords = () => {
            setWords((prev) =>
                prev.map((w) => {
                    let { x, y, dx, dy, type } = w;
                    const container = containerRef.current;
                    if (!container) return w;

                    const width = container.clientWidth;
                    const height = container.clientHeight;

                    x += dx;
                    y += dy;

                    let bounced = false;

                    // bounce logic, stay within viewport
                    if (x <= 0 || x >= width - 100) {
                        dx = -dx;
                        bounced = true;
                    }
                    if (y <= 0 || y >= height - 40) {
                        dy = -dy;
                        bounced = true;
                    }

                    if (bounced) {
                        const newType = type === "name1" ? "name2" : "name1";
                        const newLabel = newType === "name1" ? name1 : name2;

                        setWords((prevWords) => {
                            // ✅ Restrict total count
                            if (prevWords.length >= MAX_WORDS) return prevWords;

                            const newWord = {
                                id: Date.now() + Math.random(),
                                label: newLabel,
                                type: newType,
                                x: Math.random() * (width - 100),
                                y: Math.random() * (height - 40),
                                dx: (Math.random() - 0.5) * 4,
                                dy: (Math.random() - 0.5) * 4,
                            };
                            return [...prevWords, newWord];
                        });
                    }

                    return { ...w, x, y, dx, dy };
                })
            );

            animationId = requestAnimationFrame(moveWords);
        };

        animationId = requestAnimationFrame(moveWords);
        return () => cancelAnimationFrame(animationId);
    }, [name1, name2]);

    return (
        <div className="floating-container" ref={containerRef}>
            {words.map((w) => (
                <div
                    key={w.id}
                    className={`floating-word ${w.type}`}
                    style={{ transform: `translate(${w.x}px, ${w.y}px)` }}
                >
                    {w.label}
                </div>
            ))}
        </div>
    );
}
