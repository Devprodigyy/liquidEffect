import {
  LiquidPolar,
  LiquidProminent,
  LiquidShader,
  LiquidStandard,
} from "../components/LiquidEffects";

const Product = () => {
  return (
    <div className="relative min-h-[600vh]">
      <div className="absolute inset-0 -z-10">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`h-[100vh] w-full bg-[url('./bg.png')] bg-cover bg-center
            ${i % 2 === 0 ? "rotate-0" : "rotate-180"}`}
          />
        ))}
      </div>

      <div className="fixed inset-0 flex flex-wrap gap-6 items-center justify-center pointer-events-none">
        <LiquidStandard>
          <div className="h-[400px] w-[400px] px-6 py-3 border border-white/40 rounded-xl text-white bg-transparent backdrop-blur-md pointer-events-auto">
            Standard
            <div className="mt-2 opacity-60 text-sm">
              natural liquid distortion following cursor.
            </div>
          </div>
        </LiquidStandard>

        <LiquidShader>
          <div className="h-[400px] w-[400px] px-6 py-3 border border-white/40 rounded-xl text-white bg-transparent backdrop-blur-md pointer-events-auto">
            Shader
            <div className="mt-2 opacity-60 text-sm">
              heavy refraction + RGB color shifting & glitch.
            </div>
          </div>
        </LiquidShader>

        <LiquidPolar className="">
          <div className="h-[400px] w-[400px] px-6 py-3 border border-white/40 rounded-xl text-white bg-transparent backdrop-blur-md pointer-events-auto">
            Polar
            <div className="mt-2 opacity-60 text-sm">
              radial vortex based distortion from pointer position.
            </div>

             <LiquidPolar className="w-fit mt-[40%] border">
            <div className="h-[100px] w-[100px]">
              adsf
            </div>
          </LiquidPolar>
          </div>
        </LiquidPolar>

        <LiquidProminent>
          <div className="h-[400px] w-[400px] px-6 py-3 border border-white/40 rounded-xl text-white bg-transparent backdrop-blur-md pointer-events-auto">
            Prominent
            <div className="mt-2 opacity-60 text-sm">
              maximized fluid force & color aberration exaggeration.
            </div>
          </div>
        </LiquidProminent>
      </div>
    </div>
  );
};

export default Product;
