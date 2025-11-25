import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Group, Vector3, MathUtils } from 'three';
import { ClothingItem } from '../types';
import { RoundedBox, Cylinder, Sphere, Box } from '@react-three/drei';

interface AvatarProps {
  top: ClothingItem;
  bottom: ClothingItem;
  shoes: ClothingItem;
}

export const Avatar: React.FC<AvatarProps> = ({ top, bottom, shoes }) => {
  const groupRef = useRef<Group>(null);
  const headRef = useRef<Group>(null);
  const { viewport, mouse } = useThree();
  
  // Refs for body parts to animate
  const leftArmRef = useRef<Group>(null);
  const rightArmRef = useRef<Group>(null);
  const leftLegRef = useRef<Group>(null);
  const rightLegRef = useRef<Group>(null);
  const torsoRef = useRef<Group>(null);
  
  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      // Floating/Breathing base
      groupRef.current.position.y = -1.5 + Math.sin(t * 0.5) * 0.03;
      // Gentle rotation following mouse but clamped
      groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.3, 0.05);
    }

    if (headRef.current) {
      // Head tracks mouse slightly
      headRef.current.rotation.y = MathUtils.lerp(headRef.current.rotation.y, mouse.x * 0.6, 0.1);
      headRef.current.rotation.x = MathUtils.lerp(headRef.current.rotation.x, -mouse.y * 0.3, 0.1);
    }

    // Arm Sway (Walk-like idle)
    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = Math.sin(t * 1.2) * 0.08;
      leftArmRef.current.rotation.z = 0.1 + Math.sin(t * 0.8) * 0.03;
      
      rightArmRef.current.rotation.x = Math.sin(t * 1.2 + Math.PI) * 0.08;
      rightArmRef.current.rotation.z = -0.1 - Math.sin(t * 0.8) * 0.03;
    }
    
    // Leg Shift (Weight shifting)
    if (leftLegRef.current && rightLegRef.current) {
        // Subtle knee bend/straighten
        leftLegRef.current.rotation.x = Math.sin(t * 0.5) * 0.05;
        rightLegRef.current.rotation.x = Math.sin(t * 0.5 + Math.PI) * 0.05;
    }

    // Torso slight twist and sway
    if (torsoRef.current) {
      torsoRef.current.rotation.y = Math.sin(t * 0.5) * 0.05;
      torsoRef.current.rotation.z = Math.sin(t * 0.25) * 0.02; // Subtle side sway
    }
  });

  const getMaterialProps = (color: string, type: string) => {
    const roughness = type === 'leather' ? 0.2 : type === 'nylon' ? 0.3 : 0.8;
    const metalness = type === 'nylon' ? 0.2 : 0.0;
    const envMapIntensity = type === 'leather' ? 1.5 : 1;
    return { color, roughness, metalness, envMapIntensity };
  };

  const SkinMaterial = () => <meshStandardMaterial color="#e0d0c0" roughness={0.4} />;

  return (
    <group ref={groupRef} scale={1.3}>
      {/* --- HEAD GROUP --- */}
      <group ref={headRef} position={[0, 2.6, 0]}>
        {/* Neck */}
        <Cylinder args={[0.12, 0.14, 0.3]} position={[0, -0.2, 0]}>
           <SkinMaterial />
        </Cylinder>
        
        {/* Head Shape */}
        <Sphere args={[0.38, 32, 32]} position={[0, 0.15, 0]} scale={[0.85, 1, 0.95]}>
           <SkinMaterial />
        </Sphere>

        {/* Sunglasses (Cyber Y2K style) */}
        <group position={[0, 0.18, 0.32]}>
           <mesh>
              <torusGeometry args={[0.15, 0.02, 16, 32, Math.PI]} />
              <meshStandardMaterial color="black" roughness={0.1} metalness={0.9} />
           </mesh>
           <RoundedBox args={[0.5, 0.15, 0.1]} position={[0, 0, 0]} radius={0.05}>
              <meshStandardMaterial color="#111" roughness={0.0} metalness={1} />
           </RoundedBox>
        </group>

        {/* Hair (Messy Spikes) */}
        <group position={[0, 0.5, 0]}>
           {[...Array(12)].map((_, i) => (
             <Cylinder 
                key={i} 
                args={[0, 0.04, 0.3 + Math.random() * 0.2]} 
                position={[
                  (Math.random() - 0.5) * 0.4, 
                  (Math.random() - 0.5) * 0.1, 
                  (Math.random() - 0.5) * 0.4
                ]} 
                rotation={[
                  (Math.random() - 0.5), 
                  (Math.random() - 0.5), 
                  (Math.random() - 0.5)
                ]}
              >
               <meshStandardMaterial color="#fceeaa" />
             </Cylinder>
           ))}
        </group>
      </group>

      {/* --- UPPER BODY --- */}
      <group ref={torsoRef} position={[0, 1.45, 0]}>
         {/* Torso Core */}
         <RoundedBox args={[0.85, 1.3, 0.45]} radius={0.15}>
            <meshStandardMaterial {...getMaterialProps(top.color, top.texture || 'cotton')} />
         </RoundedBox>
         
         {/* Layering Detail (Vest or Hem) */}
         {top.name.includes('LAYER') && (
           <RoundedBox args={[0.9, 0.8, 0.5]} position={[0, 0.1, 0]} radius={0.1}>
             <meshStandardMaterial color="#111" roughness={0.5} />
           </RoundedBox>
         )}
      </group>

      {/* --- ARMS --- */}
      <group position={[0, 2.0, 0]}>
         {/* Left Arm */}
         <group ref={leftArmRef} position={[-0.55, 0, 0]}>
             {/* Shoulder */}
             <Sphere args={[0.22]} position={[0, 0, 0]}>
                <meshStandardMaterial {...getMaterialProps(top.color, top.texture || 'cotton')} />
             </Sphere>
             {/* Upper Arm */}
             <Cylinder args={[0.18, 0.16, 0.7]} position={[-0.1, -0.4, 0]} rotation={[0, 0, 0.1]}>
                <meshStandardMaterial {...getMaterialProps(top.color, top.texture || 'cotton')} />
             </Cylinder>
             {/* Forearm */}
             <group position={[-0.15, -0.8, 0]} rotation={[0.2, 0, 0.1]}>
                <Cylinder args={[0.15, 0.13, 0.7]} position={[0, -0.3, 0]}>
                  <meshStandardMaterial {...getMaterialProps(top.color, top.texture || 'cotton')} />
                </Cylinder>
                {/* Hand */}
                <Sphere args={[0.13]} position={[0, -0.75, 0]}>
                   <SkinMaterial />
                </Sphere>
             </group>
         </group>

         {/* Right Arm */}
         <group ref={rightArmRef} position={[0.55, 0, 0]}>
             <Sphere args={[0.22]} position={[0, 0, 0]}>
                <meshStandardMaterial {...getMaterialProps(top.color, top.texture || 'cotton')} />
             </Sphere>
             <Cylinder args={[0.18, 0.16, 0.7]} position={[0.1, -0.4, 0]} rotation={[0, 0, -0.1]}>
                <meshStandardMaterial {...getMaterialProps(top.color, top.texture || 'cotton')} />
             </Cylinder>
             <group position={[0.15, -0.8, 0]} rotation={[0.2, 0, -0.1]}>
                <Cylinder args={[0.15, 0.13, 0.7]} position={[0, -0.3, 0]}>
                  <meshStandardMaterial {...getMaterialProps(top.color, top.texture || 'cotton')} />
                </Cylinder>
                <Sphere args={[0.13]} position={[0, -0.75, 0]}>
                   <SkinMaterial />
                </Sphere>
             </group>
         </group>
      </group>

      {/* --- LOWER BODY --- */}
      <group position={[0, 0.7, 0]}>
         {/* Hips */}
         <RoundedBox args={[0.82, 0.35, 0.42]} position={[0, 0.1, 0]}>
           <meshStandardMaterial {...getMaterialProps(bottom.color, bottom.texture || 'denim')} />
         </RoundedBox>

         {/* Left Leg */}
         <group ref={leftLegRef} position={[-0.28, -0.1, 0]} rotation={[0, 0, 0.02]}>
            <Cylinder args={[0.24, 0.2, 1.5]} position={[0, -0.7, 0]}>
               <meshStandardMaterial {...getMaterialProps(bottom.color, bottom.texture || 'denim')} />
            </Cylinder>
            {/* Pocket */}
            {bottom.name.includes('CARGO') && (
              <Box args={[0.15, 0.3, 0.1]} position={[-0.25, -0.5, 0]}>
                 <meshStandardMaterial {...getMaterialProps(bottom.color, bottom.texture || 'denim')} />
              </Box>
            )}
         </group>

         {/* Right Leg */}
         <group ref={rightLegRef} position={[0.28, -0.1, 0]} rotation={[0, 0, -0.02]}>
            <Cylinder args={[0.24, 0.2, 1.5]} position={[0, -0.7, 0]}>
               <meshStandardMaterial {...getMaterialProps(bottom.color, bottom.texture || 'denim')} />
            </Cylinder>
            {bottom.name.includes('CARGO') && (
              <Box args={[0.15, 0.3, 0.1]} position={[0.25, -0.5, 0]}>
                 <meshStandardMaterial {...getMaterialProps(bottom.color, bottom.texture || 'denim')} />
              </Box>
            )}
         </group>
      </group>

      {/* --- FEET --- */}
      <group position={[0, -0.9, 0]}>
        {/* Left Shoe */}
        <group position={[-0.3, 0, 0.05]}>
           <RoundedBox args={[0.28, 0.25, 0.7]} radius={0.05}>
              <meshStandardMaterial {...getMaterialProps(shoes.color, shoes.texture || 'leather')} />
           </RoundedBox>
           {shoes.name.includes('BOOT') && (
             <Cylinder args={[0.15, 0.18, 0.3]} position={[0, 0.2, -0.1]}>
               <meshStandardMaterial {...getMaterialProps(shoes.color, shoes.texture || 'leather')} />
             </Cylinder>
           )}
        </group>
        
        {/* Right Shoe */}
        <group position={[0.3, 0, 0.05]}>
           <RoundedBox args={[0.28, 0.25, 0.7]} radius={0.05}>
              <meshStandardMaterial {...getMaterialProps(shoes.color, shoes.texture || 'leather')} />
           </RoundedBox>
           {shoes.name.includes('BOOT') && (
             <Cylinder args={[0.15, 0.18, 0.3]} position={[0, 0.2, -0.1]}>
               <meshStandardMaterial {...getMaterialProps(shoes.color, shoes.texture || 'leather')} />
             </Cylinder>
           )}
        </group>
      </group>

      {/* Shadow Plane */}
      <mesh position={[0, -1.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.2, 32]} />
        <meshBasicMaterial color="#000" transparent opacity={0.25} />
      </mesh>
    </group>
  );
};