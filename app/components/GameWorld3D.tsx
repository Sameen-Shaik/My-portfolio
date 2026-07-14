"use client";

import { Float, Html, Sky, Sparkles, Stars } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export const worldNodes = [
  { position: [-18, 0, 2] as const, name: "The Observatory", color: "#f4c85b" },
  { position: [-11, 0, -1] as const, name: "Mobility Gardens", color: "#80d668" },
  { position: [-4, 0, 1] as const, name: "Vision Foundry", color: "#f06445" },
  { position: [4, 0, -1] as const, name: "Whispering Archive", color: "#9d7af2" },
  { position: [12, 0, 1] as const, name: "Data Citadel", color: "#44cae9" },
  { position: [20, 0, -1] as const, name: "Signal Spire", color: "#ec78b2" },
];

export const skillNodes = [
  { position: [-15, 1.15, -1.4] as const, label: "PYTHON" },
  { position: [-9, 1.15, 2.1] as const, label: "XGBOOST" },
  { position: [-6, 1.15, -1.5] as const, label: "PYTORCH" },
  { position: [-1, 1.15, 2.2] as const, label: "FASTAPI" },
  { position: [6.5, 1.15, 1.5] as const, label: "RAG" },
  { position: [9.5, 1.15, -1.7] as const, label: "SQL" },
  { position: [15, 1.15, 2.1] as const, label: "DOCKER" },
  { position: [18, 1.15, -2] as const, label: "DJANGO" },
];

export const gameControls = new Set<string>();

type WorldProps = {
  target: number | null;
  collected: Set<number>;
  onArrive: () => void;
  onNear: (index: number | null) => void;
  onOpen: (index: number) => void;
  onCollect: (index: number) => void;
};

function RockIsland({ x, z, color, scale = 1 }: { x: number; z: number; color: string; scale?: number }) {
  const rocks = useMemo(() => Array.from({ length: 11 }, (_, index) => ({
    angle: index / 11 * Math.PI * 2,
    radius: 2.6 + (index % 3) * .3,
    size: .65 + (index % 4) * .13,
  })), []);
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh receiveShadow position={[0, -.35, 0]}>
        <cylinderGeometry args={[3.35, 2.72, .75, 9]} />
        <meshStandardMaterial color={color} roughness={.82} />
      </mesh>
      <mesh position={[0, -1.65, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[2.7, 2.8, 8]} />
        <meshStandardMaterial color="#35415b" roughness={.95} flatShading />
      </mesh>
      {rocks.map((rock, index) => (
        <mesh key={index} position={[Math.cos(rock.angle) * rock.radius, -.5, Math.sin(rock.angle) * rock.radius]} rotation={[index * .2, rock.angle, index * .1]} castShadow>
          <dodecahedronGeometry args={[rock.size, 0]} />
          <meshStandardMaterial color={index % 2 ? "#44516b" : "#53617b"} roughness={1} flatShading />
        </mesh>
      ))}
      <mesh receiveShadow position={[0, .06, 0]}>
        <cylinderGeometry args={[2.86, 3.05, .2, 10]} />
        <meshStandardMaterial color="#809565" roughness={.95} flatShading />
      </mesh>
    </group>
  );
}

function Bridge({ from, to }: { from: readonly [number, number, number]; to: readonly [number, number, number] }) {
  const midpoint = new THREE.Vector3().addVectors(new THREE.Vector3(...from), new THREE.Vector3(...to)).multiplyScalar(.5);
  const length = new THREE.Vector3(...from).distanceTo(new THREE.Vector3(...to));
  const angle = Math.atan2(to[2] - from[2], to[0] - from[0]);
  return (
    <group position={[midpoint.x, .13, midpoint.z]} rotation={[0, -angle, 0]}>
      <mesh receiveShadow>
        <boxGeometry args={[length - 4.3, .18, 1.25]} />
        <meshStandardMaterial color="#d8cfb4" roughness={.9} />
      </mesh>
      {Array.from({ length: Math.max(3, Math.floor(length - 4.3)) }, (_, index) => (
        <mesh key={index} position={[-(length - 5.2) / 2 + index, .12, 0]}>
          <boxGeometry args={[.07, .12, 1.28]} />
          <meshStandardMaterial color="#8f805f" />
        </mesh>
      ))}
    </group>
  );
}

function Tree({ position, color = "#65a45c", scale = 1 }: { position: [number, number, number]; color?: string; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, .65, 0]}><cylinderGeometry args={[.11, .16, 1.3, 6]} /><meshStandardMaterial color="#75543b" /></mesh>
      <mesh castShadow position={[0, 1.45, 0]}><icosahedronGeometry args={[.62, 0]} /><meshStandardMaterial color={color} roughness={.9} flatShading /></mesh>
      <mesh castShadow position={[.28, 1.25, .1]}><icosahedronGeometry args={[.4, 0]} /><meshStandardMaterial color={color} roughness={.9} flatShading /></mesh>
    </group>
  );
}

function Observatory() {
  return (
    <group position={[-18, .15, 2]}>
      <mesh castShadow position={[0, .6, 0]}><cylinderGeometry args={[1.15, 1.3, 1.2, 10]} /><meshStandardMaterial color="#e7dcc1" /></mesh>
      <mesh castShadow position={[0, 1.3, 0]}><sphereGeometry args={[1.05, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#355481" metalness={.45} roughness={.35} /></mesh>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[Math.cos(i * Math.PI / 2) * .72, 1.6, Math.sin(i * Math.PI / 2) * .72]} rotation={[0, -i * Math.PI / 2, -.55]} castShadow><cylinderGeometry args={[.15, .22, 1.3, 10]} /><meshStandardMaterial color="#d6a945" metalness={.65} roughness={.25} /></mesh>)}
      <Tree position={[-1.8, 0, .7]} /><Tree position={[1.6, 0, -1.1]} scale={.8} />
    </group>
  );
}

function MobilityGarden() {
  return (
    <group position={[-11, .18, -1]}>
      {([[-1.2, 0, -.5], [.8, 0, -.9], [.4, 0, 1]] as [number, number, number][]).map((position, index) => (
        <group key={index} position={position}>
          <mesh receiveShadow><cylinderGeometry args={[.72, .82, .18, 16]} /><meshStandardMaterial color="#dce1c5" /></mesh>
          <mesh position={[0,.15,0]} rotation={[-Math.PI/2,0,0]}><torusGeometry args={[.42,.07,8,20]} /><meshStandardMaterial color="#50b975" emissive="#1b5b42" emissiveIntensity={.4} /></mesh>
          <Float speed={2 + index}><mesh position={[0,.75,0]}><sphereGeometry args={[.18,12,12]} /><meshStandardMaterial color="#9df2b0" emissive="#54cc78" emissiveIntensity={1.4} /></mesh></Float>
        </group>
      ))}
      <Tree position={[-2, 0, 1]} /><Tree position={[1.8, 0, .3]} scale={.8} />
    </group>
  );
}

function VisionFoundry() {
  const scanner = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => { if (scanner.current) scanner.current.position.z = Math.sin(clock.elapsedTime * 1.6) * 1.35; });
  return (
    <group position={[-4, .2, 1]}>
      <mesh castShadow position={[0,.45,0]}><cylinderGeometry args={[1.7,1.9,.9,8]} /><meshStandardMaterial color="#3a3440" metalness={.5} roughness={.5} /></mesh>
      <mesh position={[0,.92,0]} rotation={[-Math.PI/2,0,0]}><torusGeometry args={[1.2,.18,10,28]} /><meshStandardMaterial color="#e54e38" emissive="#9b1e17" emissiveIntensity={1.1} /></mesh>
      {[0, 1, 2].map((i) => <mesh key={i} castShadow position={[-1.2 + i * 1.2,1.45,-.7 + (i%2)*1.3]}><cylinderGeometry args={[.27,.34,1.7,8]} /><meshStandardMaterial color="#5b3b40" metalness={.65} /><mesh position={[0,.93,0]}><sphereGeometry args={[.2,10,10]} /><meshStandardMaterial color="#ff765a" emissive="#ff3c25" emissiveIntensity={2} /></mesh></mesh>)}
      <mesh ref={scanner} position={[0,1.05,0]}><boxGeometry args={[3.1,.04,.12]} /><meshBasicMaterial color="#ffffff" transparent opacity={.9} /></mesh>
      <Sparkles count={18} scale={[3.2,1.8,3.2]} color="#ff6c4f" size={2} speed={.5} />
    </group>
  );
}

function ArchiveGrove() {
  return (
    <group position={[4, .15, -1]}>
      <Tree position={[-1.5,0,.5]} color="#9d66c8" scale={1.2} /><Tree position={[1.5,0,-.8]} color="#ac78d8" /><Tree position={[.7,0,1.45]} color="#7f5abb" scale={.75} />
      <Float speed={1.8} rotationIntensity={.5} floatIntensity={.7}>
        <mesh position={[0,1.05,0]} rotation={[0,.4,0]} castShadow><octahedronGeometry args={[.7,0]} /><meshStandardMaterial color="#b28aff" emissive="#7552dd" emissiveIntensity={1.8} metalness={.25} roughness={.2} /></mesh>
      </Float>
      {[0,1,2,3].map((i) => <Float key={i} speed={1.2+i*.2}><mesh position={[Math.cos(i*1.6)*1.4,1.2+i*.18,Math.sin(i*1.6)*1.25]} rotation={[.2,i,.25]}><boxGeometry args={[.55,.08,.75]} /><meshStandardMaterial color={i%2 ? "#d7c4ee" : "#8769bd"} /></mesh></Float>)}
      <Sparkles count={24} scale={[3.5,2.5,3.5]} color="#c4a6ff" size={2} speed={.35} />
    </group>
  );
}

function DataCitadel() {
  return (
    <group position={[12, .16, 1]}>
      <mesh position={[0,.22,0]}><cylinderGeometry args={[1.75,1.9,.35,12]} /><meshStandardMaterial color="#b6d9d9" metalness={.25} /></mesh>
      {[0,1,2,3,4].map((i) => <group key={i} rotation={[0,i*Math.PI*.4,0]}><mesh castShadow position={[0,1.25,-1.3]}><boxGeometry args={[.48,1.8,.18]} /><meshStandardMaterial color="#3db6ce" emissive="#197c99" emissiveIntensity={.7} metalness={.45} /></mesh><mesh position={[0,1.3,-1.19]}><planeGeometry args={[.3,1.25]} /><meshBasicMaterial color="#8ff3ff" transparent opacity={.75} /></mesh></group>)}
      <mesh position={[0,.75,0]}><sphereGeometry args={[.48,16,16]} /><meshStandardMaterial color="#7ee8f4" emissive="#2abed3" emissiveIntensity={1.6} transparent opacity={.9} /></mesh>
      <Sparkles count={18} scale={[3,2.3,3]} color="#8befff" size={2} speed={.45} />
    </group>
  );
}

function SignalSpire() {
  const rings = useRef<THREE.Group>(null);
  useFrame((_, delta) => { if (rings.current) rings.current.rotation.y += delta * .55; });
  return (
    <group position={[20, .15, -1]}>
      <mesh castShadow position={[0,.55,0]}><cylinderGeometry args={[1.25,1.6,1.1,10]} /><meshStandardMaterial color="#d7b9c9" /></mesh>
      <mesh castShadow position={[0,2.35,0]}><cylinderGeometry args={[.3,.58,3.1,10]} /><meshStandardMaterial color="#b0447d" metalness={.45} roughness={.35} /></mesh>
      <group ref={rings} position={[0,3.25,0]} rotation={[Math.PI/2,0,0]}>{[0,1,2].map((i)=><mesh key={i} scale={1+i*.45}><torusGeometry args={[.68,.055,8,28]} /><meshStandardMaterial color="#ff92c4" emissive="#f04f9b" emissiveIntensity={2} /></mesh>)}</group>
      <mesh position={[0,4.05,0]}><sphereGeometry args={[.2,12,12]} /><meshStandardMaterial color="#fff1a6" emissive="#ffdf68" emissiveIntensity={3} /></mesh>
      <Tree position={[-1.6,0,.5]} color="#d26b9e" /><Tree position={[1.5,0,-.7]} color="#e27cae" scale={.8} />
    </group>
  );
}

function Portal({ index, onOpen }: { index: number; onOpen: (index: number) => void }) {
  const ring = useRef<THREE.Group>(null);
  const node = worldNodes[index];
  useFrame(({ clock }, delta) => { if (ring.current) { ring.current.rotation.y += delta * .65; ring.current.position.y = 1.05 + Math.sin(clock.elapsedTime * 1.8 + index) * .08; } });
  return (
    <group position={[node.position[0], .1, node.position[2] - 1.9]}>
      <group ref={ring}>
        <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[.58,.09,10,30]} /><meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={1.7} metalness={.35} /></mesh>
        <mesh rotation={[Math.PI/2,0,0]}><circleGeometry args={[.48,32]} /><meshBasicMaterial color={node.color} transparent opacity={.2} side={THREE.DoubleSide} /></mesh>
      </group>
      <Html center position={[0,2.1,0]} distanceFactor={9} occlude={false}>
        <button className="world-label" style={{ "--node": node.color } as React.CSSProperties} onClick={(event) => { event.stopPropagation(); onOpen(index); }}>
          <i>{String(index).padStart(2,"0")}</i><span>{node.name}</span>
        </button>
      </Html>
      <pointLight color={node.color} intensity={2.2} distance={4} position={[0,1,0]} />
    </group>
  );
}

function SkillCrystal({ index, collected, onCollect }: { index: number; collected: boolean; onCollect: (index: number) => void }) {
  const item = skillNodes[index];
  if (collected) return null;
  return (
    <Float speed={2.4} rotationIntensity={1.4} floatIntensity={.6} position={item.position}>
      <group onClick={(event) => { event.stopPropagation(); onCollect(index); }}>
        <mesh castShadow><octahedronGeometry args={[.24,0]} /><meshStandardMaterial color="#7df3ff" emissive="#28cfe5" emissiveIntensity={2.3} metalness={.4} roughness={.15} /></mesh>
        <pointLight color="#5eeeff" intensity={1.2} distance={2} />
        <Html center position={[0,.55,0]} distanceFactor={10}><span className="crystal-label">{item.label}</span></Html>
      </group>
    </Float>
  );
}

function Explorer({ target, onArrive, onNear, onCollect, collected }: Omit<WorldProps, "onOpen">) {
  const player = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const armLeft = useRef<THREE.Group>(null);
  const armRight = useRef<THREE.Group>(null);
  const legLeft = useRef<THREE.Group>(null);
  const legRight = useRef<THREE.Group>(null);
  const drone = useRef<THREE.Group>(null);
  const targetRef = useRef(target);
  const callbacks = useRef({ onArrive, onNear, onCollect });
  const collectedRef = useRef(collected);
  const nearRef = useRef<number | null>(0);
  const { camera } = useThree();
  useEffect(() => { targetRef.current = target; }, [target]);
  useEffect(() => { callbacks.current = { onArrive, onNear, onCollect }; }, [onArrive, onNear, onCollect]);
  useEffect(() => { collectedRef.current = collected; }, [collected]);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(key)) { event.preventDefault(); gameControls.add(key); targetRef.current = null; }
    };
    const up = (event: KeyboardEvent) => gameControls.delete(event.key.toLowerCase());
    window.addEventListener("keydown", down); window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);

  useFrame(({ clock }, delta) => {
    if (!player.current) return;
    let dx = 0; let dz = 0;
    if (gameControls.has("a") || gameControls.has("arrowleft")) dx -= 1;
    if (gameControls.has("d") || gameControls.has("arrowright")) dx += 1;
    if (gameControls.has("w") || gameControls.has("arrowup")) dz -= 1;
    if (gameControls.has("s") || gameControls.has("arrowdown")) dz += 1;
    if (targetRef.current !== null) {
      const destination = worldNodes[targetRef.current].position;
      const tx = destination[0] - player.current.position.x;
      const tz = destination[2] - 1.8 - player.current.position.z;
      const distance = Math.hypot(tx,tz);
      if (distance > .25) { dx = tx/distance; dz = tz/distance; }
      else { targetRef.current = null; callbacks.current.onArrive(); }
    }
    const moving = dx !== 0 || dz !== 0;
    if (moving) {
      const length = Math.hypot(dx,dz);
      player.current.position.x = THREE.MathUtils.clamp(player.current.position.x + dx/length * delta * 3.7, -21, 22);
      player.current.position.z = THREE.MathUtils.clamp(player.current.position.z + dz/length * delta * 3.7, -3.5, 3.5);
      player.current.rotation.y = THREE.MathUtils.lerp(player.current.rotation.y, Math.atan2(dx,dz), .16);
    }
    const stride = moving ? Math.sin(clock.elapsedTime * 10) * .55 : 0;
    if (armLeft.current) armLeft.current.rotation.x = stride;
    if (armRight.current) armRight.current.rotation.x = -stride;
    if (legLeft.current) legLeft.current.rotation.x = -stride;
    if (legRight.current) legRight.current.rotation.x = stride;
    if (body.current) body.current.position.y = .82 + (moving ? Math.abs(Math.sin(clock.elapsedTime*10))*.06 : Math.sin(clock.elapsedTime*2)*.02);
    if (drone.current) drone.current.position.y = 1.8 + Math.sin(clock.elapsedTime*2.2)*.12;

    const cameraTarget = new THREE.Vector3(player.current.position.x + 5.8, 6.7, player.current.position.z + 8.8);
    camera.position.lerp(cameraTarget, 1 - Math.pow(.002, delta));
    camera.lookAt(player.current.position.x + .8, .45, player.current.position.z - .25);
    let nearest: number | null = null; let nearestDistance = 2.6;
    worldNodes.forEach((node,index) => { const distance = Math.hypot(node.position[0]-player.current!.position.x,node.position[2]-1.8-player.current!.position.z); if(distance<nearestDistance){nearest=index;nearestDistance=distance;} });
    if (nearest !== nearRef.current) { nearRef.current = nearest; callbacks.current.onNear(nearest); }
    skillNodes.forEach((item,index) => { if(!collectedRef.current.has(index) && Math.hypot(item.position[0]-player.current!.position.x,item.position[2]-player.current!.position.z)<.7) callbacks.current.onCollect(index); });
  });

  return (
    <group ref={player} position={[-18,.15,.2]}>
      <group ref={body} position={[0,.82,0]}>
        <mesh castShadow><capsuleGeometry args={[.27,.5,6,12]} /><meshStandardMaterial color="#e9e4d6" roughness={.48} metalness={.15} /></mesh>
        <mesh castShadow position={[0,.64,0]}><sphereGeometry args={[.36,16,12]} /><meshStandardMaterial color="#31476c" roughness={.28} metalness={.52} /></mesh>
        <mesh position={[0,.65,.3]}><sphereGeometry args={[.27,16,8,0,Math.PI*2,0,Math.PI/2]} /><meshStandardMaterial color="#70e7f1" emissive="#2dbfcf" emissiveIntensity={1.2} transparent opacity={.82} metalness={.5} /></mesh>
        <mesh position={[0,.67,.35]}><boxGeometry args={[.2,.045,.035]} /><meshBasicMaterial color="#d7ffff" /></mesh>
        <mesh castShadow position={[0,.85,-.12]}><boxGeometry args={[.54,.12,.32]} /><meshStandardMaterial color="#d8ad4e" metalness={.55} roughness={.35} /></mesh>
        <mesh position={[0,.1,.26]}><circleGeometry args={[.105,16]} /><meshStandardMaterial color="#f06c4f" emissive="#cc3328" emissiveIntensity={1.5} /></mesh>
        <mesh castShadow position={[0,.15,-.28]}><boxGeometry args={[.42,.48,.2]} /><meshStandardMaterial color="#b64c3e" roughness={.45} /></mesh>
        <mesh castShadow position={[-.25,.38,-.05]} rotation={[0,0,.35]}><boxGeometry args={[.55,.11,.38]} /><meshStandardMaterial color="#f06c4f" roughness={.7} /></mesh>
        <group ref={armLeft} position={[-.34,.28,0]}><mesh position={[0,-.27,0]} castShadow><capsuleGeometry args={[.085,.36,5,8]} /><meshStandardMaterial color="#d7dbe0" /></mesh></group>
        <group ref={armRight} position={[.34,.28,0]}><mesh position={[0,-.27,0]} castShadow><capsuleGeometry args={[.085,.36,5,8]} /><meshStandardMaterial color="#d7dbe0" /></mesh></group>
        <group ref={legLeft} position={[-.15,-.38,0]}><mesh position={[0,-.3,0]} castShadow><capsuleGeometry args={[.1,.42,5,8]} /><meshStandardMaterial color="#273956" /></mesh><mesh position={[0,-.58,.08]}><boxGeometry args={[.23,.14,.36]} /><meshStandardMaterial color="#d5a743" /></mesh></group>
        <group ref={legRight} position={[.15,-.38,0]}><mesh position={[0,-.3,0]} castShadow><capsuleGeometry args={[.1,.42,5,8]} /><meshStandardMaterial color="#273956" /></mesh><mesh position={[0,-.58,.08]}><boxGeometry args={[.23,.14,.36]} /><meshStandardMaterial color="#d5a743" /></mesh></group>
      </group>
      <group ref={drone} position={[.85,1.8,.15]}><mesh castShadow><sphereGeometry args={[.18,12,8]} /><meshStandardMaterial color="#f1c654" metalness={.55} roughness={.28} /></mesh><mesh position={[0,0,.17]}><circleGeometry args={[.065,12]} /><meshBasicMaterial color="#71f2ff" /></mesh><mesh rotation={[0,0,Math.PI/2]}><torusGeometry args={[.28,.025,6,18]} /><meshStandardMaterial color="#50668b" metalness={.7} /></mesh><pointLight color="#72efff" intensity={.8} distance={1.4} /></group>
      <pointLight color="#ffe38a" intensity={.6} distance={2.2} position={[0,1.2,0]} />
    </group>
  );
}

function WorldScene(props: WorldProps) {
  return (
    <>
      <color attach="background" args={["#0d1830"]} /><fog attach="fog" args={["#172844",13,42]} />
      <Sky distance={450000} sunPosition={[-6,5,-8]} inclination={.58} azimuth={.18} turbidity={8} rayleigh={1.8} mieCoefficient={.008} mieDirectionalG={.82} />
      <Stars radius={70} depth={30} count={600} factor={2} saturation={.4} fade speed={.25} />
      <ambientLight intensity={1.2} color="#a9c6ff" /><hemisphereLight intensity={1.3} color="#d8e9ff" groundColor="#26324b" />
      <directionalLight castShadow position={[-12,14,8]} intensity={2.6} color="#fff0c9" shadow-mapSize={[2048,2048]} shadow-camera-left={-28} shadow-camera-right={28} shadow-camera-top={16} shadow-camera-bottom={-16} />
      {worldNodes.map((node,index)=><RockIsland key={node.name} x={node.position[0]} z={node.position[2]} color={index===2?"#69514a":index===3?"#665782":index===4?"#537a7b":"#647c58"} scale={index===5?1.08:1} />)}
      {worldNodes.slice(0,-1).map((node,index)=><Bridge key={node.name} from={node.position} to={worldNodes[index+1].position} />)}
      <Observatory /><MobilityGarden /><VisionFoundry /><ArchiveGrove /><DataCitadel /><SignalSpire />
      {worldNodes.map((_,index)=><Portal key={index} index={index} onOpen={props.onOpen} />)}
      {skillNodes.map((_,index)=><SkillCrystal key={index} index={index} collected={props.collected.has(index)} onCollect={props.onCollect} />)}
      <Explorer target={props.target} collected={props.collected} onArrive={props.onArrive} onNear={props.onNear} onCollect={props.onCollect} />
      <Sparkles count={80} scale={[50,8,12]} position={[0,3,0]} color="#c8ddff" size={1.4} speed={.18} opacity={.35} />
    </>
  );
}

export default function GameWorld3D(props: WorldProps) {
  return (
    <Canvas shadows dpr={[1,1.65]} camera={{ position: [-12,6.7,9], fov: 42, near: .1, far: 120 }} gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}>
      <WorldScene {...props} />
    </Canvas>
  );
}
