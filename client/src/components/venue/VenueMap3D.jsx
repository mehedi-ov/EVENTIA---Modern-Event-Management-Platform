import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Environment } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Expand, Compass, Users, MapPin } from 'lucide-react';
import * as THREE from 'three';

const VenueModel = ({ venueType, position = [0, 0, 0] }) => {
  // REMOVED all GLTF model loading - using primitive shapes only
  return (
    <group position={position}>
      {/* Base structure */}
      <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
        <cylinderGeometry args={[3, 3, 1, 16]} />
        <meshStandardMaterial color="#2A2A4A" metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Main building */}
      <mesh castShadow receiveShadow position={[0, 1.5, 0]}>
        <boxGeometry args={[4, 2, 4]} />
        <meshStandardMaterial color="#3A3A5A" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Roof/Canopy */}
      <mesh castShadow receiveShadow position={[0, 3, 0]}>
        <cylinderGeometry args={[2.5, 3, 0.5, 8]} />
        <meshStandardMaterial color="#C9A36E" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Entrance */}
      <mesh castShadow receiveShadow position={[0, 0.5, 2]}>
        <boxGeometry args={[1.5, 1, 0.2]} />
        <meshStandardMaterial color="#00E1D9" emissive="#00E1D9" emissiveIntensity={0.3} />
      </mesh>
      
      {/* Decorative elements */}
      <mesh castShadow receiveShadow position={[-1.5, 2, -1.5]}>
        <cylinderGeometry args={[0.2, 0.2, 2, 8]} />
        <meshStandardMaterial color="#4ECDC4" metalness={0.8} roughness={0.1} />
      </mesh>
      
      <mesh castShadow receiveShadow position={[1.5, 2, -1.5]}>
        <cylinderGeometry args={[0.2, 0.2, 2, 8]} />
        <meshStandardMaterial color="#4ECDC4" metalness={0.8} roughness={0.1} />
      </mesh>
    </group>
  );
};

const FloatingSection = ({ position, color, capacity, name, isSelected, onClick }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} castShadow onClick={onClick}>
        <cylinderGeometry args={[0.8, 0.8, 0.2, 16]} />
        <meshStandardMaterial 
          color={isSelected ? '#00E1D9' : color} 
          emissive={isSelected ? '#00E1D9' : color}
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      <Text
        position={[0, 0.3, 0]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>
      
      <Text
        position={[0, -0.3, 0]}
        fontSize={0.15}
        color="#C9A36E"
        anchorX="center"
        anchorY="middle"
      >
        {capacity}
      </Text>
    </group>
  );
};

const VenueMap3D = ({ venueData, onSectionSelect }) => {
  const [selectedSection, setSelectedSection] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const sections = [
    { id: 'vip', name: 'VIP', capacity: '50', color: '#C9A36E', position: [-3, 0, 0] },
    { id: 'premium', name: 'Premium', capacity: '100', color: '#00E1D9', position: [0, 0, 2] },
    { id: 'general', name: 'General', capacity: '500', color: '#4F46E5', position: [3, 0, 0] },
    { id: 'balcony', name: 'Balcony', capacity: '200', color: '#EC4899', position: [0, 2, -2] }
  ];

  const handleSectionClick = (section) => {
    setSelectedSection(section.id);
    onSectionSelect?.(section);
  };

  return (
    <div className={`bg-glass-dark rounded-2xl overflow-hidden ${isFullscreen ? 'fixed inset-0 z-50' : 'gold-border'}`}>
      {/* Header Controls */}
      <div className="flex justify-between items-center p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <Compass className="w-6 h-6 text-gold-accent" />
          <div>
            <h3 className="font-semibold text-white">3D Venue Map</h3>
            <p className="text-gray-400 text-sm">Interactive venue layout</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <Expand className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Map Container */}
      <div className={`${isFullscreen ? 'h-screen' : 'h-96'} relative`}>
        <Canvas shadows camera={{ position: [10, 8, 10], fov: 50 }}>
          <color attach="background" args={['#0C0C12']} />
          
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          
          <pointLight position={[0, 5, 0]} intensity={0.5} color="#00E1D9" />
          <pointLight position={[5, 3, 5]} intensity={0.3} color="#C9A36E" />
          
          {/* Main Venue */}
          <VenueModel venueType={venueData?.type || 'conference'} />
          
          {/* Sections */}
          {sections.map((section) => (
            <FloatingSection
              key={section.id}
              {...section}
              isSelected={selectedSection === section.id}
              onClick={() => handleSectionClick(section)}
            />
          ))}
          
          {/* Floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
            <planeGeometry args={[20, 20]} />
            <meshStandardMaterial color="#1A1A2E" roughness={0.8} metalness={0.2} />
          </mesh>
          
          {/* Grid helper for reference */}
          <gridHelper args={[20, 20, '#00E1D9', '#00E1D9']} position={[0, -1, 0]} />
          
          {/* Controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={20}
          />
          
          {/* Environment */}
          <Environment preset="dawn" />
        </Canvas>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-glass-dark/80 backdrop-blur-sm rounded-xl p-4 border border-white/10">
          <h4 className="font-semibold text-white mb-2">Venue Sections</h4>
          <div className="space-y-2">
            {sections.map((section) => (
              <div key={section.id} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: section.color }}
                ></div>
                <span className="text-white text-sm">{section.name}</span>
                <span className="text-gray-400 text-xs">({section.capacity})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Section Info */}
        {selectedSection && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-4 right-4 bg-glass-dark/80 backdrop-blur-sm rounded-xl p-4 border border-gold-accent/50 max-w-xs"
          >
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-gold-accent" />
              <h4 className="font-semibold text-white">
                {sections.find(s => s.id === selectedSection)?.name}
              </h4>
            </div>
            <div className="space-y-1 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Capacity: {sections.find(s => s.id === selectedSection)?.capacity} people
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gold-accent"></div>
                Premium viewing experience
              </div>
            </div>
          </motion.div>
        )}

        {/* Instructions */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-glass-dark/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10">
          <p className="text-white text-sm">Click on sections to select</p>
        </div>
      </div>
    </div>
  );
};

export default VenueMap3D;