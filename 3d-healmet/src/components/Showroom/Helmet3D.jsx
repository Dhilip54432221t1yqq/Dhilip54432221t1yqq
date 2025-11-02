import { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment } from '@react-three/drei';
import { applyColorsRecursive } from '../../utils/threeHelpers';
import * as THREE from 'three';

// Loading component
function Loading() {
  return (
    <div style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      color: 'white',
      fontSize: '18px'
    }}>
      Loading helmet...
    </div>
  );
}

// Main helmet model component
function HelmetModel({ modelPath, colors, isRotating }) {
  const { scene } = useGLTF(modelPath);
  const meshRef = useRef();

  // Apply colors when they change
  useEffect(() => {
    if (scene && colors) {
      applyColorsRecursive(scene, colors);
    }
  }, [scene, colors]);

  // Auto-rotate if enabled
  useFrame((state, delta) => {
    if (isRotating && meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  if (!scene) {
    return null;
  }

  // Clone the scene to avoid mutating the original
  const clonedScene = scene.clone();

  return (
    <primitive
      ref={meshRef}
      object={clonedScene}
      scale={1}
      position={[0, 0, 0]}
    />
  );
}

// Main Helmet3D component
export default function Helmet3D({ 
  modelPath = '/models/helmet.glb',
  colors = {},
  isRotating = false,
  enableControls = true
}) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true }}
        style={{ background: 'linear-gradient(135deg, #1e1e1e 0%, #2d2d2d 100%)' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        
        <Suspense fallback={
          <mesh>
            <boxGeometry args={[2, 2, 2]} />
            <meshStandardMaterial color="#333333" wireframe />
          </mesh>
        }>
          <HelmetModel 
            modelPath={modelPath} 
            colors={colors}
            isRotating={isRotating}
          />
        </Suspense>
        
        {enableControls && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minDistance={3}
            maxDistance={10}
            autoRotate={isRotating}
            autoRotateSpeed={0.5}
          />
        )}
        
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}

