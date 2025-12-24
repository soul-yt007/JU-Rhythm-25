// import React, { useRef } from 'react';
// import { useFrame } from '@react-three/fiber';
// import { useGLTF } from '@react-three/drei';

// export function Interstellar(props) {
//     const group = useRef();
//     const { nodes, materials } = useGLTF("/interstellar.glb");

//     // Add rotation animation
//     useFrame(() => {
//         if (group.current) {
//             group.current.rotation.x += 0.0051; // Adjust rotation speed here
//         }
//     });

//     return (
//         <group
//             ref={group}
//             {...props}
//             dispose={null}
//             position={[0, 0, 0]}
//             scale={[0.051, 0.051, 0.051]}
//             rotation={[0, -4, 3]}
//         >
//             <mesh
//                 geometry={nodes.Connector_Tiles_0.geometry}
//                 material={materials.Tiles}
//                 position={[0, 8.574, -31.997]}
//                 rotation={[Math.PI / 6, -Math.PI / 2, 0]}
//             />
//             <mesh
//                 geometry={nodes.Connector_Metal_0.geometry}
//                 material={materials.Metal}
//                 position={[0, 8.574, -31.997]}
//                 rotation={[Math.PI / 6, -Math.PI / 2, 0]}
//             />
//             <mesh
//                 geometry={nodes.Connector_Non_Metal_0.geometry}
//                 material={materials.Non_Metal}
//                 position={[0, 8.574, -31.997]}
//                 rotation={[Math.PI / 6, -Math.PI / 2, 0]}
//             />
//             <mesh
//                 geometry={nodes.Connector001_Glass_0.geometry}
//                 material={materials.Glass}
//                 position={[0, -8.575, -32.002]}
//                 rotation={[0, -Math.PI / 2, 0]}
//             />
//             <mesh
//                 geometry={nodes.Interior_Sphere_Material_0.geometry}
//                 material={materials.Material}
//                 position={[-8.6, -29.9, 2]}
//                 rotation={[-Math.PI / 2, 0, 0]}
//             />
//             <mesh
//                 geometry={nodes.Engine_RollingShuttle_0.geometry}
//                 material={materials.RollingShuttle}
//                 rotation={[-2.618, 0, 0]}
//             />
//             <mesh
//                 geometry={nodes.Command_Glass1_0.geometry}
//                 material={materials.Glass1}
//             />
//             <mesh
//                 geometry={nodes.Command_Tiles2_0.geometry}
//                 material={materials.Tiles2}
//             />
//             <mesh
//                 geometry={nodes.Command_Light_0.geometry}
//                 material={materials.Light}
//             />
//             <mesh
//                 geometry={nodes.PortT1_RollingShuttle1_0.geometry}
//                 material={materials.RollingShuttle1}
//                 position={[5.125, 0, 4.829]}
//                 rotation={[Math.PI, -Math.PI / 9, 0]}
//             />
//         </group>
//     );
// }

// useGLTF.preload('/interstellar.glb');
import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

export function Interstellar(props) {
    const group = useRef();
    const { nodes, materials } = useGLTF('/interstellar.glb');
    const [scale, setScale] = useState([0.051, 0.051, 0.051]); // Default scale

    // Adjust scale based on screen size
    useEffect(() => {
        const updateScale = () => {
            if (window.innerWidth < 768) {
                // For mobile devices
                setScale([0.051, 0.051, 0.051]); // Smaller scale for mobile
            } else {
                // For larger screens
                setScale([0.051, 0.051, 0.051]); // Default scale for larger devices
            }
        };

        updateScale(); // Initial check
        window.addEventListener('resize', updateScale); // Listen for window resize
        return () => window.removeEventListener('resize', updateScale); // Cleanup listener
    }, []);

    // Add rotation animation
    useFrame(() => {
        if (group.current) {
            group.current.rotation.x += 0.0051; // Adjust rotation speed here
        }
    });

    return (
        <group
            ref={group}
            {...props}
            dispose={null}
            position={[0, 0, 0]}
            scale={scale}
            rotation={[0, -4, 3]}
        >
            <mesh
                geometry={nodes.Connector_Tiles_0.geometry}
                material={materials.Tiles}
                position={[0, 8.574, -31.997]}
                rotation={[Math.PI / 6, -Math.PI / 2, 0]}
            />
            <mesh
                geometry={nodes.Connector_Metal_0.geometry}
                material={materials.Metal}
                position={[0, 8.574, -31.997]}
                rotation={[Math.PI / 6, -Math.PI / 2, 0]}
            />
            <mesh
                geometry={nodes.Connector_Non_Metal_0.geometry}
                material={materials.Non_Metal}
                position={[0, 8.574, -31.997]}
                rotation={[Math.PI / 6, -Math.PI / 2, 0]}
            />
            <mesh
                geometry={nodes.Connector001_Glass_0.geometry}
                material={materials.Glass}
                position={[0, -8.575, -32.002]}
                rotation={[0, -Math.PI / 2, 0]}
            />
            <mesh
                geometry={nodes.Interior_Sphere_Material_0.geometry}
                material={materials.Material}
                position={[-8.6, -29.9, 2]}
                rotation={[-Math.PI / 2, 0, 0]}
            />
            <mesh
                geometry={nodes.Engine_RollingShuttle_0.geometry}
                material={materials.RollingShuttle}
                rotation={[-2.618, 0, 0]}
            />
            <mesh
                geometry={nodes.Command_Glass1_0.geometry}
                material={materials.Glass1}
            />
            <mesh
                geometry={nodes.Command_Tiles2_0.geometry}
                material={materials.Tiles2}
            />
            <mesh
                geometry={nodes.Command_Light_0.geometry}
                material={materials.Light}
            />
            <mesh
                geometry={nodes.PortT1_RollingShuttle1_0.geometry}
                material={materials.RollingShuttle1}
                position={[5.125, 0, 4.829]}
                rotation={[Math.PI, -Math.PI / 9, 0]}
            />
        </group>
    );
}

useGLTF.preload('/interstellar.glb');
