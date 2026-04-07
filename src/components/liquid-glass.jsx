"use client";

import React from "react";

export function GlassEffect({
  children,
  className = "",
  style = {},
  as = "div",
  ...props
}) {
  const Root = as
  const glassStyle = {
    boxShadow:
      "0 10px 24px rgba(0, 0, 0, 0.24), 0 0 22px rgba(0, 0, 0, 0.08)",
    transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 1.25)",
    ...style,
  };

  return (
    <Root
      className={`relative flex overflow-hidden text-white transition-all duration-500 ${className}`}
      style={glassStyle}
      {...props}
    >
      <div
        className="absolute inset-0 z-0 overflow-hidden rounded-inherit"
        style={{
          backdropFilter: "blur(6px)",
          filter: "url(#glass-distortion)",
          isolation: "isolate",
        }}
      />
      <div
        className="absolute inset-0 z-10 rounded-inherit"
        style={{ background: "rgba(255, 255, 255, 0.12)" }}
      />
      <div
        className="absolute inset-0 z-20 rounded-inherit"
        style={{
          boxShadow:
            "inset 1px 1px 0 rgba(255, 255, 255, 0.2), inset -1px -1px 0 rgba(255, 255, 255, 0.12)",
        }}
      />
      <div className="relative z-30 w-full">{children}</div>
    </Root>
  );
}

export function GlassFilter() {
  return (
    <svg aria-hidden="true" style={{ display: "none" }}>
      <filter
        id="glass-distortion"
        x="0%"
        y="0%"
        width="100%"
        height="100%"
        filterUnits="objectBoundingBox"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.001 0.005"
          numOctaves="1"
          seed="17"
          result="turbulence"
        />
        <feComponentTransfer in="turbulence" result="mapped">
          <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
          <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
          <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
        </feComponentTransfer>
        <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
        <feSpecularLighting
          in="softMap"
          surfaceScale="5"
          specularConstant="1"
          specularExponent="100"
          lightingColor="white"
          result="specLight"
        >
          <fePointLight x="-200" y="-200" z="300" />
        </feSpecularLighting>
        <feComposite
          in="specLight"
          operator="arithmetic"
          k1="0"
          k2="1"
          k3="1"
          k4="0"
          result="litImage"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="softMap"
          scale="180"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}
