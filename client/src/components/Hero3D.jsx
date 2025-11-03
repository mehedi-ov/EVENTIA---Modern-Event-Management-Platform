import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  OrbitControls,
  Sparkles
} from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// ==================== Quantum Particle Field =====================
const QuantumParticleField = ({ count = 2000 }) => {
  const points = useRef();
  const positions = useRef(new Float32Array(count * 3));
  const colors = useRef(new Float32Array(count * 3));
  const sizes = useRef(new Float32Array(count));
  const speeds = useRef(new Float32Array(count));

  useEffect(() => {
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = Math.random() ** 0.7 * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions.current[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions.current[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions.current[i3 + 2] = radius * Math.cos(phi);

      const hue = (i / count) * 0.8 + 0.5;
      const color = new THREE.Color().setHSL(hue, 0.9, 0.6);
      colors.current[i3] = color.r;
      colors.current[i3 + 1] = color.g;
      colors.current[i3 + 2] = color.b;

      sizes.current[i] = Math.random() * 0.08 + 0.02;
      speeds.current[i] = Math.random() * 2 + 0.5;
    }
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      const time = state.clock.elapsedTime;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const speed = speeds.current[i];
        const wave = Math.sin(time * speed + i * 0.1) * 0.3;
        positions.current[i3] += Math.sin(time + i) * 0.01 * wave;
        positions.current[i3 + 1] += Math.cos(time + i) * 0.01 * wave;
        positions.current[i3 + 2] += Math.sin(time * 0.7 + i) * 0.01 * wave;
      }
      points.current.rotation.y = time * 0.05;
      points.current.rotation.x = Math.sin(time * 0.03) * 0.1;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions.current}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors.current}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// ==================== Crystal Cluster =====================
const CrystalCluster = () => {
  const groupRef = useRef();
  const crystalsRef = useRef([]);
  const [hovered, setHovered] = useState(false);

  const crystalConfigs = [
    { position: [0, 0, 0], scale: 1.2, color: '#FF6B6B', speed: 1 },
    { position: [1.5, 0.8, 0.5], scale: 0.8, color: '#4ECDC4', speed: 1.3 },
    { position: [-1.2, 1.1, -0.3], scale: 0.7, color: '#45B7D1', speed: 0.9 },
    { position: [0.8, -1.3, 0.7], scale: 0.9, color: '#96CEB4', speed: 1.1 },
    { position: [-0.5, -0.7, -1.2], scale: 0.6, color: '#FFEAA7', speed: 1.4 },
  ];

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      crystalsRef.current.forEach((crystal, index) => {
        if (crystal) {
          const config = crystalConfigs[index];
          const pulse = Math.sin(time * config.speed) * 0.1 + 1;

          crystal.rotation.x = time * config.speed * 0.3;
          crystal.rotation.y = time * config.speed * 0.4;
          crystal.scale.setScalar(
            config.scale * (hovered ? pulse * 1.2 : pulse)
          );
        }
      });
      groupRef.current.rotation.y = time * 0.2;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {crystalConfigs.map((config, index) => (
        <mesh
          key={index}
          ref={(el) => (crystalsRef.current[index] = el)}
          position={config.position}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color={config.color}
            transmission={0.8}
            opacity={0.9}
            roughness={0.1}
            metalness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
            transparent
            ior={1.5}
            thickness={2}
          />
          <Sparkles
            count={10}
            scale={1.5}
            size={1}
            speed={0.2}
            color={config.color}
          />
        </mesh>
      ))}
    </group>
  );
};

// ==================== Dynamic Nebula =====================
const DynamicNebula = () => {
  const nebulaRef = useRef();
  useFrame((state) => {
    if (nebulaRef.current) {
      const time = state.clock.elapsedTime;
      nebulaRef.current.rotation.y = time * 0.02;
      nebulaRef.current.rotation.x = Math.sin(time * 0.01) * 0.1;
    }
  });

  return (
    <mesh ref={nebulaRef} scale={[20, 20, 20]}>
      <sphereGeometry args={[1, 32, 32]} />
      <shaderMaterial
        transparent
        opacity={0.35}
        side={THREE.BackSide}
        vertexShader={`
          varying vec3 vPosition;
          void main() {
            vPosition = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float time;
          varying vec3 vPosition;
          void main() {
            vec3 pos = vPosition;
            float noise = sin(pos.x * 10.0 + time) * cos(pos.y * 8.0 + time) * sin(pos.z * 12.0 + time);
            vec3 color1 = vec3(0.2, 0.1, 0.4);
            vec3 color2 = vec3(0.15, 0.4, 0.8);
            vec3 finalColor = mix(color1, color2, noise * 0.5 + 0.5);
            gl_FragColor = vec4(finalColor, 0.3);
          }
        `}
        uniforms={{
          time: { value: 0 }
        }}
      />
    </mesh>
  );
};

// ==================== Hero Section =====================
const Hero3D = () => {
  const containerRef = useRef();
  const { currentUser } = useAuth();

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-gradient-to-br from-[#090921] via-[#0B102E] to-[#070710] overflow-hidden"
    >
      <Canvas
        camera={{
          position: [0, 0, 10],
          fov: 60,
          near: 0.1,
          far: 1000,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <color attach="background" args={['#000010']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.2} color="#4ECDC4" />
        <pointLight position={[-10, -10, 10]} intensity={1.2} color="#FF6B6B" />
        <Environment preset="night" />
        <QuantumParticleField count={1500} />
        <DynamicNebula />
        <CrystalCluster />
        <Sparkles
          count={150}
          scale={25}
          size={3}
          speed={0.6}
          opacity={0.8}
          color="#FFFFFF"
        />
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.6}
          minDistance={5}
          maxDistance={20}
        />
      </Canvas>

      {/* Fade mask for readability */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0)_70%)] z-0" />

      {/* Text Overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div className="text-center px-4 max-w-6xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative text-8xl md:text-9xl font-black mb-6 leading-none"
          >
            <span className="absolute inset-0 blur-3xl opacity-40 bg-[radial-gradient(circle,rgba(0,255,255,0.6),transparent_60%)]"></span>
            <span
              style={{
                background: 'linear-gradient(45deg,#ffffff,#a5f6ff,#7aa0ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
              className="relative z-10 drop-shadow-[0_0_25px_rgba(0,255,255,0.4)]"
            >
              EVENTIA
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-lg md:text-2xl text-white font-medium tracking-widest mb-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]"
          >
            WHERE MOMENTS BECOME LEGENDS
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center pointer-events-auto"
          >
            <Link
              to="/events"
              className="px-8 py-4 bg-[#FFD166] text-gray-900 font-bold rounded-xl hover:shadow-[0_0_20px_rgba(255,215,0,0.6)] transition-all flex items-center gap-2"
            >
              Explore Events <ArrowRight className="w-5 h-5" />
            </Link>

            {!currentUser && (
              <Link
                to="/signup"
                className="px-8 py-4 border border-[#00FFFF] text-[#00FFFF] font-bold rounded-xl hover:bg-[#00FFFF]/10 hover:shadow-[0_0_20px_rgba(0,255,255,0.6)] transition-all"
              >
                Get Started Free
              </Link>
            )}

            {currentUser && (
              <Link
                to="/host"
                className="px-8 py-4 border border-[#7DF9FF] text-[#7DF9FF] font-bold rounded-xl hover:bg-[#7DF9FF]/10 hover:shadow-[0_0_20px_rgba(125,249,255,0.5)] transition-all"
              >
                Host Now
              </Link>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero3D;