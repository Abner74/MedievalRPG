export default function HeroModel() {
  return (
    <group>
      <mesh castShadow position={[0, 1.08, 0]}>
        <boxGeometry args={[0.72, 0.9, 0.42]} />
        <meshStandardMaterial color="#3f5263" roughness={0.82} />
      </mesh>

      <mesh castShadow position={[0, 1.58, -0.02]} scale={[1, 0.78, 0.82]}>
        <coneGeometry args={[0.48, 0.7, 7]} />
        <meshStandardMaterial color="#4f7048" flatShading roughness={0.9} />
      </mesh>

      <mesh castShadow position={[0, 1.92, 0]}>
        <dodecahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial color="#d5aa78" flatShading roughness={0.85} />
      </mesh>

      <mesh castShadow position={[0, 1.98, 0.29]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.055, 0.12, 5]} />
        <meshStandardMaterial color="#d5aa78" flatShading roughness={0.85} />
      </mesh>

      <mesh castShadow position={[0, 1.28, 0]}>
        <boxGeometry args={[0.76, 0.09, 0.46]} />
        <meshStandardMaterial color="#6d4b32" roughness={0.9} />
      </mesh>

      <mesh castShadow position={[-0.48, 1.05, 0]} rotation={[0, 0, -0.12]}>
        <cylinderGeometry args={[0.09, 0.11, 0.82, 6]} />
        <meshStandardMaterial color="#d5aa78" flatShading roughness={0.85} />
      </mesh>

      <mesh castShadow position={[0.48, 1.05, 0]} rotation={[0, 0, 0.12]}>
        <cylinderGeometry args={[0.09, 0.11, 0.82, 6]} />
        <meshStandardMaterial color="#d5aa78" flatShading roughness={0.85} />
      </mesh>

      <mesh castShadow position={[-0.23, 0.38, 0]} rotation={[0, 0, 0.02]}>
        <boxGeometry args={[0.26, 0.7, 0.28]} />
        <meshStandardMaterial color="#46525f" roughness={0.88} />
      </mesh>

      <mesh castShadow position={[0.23, 0.38, 0]} rotation={[0, 0, -0.02]}>
        <boxGeometry args={[0.26, 0.7, 0.28]} />
        <meshStandardMaterial color="#46525f" roughness={0.88} />
      </mesh>

      <mesh castShadow position={[-0.23, 0.08, 0.08]}>
        <boxGeometry args={[0.31, 0.16, 0.44]} />
        <meshStandardMaterial color="#5d4432" roughness={0.92} />
      </mesh>

      <mesh castShadow position={[0.23, 0.08, 0.08]}>
        <boxGeometry args={[0.31, 0.16, 0.44]} />
        <meshStandardMaterial color="#5d4432" roughness={0.92} />
      </mesh>

      <mesh castShadow position={[-0.7, 1.05, 0.18]} rotation={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.07, 8]} />
        <meshStandardMaterial
          color="#8b9a78"
          flatShading
          roughness={0.78}
        />
      </mesh>

      <mesh castShadow position={[0.65, 0.86, 0.42]} rotation={[0.1, 0, -0.04]}>
        <boxGeometry args={[0.07, 1.15, 0.07]} />
        <meshStandardMaterial
          color="#bfc5c7"
          metalness={0.55}
          roughness={0.38}
        />
      </mesh>

      <mesh castShadow position={[0.65, 1.52, 0.42]}>
        <boxGeometry args={[0.14, 0.16, 0.09]} />
        <meshStandardMaterial color="#a98245" roughness={0.7} />
      </mesh>
    </group>
  )
}
