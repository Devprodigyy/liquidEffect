import React from "react";
import { LiquidStandard, LiquidShader, LiquidPolar, LiquidProminent } from "../components/LiquidEffects";

const randomItems = Array.from({ length: 12 }).map((_, i) => ({
  type: ["button", "input", "div", "img"][Math.floor(Math.random() * 4)],
  width: 150 + Math.floor(Math.random() * 200), // 150-350px
  height: 50 + Math.floor(Math.random() * 250), // 50-300px
  borderRadius: `${Math.floor(Math.random() * 50)}%`,
  rotate: Math.floor(Math.random() * 40) - 20, // -20 to +20deg
  zIndex: Math.floor(Math.random() * 10) + 1,
  top: Math.floor(Math.random() * 80), // in vh
  left: Math.floor(Math.random() * 80), // in vw
  backdropBlur: Math.random() > 0.3,
  mask: Math.random() > 0.5 ? "radial-gradient(circle, white 70%, transparent 100%)" : undefined,
  label: `Item ${i + 1}`,
  placeholder: `Enter ${i + 1}`,
  src: "https://picsum.photos/200/200",
}));

const presets = [LiquidStandard, LiquidShader, LiquidPolar, LiquidProminent];

const Testing = () => {
  return (
    <div className="relative w-full h-full text-white">

      {/* FIXED LIQUID LAYER */}
      <div className="fixed inset-0 z-[9999] pointer-events-none">
        {randomItems.map((item, i) => {
          const LiquidComp = presets[i % presets.length];
          const style: React.CSSProperties = {
            width: item.width,
            height: item.height,
            borderRadius: item.borderRadius,
            transform: `rotate(${item.rotate}deg)`,
            zIndex: item.zIndex,
            position: "absolute",
            top: `${item.top}vh`,
            left: `${item.left}vw`,
            backdropFilter: item.backdropBlur ? "blur(12px)" : undefined,
            transition: "all 0.5s ease",
          };

          return (
            <LiquidComp key={i}>
              {item.type === "button" && (
                <button
                  className="pointer-events-auto rounded-xl border border-white/20 text-white bg-transparent"
                  style={style}
                >
                  {item.label}
                </button>
              )}

              {item.type === "input" && (
                <input
                  className="pointer-events-auto rounded-xl text-white text-center border border-white/20 bg-transparent"
                  style={style}
                  placeholder={item.placeholder}
                />
              )}

              {item.type === "div" && (
                <div
                  className="pointer-events-auto flex items-center justify-center border border-white/20 bg-transparent text-white font-bold"
                  style={style}
                >
                  {item.label}
                </div>
              )}

              {item.type === "img" && (
                <img
                  className="pointer-events-auto object-cover rounded-xl"
                  src={item.src}
                  style={{
                    ...style,
                    WebkitMaskImage: item.mask,
                    maskImage: item.mask,
                  }}
                />
              )}
            </LiquidComp>
          );
        })}
      </div>

      {/* SCROLLING BACKGROUND */}
      <div className="relative min-h-[600vh] w-full overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`h-[100vh] w-full bg-[url('./bg.png')] bg-cover bg-center
              ${i % 2 === 0 ? "rotate-0" : "rotate-180"}`}
            />
          ))}
        </div>

        <div className="relative p-16">
          <h1 className="text-[60px] font-black leading-none tracking-tight mix-blend-difference">
            Liquid Web Stress Test Zone
          </h1>
          <p className="mt-4 max-w-[550px] text-white/60 text-lg backdrop-blur-md bg-white/5 border border-white/10 p-4 rounded-xl shadow-[inset_0_0_50px_rgba(255,255,255,0.06)]">
            Edge-case stress testing with random elements — buttons, inputs, images, divs, masks, rotations, z-index, blur, transitions…
          </p>
        </div>
      </div>
    </div>
  );
};

export default Testing;
