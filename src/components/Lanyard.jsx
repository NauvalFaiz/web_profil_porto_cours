import * as THREE from "three";
import { useEffect, useRef, useState, Suspense } from "react";
import { Canvas, extend, useThree, useFrame } from "@react-three/fiber";
import { useGLTF, useTexture, Environment, Lightformer } from "@react-three/drei";
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";

extend({ MeshLineGeometry, MeshLineMaterial });

export default function Lanyard({ cardImage }) {
  return (
    <div className="w-full h-[500px] md:h-[600px] cursor-grab active:cursor-grabbing">
      <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-zinc-500 font-bold italic">Loading 3D Experience...</div>}>
        <Canvas camera={{ position: [0, 0, 13], fov: 25 }}>
          <ambientLight intensity={Math.PI} />
          <Environment background={false} blur={0.75}>
            <Lightformer intensity={2} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={[10, 10, 1]} />
          </Environment>
          <Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60}>
            <Band cardImage={cardImage} />
          </Physics>
        </Canvas>
      </Suspense>
    </div>
  );
}

function Band({ maxSpeed = 20, minSpeed = 10, cardImage }) {
  const band = useRef(), fixed = useRef(), j1 = useRef(), j2 = useRef(), j3 = useRef(), card = useRef();
  const vec = new THREE.Vector3(), dir = new THREE.Vector3();
  const segmentProps = { type: "dynamic", canSleep: true, colliders: false, angularDamping: 2, linearDamping: 2 };
  
  // Use public paths
  const { nodes, materials } = useGLTF("/assets/card.glb");
  const texture = useTexture(cardImage || "/assets/lanyard.png");
  
  const [curve] = useState(() => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]));
  const [dragged, setDrag] = useState(false);
  const [hovered, setHover] = useState(false);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.45, 0]]);

  useEffect(() => {
    if (hovered) document.body.style.cursor = "grab";
    return () => (document.body.style.cursor = "default");
  }, [hovered]);

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current?.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }
    if (fixed.current && j1.current && j2.current && j3.current && band.current) {
      [j1, j2].forEach((ref) => {
        if (!ref.current) return;
        const pos = fixed.current.translation();
        ref.current.lerpPosition(new THREE.Vector3(pos.x, pos.y, pos.z), 0.1);
      });
      curve.points[0].copy(fixed.current.translation());
      curve.points[1].copy(j1.current.translation());
      curve.points[2].copy(j2.current.translation());
      curve.points[3].copy(j3.current.translation());
      band.current.setPoints(curve.getPoints(32));
    }
  });

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
      </group>
      <mesh>
        <meshLineGeometry ref={band} />
        <meshLineMaterial transparent depthTest={false} color="white" lineWidth={1} />
      </mesh>
      <RigidBody
        ref={card}
        {...segmentProps}
        type={dragged ? "kinematicPosition" : "dynamic"}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        onPointerDown={(e) => {
          e.target.setPointerCapture(e.pointerId);
          setDrag(new THREE.Vector3().copy(e.point).sub(card.current.translation()));
        }}
        onPointerUp={(e) => {
          e.target.releasePointerCapture(e.pointerId);
          setDrag(false);
        }}
      >
        <CuboidCollider args={[0.8, 1.125, 0.01]} />
        <group scale={2.25} position={[0, -1.2, 0]}>
          <mesh geometry={nodes.card.geometry}>
            <meshPhysicalMaterial map={texture} map-anisotropy={16} clearcoat={1} clearcoatRoughness={0.15} roughness={0.3} metalness={0.5} />
          </mesh>
          <mesh geometry={nodes.clip.geometry} material={materials.metal} />
          <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
        </group>
      </RigidBody>
    </>
  );
}

useGLTF.preload("/assets/card.glb");
useTexture.preload("/assets/lanyard.png");
