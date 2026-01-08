import { Canvas, useLoader } from '@react-three/fiber'
import { OrbitControls, Text } from '@react-three/drei'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader'
import { Suspense, useMemo, useState } from 'react'
import './Model3D.css'

// Import the STL file
import stlPath from '../assets/models/model.stl?url'

function HygroSphereSTL() {
  // Load the STL geometry
  const geometry = useLoader(STLLoader, stlPath)
  
  // Center the geometry and compute normals
  const centeredGeometry = useMemo(() => {
    geometry.center()
    geometry.computeVertexNormals()
    return geometry
  }, [geometry])

  return (
    <mesh 
      geometry={centeredGeometry}
      scale={0.02}
      rotation={[0, 0, 0]} // Flat orientation - no rotation
    >
      <meshStandardMaterial 
        color="#0EA5E9"
        metalness={0.3}
        roughness={0.4}
      />
    </mesh>
  )
}

// Clickable hotspot marker component
function Hotspot({ position, label, componentKey, onSelect, isSelected }) {
  const [hovered, setHovered] = useState(false)
  
  return (
    <group position={position}>
      {/* Glowing sphere marker - larger size, yellow/orange color */}
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => onSelect(componentKey)}
        scale={hovered ? 1.3 : 1}
      >
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial 
          color={isSelected ? '#FF6B35' : hovered ? '#FFDD44' : '#FCD34D'}
          emissive={isSelected ? '#FF6B35' : hovered ? '#FFDD44' : '#FCD34D'}
          emissiveIntensity={hovered || isSelected ? 1.2 : 0.8}
          transparent
          opacity={0.95}
        />
      </mesh>
      
      {/* Outer ring for visibility */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.22, 0.025, 8, 24]} />
        <meshStandardMaterial 
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={0.6}
          transparent
          opacity={0.9}
        />
      </mesh>
      
      {/* Label on hover */}
      {hovered && (
        <Text
          position={[0.35, 0.2, 0]}
          fontSize={0.15}
          color="#FF6B35"
          anchorX="left"
          fontWeight="bold"
        >
          {label}
        </Text>
      )}
    </group>
  )
}

// Hotspots overlay component
function HotspotMarkers({ onSelect, selectedComponent }) {
  // Hotspot positions - snapped to component surfaces
  const hotspots = [
    { key: 'condensation', label: 'Condensation Module', position: [0, 1, -1] }, // On cylinder surface
    { key: 'sodis', label: 'SODIS Chamber', position: [0, -1.1, 0.5] },             // On horizontal chamber
    { key: 'storage', label: 'Storage Tank', position: [0, -0.9, -0.4] },           // On main body surface
  ]

  return (
    <group>
      {hotspots.map((hotspot) => (
        <Hotspot
          key={hotspot.key}
          position={hotspot.position}
          label={hotspot.label}
          componentKey={hotspot.key}
          onSelect={onSelect}
          isSelected={selectedComponent === hotspot.key}
        />
      ))}
    </group>
  )
}

// Loading fallback component
function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#0EA5E9" wireframe />
    </mesh>
  )
}

function Model3D() {
  const [selectedComponent, setSelectedComponent] = useState(null)

  const componentDetails = {
    condensation: {
      title: 'Condensation Module',
      specs: [
        '1.2m fibre-cement cylinder',
        'BaSO₄ ultra-white paint (radiative cooling)',
        '6-9°C temperature drop',
        '40-80 ml/hour yield',
        '1-2 L/day per unit'
      ],
      description: 'Uses radiative cooling and patterned hydrophilic/hydrophobic mesh to capture atmospheric moisture.'
    },
    sodis: {
      title: 'SODIS Chamber',
      specs: [
        'Horizontal transparent chamber',
        'Mylar reflector base',
        '3-4 hour disinfection time',
        '3.5-4 log reduction in E. coli',
        'UV-A exposure maximized'
      ],
      description: 'Accelerated solar disinfection using increased surface area and reduced depth for faster pathogen elimination.'
    },
    storage: {
      title: 'Storage Tank',
      specs: [
        'Black-coated compostable resin',
        'Preheats water naturally',
        'Ballcock float valve',
        '0.45 L/hr flow rate',
        '24-hour pressure tested'
      ],
      description: 'Stores condensed water and preheats it before flowing to the SODIS chamber for purification.'
    }
  }

  return (
    <div className="model-3d-container">
      <div className="model-canvas-wrapper">
        <Canvas camera={{ position: [5, 3, 5], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <directionalLight position={[-5, 3, -5]} intensity={0.5} />
          <pointLight position={[0, 5, 0]} intensity={0.3} />
          <Suspense fallback={<LoadingFallback />}>
            <HygroSphereSTL />
            <HotspotMarkers 
              onSelect={setSelectedComponent} 
              selectedComponent={selectedComponent}
            />
          </Suspense>
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            minDistance={2}
            maxDistance={12}
          />
        </Canvas>
        <div className="model-instructions">
          Click and drag to rotate • Scroll to zoom • Click markers for details
        </div>
      </div>

      {selectedComponent && (
        <div className="component-detail-panel">
          <button 
            className="close-panel"
            onClick={() => setSelectedComponent(null)}
          >
            ✕
          </button>
          <h3>{componentDetails[selectedComponent].title}</h3>
          <p className="component-description">
            {componentDetails[selectedComponent].description}
          </p>
          <div className="component-specs">
            <h4>Technical Specifications:</h4>
            <ul>
              {componentDetails[selectedComponent].specs.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default Model3D
