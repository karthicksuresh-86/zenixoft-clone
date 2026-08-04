"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface TechNode {
  name: string;
  category: string;
  color: string;
}

export default function TechOrbitCanvas({ onSelectTech }: { onSelectTech: (tech: TechNode) => void }) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const techList: TechNode[] = [
    { name: "React 19", category: "Frontend Engine", color: "#61DAFB" },
    { name: "Next.js 15", category: "Fullstack Framework", color: "#FFFFFF" },
    { name: "Python", category: "AI & ML Core", color: "#3776AB" },
    { name: "TensorFlow", category: "Neural Modeling", color: "#FF6F00" },
    { name: "AWS", category: "Cloud Infrastructure", color: "#FF9900" },
    { name: "Azure", category: "Enterprise Cloud", color: "#0089D6" },
    { name: "Docker", category: "Containerization", color: "#2496ED" },
    { name: "Kubernetes", category: "Cluster Orchestration", color: "#326CE5" },
    { name: "OpenAI API", category: "Generative AI", color: "#10A37F" },
    { name: "Supabase", category: "Database & Auth", color: "#3ECF8E" },
    { name: "Node.js", category: "Runtime Backend", color: "#339933" },
    { name: "Three.js", category: "3D WebGL Graphics", color: "#00F5FF" },
    { name: "GSAP", category: "High-Performance Motion", color: "#88CE02" },
    { name: "Framer Motion", category: "React Animations", color: "#0055FF" },
  ];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Central Glowing AI Core
    const coreGeo = new THREE.SphereGeometry(1.0, 32, 32);
    const coreMat = new THREE.MeshPhongMaterial({
      color: 0x00f5ff,
      emissive: 0x4da3ff,
      emissiveIntensity: 0.8,
      shininess: 90,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    const pointLight = new THREE.PointLight(0x00f5ff, 3, 20);
    pointLight.position.set(4, 4, 4);
    scene.add(pointLight);

    // Create Orbit Nodes
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const nodesMesh: THREE.Mesh[] = [];
    const radius = 3.8;

    techList.forEach((tech, i) => {
      const phi = Math.acos(-1 + (2 * i) / techList.length);
      const theta = Math.sqrt(techList.length * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      const nodeGeo = new THREE.SphereGeometry(0.22, 16, 16);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(tech.color),
        metalness: 0.2,
        roughness: 0.3,
        emissive: new THREE.Color(tech.color),
        emissiveIntensity: 0.4,
      });

      const mesh = new THREE.Mesh(nodeGeo, nodeMat);
      mesh.position.set(x, y, z);
      mesh.userData = tech;
      orbitGroup.add(mesh);
      nodesMesh.push(mesh);
    });

    // Orbit Ring Visual Helper
    const ringGeo = new THREE.TorusGeometry(radius, 0.008, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x4da3ff, transparent: true, opacity: 0.3 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    scene.add(ringMesh);

    // Raycaster for click/hover
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodesMesh);

      if (intersects.length > 0) {
        const clickedTech = intersects[0].object.userData as TechNode;
        onSelectTech(clickedTech);
      }
    };

    const domElement = renderer.domElement;
    domElement.addEventListener("click", handleClick);

    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      orbitGroup.rotation.y = elapsed * 0.15;
      orbitGroup.rotation.x = Math.sin(elapsed * 0.1) * 0.15;
      coreMesh.rotation.y = -elapsed * 0.3;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      domElement.removeEventListener("click", handleClick);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onSelectTech]);

  return <div ref={mountRef} className="w-full h-[450px] cursor-pointer" />;
}
