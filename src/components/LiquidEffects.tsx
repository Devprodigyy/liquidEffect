import React, { useRef } from "react";
import { LiquidWeb } from "liquid-web/react";

// Wrapper function allowing options + custom className / style
const wrap = (
  options: any,
  children: React.ReactNode,
  className?: string,
  style?: React.CSSProperties
) => {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <LiquidWeb target={ref} options={options}>
      <div ref={ref} className={`pointer-events-auto ${className || ""}`} style={style}>
        {children}
      </div>
    </LiquidWeb>
  );
};

// Liquid wrappers with optional className & style
export const LiquidStandard = ({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) =>
  wrap(
    { scale: 8, viscosity: 0.55, speed: 0.32, mode: "standard" },
    children,
    className,
    style
  );

export const LiquidShader = ({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) =>
  wrap(
    { scale: 85, blur: 10, saturation: 380, aberration: 170, viscosity: 0.48, speed: 0.32, mode: "shader" },
    children,
    className,
    style
  );

export const LiquidPolar = ({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) =>
  wrap(
    { scale: 110, viscosity: 0.65, speed: 0.22, blur: 18, saturation: 160, mode: "polar" },
    children,
    className,
    style
  );

export const LiquidProminent = ({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) =>
  wrap(
    { scale: 65, viscosity: 0.62, speed: 0.22, blur: 14, saturation: 260, aberration: 95, mode: "prominent" },
    children,
    className,
    style
  );
