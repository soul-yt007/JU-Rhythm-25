"use client";

import { Canvas } from "@react-three/fiber";
import clsx from "clsx";
import React, { Suspense } from "react";
import { Environment, SpotLight, PerformanceMonitor } from "@react-three/drei";

const RenderModel = ({ children, className, environment = "sunset" }) => {
  return (
    <Canvas
      className={clsx("w-screen h-screen  absolute", className)}
      shadows
      dpr={[1, 2]}

    >
      {/* Environment Lighting */}
      {environment && <Environment preset="city" />}

      {/* Add a spotlight for better illumination */}
      {/* <SpotLight
        position={[5, 15, 10]} // Adjust lighting to match the larger model
        angle={0.3}
        penumbra={1}
        intensity={1.5}
        castShadow
      /> */}

      <PerformanceMonitor>
        <Suspense fallback={null}>{children}</Suspense>
      </PerformanceMonitor>
    </Canvas>
  );
};

export default RenderModel;
