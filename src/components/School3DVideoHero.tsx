import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Play,
  Pause,
  RotateCcw,
  Orbit,
  Film,
  Sparkles,
  Camera,
  ArrowRight,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { BRAND, SERVICES, SpaceId, THREE_PROMISES } from '../data/renovationData';

interface School3DVideoHeroProps {
  onExploreServices: () => void;
  onFreeConsultation: () => void;
  onSelectServiceZone: (zone: SpaceId) => void;
}

interface ChapterInfo {
  id: number;
  title: string;
  subtitle: string;
  start: number;
  end: number;
}

const CHAPTERS: ChapterInfo[] = [
  {
    id: 1,
    title: '01 • Legacy Audit',
    subtitle: 'Existing classrooms, worn concrete & bare campus yard',
    start: 0.0,
    end: 0.25,
  },
  {
    id: 2,
    title: '02 • 3D Budget Scan',
    subtitle: 'Structural mapping & custom-budget 3D planning',
    start: 0.25,
    end: 0.5,
  },
  {
    id: 3,
    title: '03 • Build & Renovate',
    subtitle: 'Navy & orange louvers, STEM lab, green turf & solar roof',
    start: 0.5,
    end: 0.8,
  },
  {
    id: 4,
    title: '04 • Dream Campus Live',
    subtitle: 'Future-ready school delivered within your budget',
    start: 0.8,
    end: 1.0,
  },
];

const DURATION_SECONDS = 18;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const x = clamp01(t);
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export const School3DVideoHero: React.FC<School3DVideoHeroProps> = ({
  onExploreServices,
  onFreeConsultation,
  onSelectServiceZone,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0.08);
  const [exploreMode, setExploreMode] = useState(false);
  const [selectedZone, setSelectedZone] = useState<SpaceId>('smart_classroom');
  const [webglError, setWebglError] = useState(false);

  const isPlayingRef = useRef(isPlaying);
  const progressRef = useRef(progress);
  const exploreModeRef = useRef(exploreMode);
  const selectedZoneRef = useRef(selectedZone);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    exploreModeRef.current = exploreMode;
  }, [exploreMode]);

  useEffect(() => {
    selectedZoneRef.current = selectedZone;
  }, [selectedZone]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    rendererRef.current = renderer;
    const width = container.clientWidth || 1040;
    const height = container.clientHeight || 540;
    const isMobile = width < 768;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const legacySky = new THREE.Color('#9aa5b4');
    const dreamSky = new THREE.Color('#e6f0fa');
    scene.background = legacySky.clone();
    scene.fog = new THREE.FogExp2('#9aa5b4', 0.013);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 180);
    camera.position.set(17, 10, 19);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 2.0, 0);
    controls.minDistance = 9;
    controls.maxDistance = 35;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.enabled = false;

    // Architectural Lighting
    const hemiLight = new THREE.HemisphereLight('#ffffff', '#475569', 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fff8eb', 1.5);
    sunLight.position.set(16, 24, 14);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = isMobile ? 1024 : 2048;
    sunLight.shadow.mapSize.height = isMobile ? 1024 : 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 70;
    const d = 20;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    // Subtle rim light
    const rimLight = new THREE.DirectionalLight('#bae6fd', 0.45);
    rimLight.position.set(-14, 10, -14);
    scene.add(rimLight);

    const clickableMeshes: THREE.Object3D[] = [];
    const registerZone = (obj: THREE.Object3D, zoneId: SpaceId) => {
      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.userData.zoneId = zoneId;
          clickableMeshes.push(child);
        }
      });
    };

    // Ground & Campus Courtyard Plinth
    const groundMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.95 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(75, 75), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const plinthMat = new THREE.MeshStandardMaterial({ color: '#8f96a0', roughness: 0.85 });
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(24, 0.35, 16), plinthMat);
    plinth.position.set(0, 0.175, 0);
    plinth.receiveShadow = true;
    scene.add(plinth);

    // Architectural Blueprint Grid (Chapter 2)
    const gridHelper = new THREE.GridHelper(28, 28, '#F28C28', '#142B49');
    gridHelper.position.y = 0.36;
    const gridMats = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0;
    });
    scene.add(gridHelper);

    // =====================================================
    // 1. MAIN 2-STORY ACADEMIC WING (White + Navy + Orange)
    // =====================================================
    const mainWing = new THREE.Group();
    mainWing.position.set(-1.5, 0.35, -3.0);
    scene.add(mainWing);

    const wallMat = new THREE.MeshStandardMaterial({ color: '#8f96a0', roughness: 0.65 });
    const mainBody = new THREE.Mesh(new THREE.BoxGeometry(11.6, 4.8, 4.4), wallMat);
    mainBody.position.y = 2.4;
    mainBody.castShadow = true;
    mainBody.receiveShadow = true;
    mainWing.add(mainBody);

    // Blueprint wireframe overlay
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: '#F28C28',
      wireframe: true,
      transparent: true,
      opacity: 0,
    });
    const mainWireframe = new THREE.Mesh(new THREE.BoxGeometry(11.75, 4.95, 4.55), wireframeMat);
    mainWireframe.position.y = 2.4;
    mainWing.add(mainWireframe);

    // Navy Roof Cornice Band
    const navyMat = new THREE.MeshStandardMaterial({ color: '#142B49', roughness: 0.4 });
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(12.0, 0.48, 4.7), navyMat);
    cornice.position.y = 4.95;
    cornice.castShadow = true;
    mainWing.add(cornice);

    // Classroom Windows (2 floors)
    const windowMat = new THREE.MeshStandardMaterial({
      color: '#334155',
      emissive: '#F28C28',
      emissiveIntensity: 0,
      roughness: 0.18,
      metalness: 0.35,
    });
    for (let floor = 0; floor < 2; floor++) {
      for (let i = -2; i <= 2; i++) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.25, 0.14), windowMat);
        win.position.set(i * 2.1, 1.35 + floor * 2.15, 2.2);
        mainWing.add(win);
      }
    }

    // Modern Facade: Warm Orange Sun Louvers + Grand Navy/Orange Entrance Portal
    const remodelFacade = new THREE.Group();
    const orangeMat = new THREE.MeshStandardMaterial({ color: '#F28C28', roughness: 0.35 });
    for (let i = -5; i <= 5; i++) {
      if (Math.abs(i) <= 1) continue; // leave center for grand atrium entrance
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.5, 0.38), orangeMat);
      fin.position.set(i * 1.05, 2.35, 2.32);
      fin.castShadow = true;
      remodelFacade.add(fin);
    }
    const atriumFrame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 4.4, 0.8), navyMat);
    atriumFrame.position.set(0, 2.2, 2.45);
    atriumFrame.castShadow = true;
    remodelFacade.add(atriumFrame);

    const atriumGlass = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 3.8, 0.86),
      new THREE.MeshStandardMaterial({
        color: '#bae6fd',
        emissive: '#fef3c7',
        emissiveIntensity: 0.35,
        roughness: 0.1,
        metalness: 0.2,
      })
    );
    atriumGlass.position.set(0, 2.0, 2.48);
    remodelFacade.add(atriumGlass);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.22, 1.7), orangeMat);
    canopy.position.set(0, 2.35, 3.1);
    canopy.castShadow = true;
    remodelFacade.add(canopy);

    mainWing.add(remodelFacade);
    registerZone(mainWing, 'smart_classroom');

    // =====================================================
    // 2. SOLAR & ARCHITECTURAL MASTER ROOF CANOPY
    // =====================================================
    const solarGroup = new THREE.Group();
    solarGroup.position.set(-1.5, 5.25, -3.0);
    scene.add(solarGroup);

    const solarBase = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.16, 4.4), navyMat);
    solarGroup.add(solarBase);

    const solarPanelMat = new THREE.MeshStandardMaterial({
      color: '#1e3a8a',
      emissive: '#0ea5e9',
      emissiveIntensity: 0.14,
      roughness: 0.15,
      metalness: 0.8,
    });
    for (let row = -1; row <= 1; row += 2) {
      for (let col = -3; col <= 3; col++) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.08, 1.55), solarPanelMat);
        panel.position.set(col * 1.52, 0.36, row * 1.0);
        panel.rotation.x = 0.26;
        panel.castShadow = true;
        solarGroup.add(panel);
      }
    }
    registerZone(solarGroup, 'solar_green');

    // =====================================================
    // 3. MODERN STEM, ROBOTICS & AI LAB WING (Left Annex)
    // =====================================================
    const stemGroup = new THREE.Group();
    stemGroup.position.set(-8.6, 0.35, 0.8);
    scene.add(stemGroup);

    const whiteArchMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.35 });
    const stemBody = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.4, 5.8), whiteArchMat);
    stemBody.position.y = 1.7;
    stemBody.castShadow = true;
    stemBody.receiveShadow = true;
    stemGroup.add(stemBody);

    const stemRoof = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.35, 6.2), navyMat);
    stemRoof.position.y = 3.5;
    stemRoof.castShadow = true;
    stemGroup.add(stemRoof);

    const stemOrangeBand = new THREE.Mesh(new THREE.BoxGeometry(4.25, 0.16, 6.25), orangeMat);
    stemOrangeBand.position.y = 3.25;
    stemGroup.add(stemOrangeBand);

    const stemGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 2.25, 4.4),
      new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#0284c7',
        emissiveIntensity: 0.28,
        transparent: true,
        opacity: 0.82,
        roughness: 0.08,
      })
    );
    stemGlass.position.set(1.9, 1.55, 0);
    stemGroup.add(stemGlass);
    registerZone(stemGroup, 'stem_lab');

    // =====================================================
    // 4. ADDITIONAL BLOCK / EXPANSION PAVILION (Right-Back)
    // =====================================================
    const blockGroup = new THREE.Group();
    blockGroup.position.set(6.4, 0.35, -3.1);
    scene.add(blockGroup);

    const blockBody = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.6, 4.0), whiteArchMat);
    blockBody.position.y = 1.8;
    blockBody.castShadow = true;
    blockGroup.add(blockBody);

    const blockCap = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.35, 4.3), navyMat);
    blockCap.position.y = 3.7;
    blockGroup.add(blockCap);

    const blockStripe = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.5, 4.08), orangeMat);
    blockStripe.position.set(-1.3, 1.8, 0);
    blockGroup.add(blockStripe);
    registerZone(blockGroup, 'washrooms');

    // =====================================================
    // 5. INTERIOR DESIGNING: LIBRARY & RECEPTION PAVILION
    // =====================================================
    const libraryGroup = new THREE.Group();
    libraryGroup.position.set(-2.3, 0.35, 3.2);
    scene.add(libraryGroup);

    const timberMat = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.55 });
    for (let step = 0; step < 3; step++) {
      const tier = new THREE.Mesh(
        new THREE.BoxGeometry(4.8 - step * 0.65, 0.3, 2.8 - step * 0.45),
        timberMat
      );
      tier.position.set(0, 0.15 + step * 0.28, -step * 0.22);
      tier.castShadow = true;
      tier.receiveShadow = true;
      libraryGroup.add(tier);
    }

    const pergola = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.18, 3.1), navyMat);
    pergola.position.y = 2.6;
    pergola.castShadow = true;
    libraryGroup.add(pergola);

    [
      [-2.3, -1.3],
      [2.3, -1.3],
      [-2.3, 1.3],
      [2.3, 1.3],
    ].forEach(([px, pz]) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.55, 10), navyMat);
      col.position.set(px, 1.3, pz);
      libraryGroup.add(col);
    });
    registerZone(libraryGroup, 'library');

    // =====================================================
    // 6. OUTDOOR INFRASTRUCTURE: SPORTS COURT & ENTRANCE ARCH
    // =====================================================
    const playGroup = new THREE.Group();
    playGroup.position.set(5.4, 0.36, 2.9);
    scene.add(playGroup);

    const forestTurfMat = new THREE.MeshStandardMaterial({ color: '#263B35', roughness: 0.85 });
    const turf = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.08, 5.8), forestTurfMat);
    turf.receiveShadow = true;
    playGroup.add(turf);

    // Orange inner sports key & white court circle
    const courtCenter = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 3.6),
      new THREE.MeshStandardMaterial({ color: '#F28C28', roughness: 0.75 })
    );
    courtCenter.rotation.x = -Math.PI / 2;
    courtCenter.position.y = 0.05;
    playGroup.add(courtCenter);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.06, 32),
      new THREE.MeshBasicMaterial({ color: '#FFFFFF' })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.06;
    playGroup.add(ring);

    // Basketball Hoop
    const hoopPole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.8, 10), navyMat);
    hoopPole.position.set(3.4, 1.4, 0);
    hoopPole.castShadow = true;
    playGroup.add(hoopPole);
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 1.25), whiteArchMat);
    board.position.set(3.15, 2.55, 0);
    playGroup.add(board);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.035, 8, 20), orangeMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(2.85, 2.32, 0);
    playGroup.add(rim);
    registerZone(playGroup, 'playground');

    // School Perimeter Gate Arch (Front Center)
    const gateGroup = new THREE.Group();
    gateGroup.position.set(0, 0.35, 7.8);
    scene.add(gateGroup);
    const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.6, 0.6), navyMat);
    leftPillar.position.set(-2.2, 1.3, 0);
    leftPillar.castShadow = true;
    const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.6, 0.6), navyMat);
    rightPillar.position.set(2.2, 1.3, 0);
    rightPillar.castShadow = true;
    const gateBeam = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.45, 0.7), orangeMat);
    gateBeam.position.set(0, 2.75, 0);
    gateBeam.castShadow = true;
    gateGroup.add(leftPillar, rightPillar, gateBeam);

    // =====================================================
    // 7. TREES & LANDSCAPING
    // =====================================================
    const treeCanopies: THREE.Mesh[] = [];
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#2e6f40', roughness: 0.7 });
    [
      [-10.6, 5.2],
      [-6.2, 6.2],
      [1.2, 6.4],
      [10.4, -0.8],
      [10.4, 5.6],
    ].forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.7, 8), trunkMat);
      trunk.position.set(tx, 1.2, tz);
      trunk.castShadow = true;
      scene.add(trunk);

      const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), leafMat);
      canopy.position.set(tx, 2.5, tz);
      canopy.castShadow = true;
      scene.add(canopy);
      treeCanopies.push(canopy);
    });

    // =====================================================
    // 8. LASER SCAN BEAM & ZONE FOCUS RING
    // =====================================================
    const scanRingMat = new THREE.MeshBasicMaterial({
      color: '#F28C28',
      transparent: true,
      opacity: 0,
    });
    const scanRing = new THREE.Mesh(new THREE.BoxGeometry(24.4, 0.14, 16.4), scanRingMat);
    scene.add(scanRing);

    const focusRing = new THREE.Mesh(
      new THREE.RingGeometry(2.4, 2.7, 40),
      new THREE.MeshBasicMaterial({
        color: '#F28C28',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
      })
    );
    focusRing.rotation.x = -Math.PI / 2;
    focusRing.position.y = 0.4;
    scene.add(focusRing);

    const zoneCenters: Record<SpaceId, THREE.Vector3> = {
      smart_classroom: new THREE.Vector3(-1.5, 0.4, -3.0),
      solar_green: new THREE.Vector3(-1.5, 0.4, -3.0),
      stem_lab: new THREE.Vector3(-8.6, 0.4, 0.8),
      washrooms: new THREE.Vector3(6.4, 0.4, -3.1),
      library: new THREE.Vector3(-2.3, 0.4, 3.2),
      playground: new THREE.Vector3(5.4, 0.4, 2.9),
    };

    // Raycaster for 3D clicking
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const z = hits[0].object.userData.zoneId as SpaceId | undefined;
        if (z) {
          setSelectedZone(z);
          onSelectServiceZone(z);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1040;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const legacyWallCol = new THREE.Color('#8c929a');
    const dreamWallCol = new THREE.Color('#FFFFFF');
    const legacyPlinthCol = new THREE.Color('#8c857b');
    const dreamPlinthCol = new THREE.Color('#F5F7FA');
    const legacyGroundCol = new THREE.Color('#9ca3af');
    const dreamGroundCol = new THREE.Color('#e2e8f0');
    const legacyWinCol = new THREE.Color('#1e293b');
    const dreamWinCol = new THREE.Color('#fef3c7');

    let lastTime = performance.now();
    let rafId = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (isPlayingRef.current) {
        let nextP = progressRef.current + dt / DURATION_SECONDS;
        if (nextP >= 1) nextP = 0;
        progressRef.current = nextP;
        setProgress(nextP);
      }

      const p = progressRef.current;

      // Atmosphere & Sky
      const atmosT = smoothstep(0.45, 0.88, p);
      (scene.background as THREE.Color).lerpColors(legacySky, dreamSky, atmosT);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerpColors(legacySky, dreamSky, atmosT);
        scene.fog.density = 0.014 - atmosT * 0.006;
      }
      sunLight.intensity = 1.0 + atmosT * 0.9;
      hemiLight.intensity = 0.72 + atmosT * 0.42;

      // Blueprint Scan (Chapter 2)
      const scanIn = smoothstep(0.22, 0.3, p);
      const scanOut = 1 - smoothstep(0.46, 0.56, p);
      const scanWeight = scanIn * scanOut;
      wireframeMat.opacity = scanWeight * 0.88;
      gridMats.forEach((m) => {
        m.opacity = scanWeight * 0.72 + 0.07 * atmosT;
      });
      scanRingMat.opacity = scanWeight * 0.58;
      const scanPhase = clamp01((p - 0.24) / 0.26);
      scanRing.position.y = 0.4 + Math.sin(scanPhase * Math.PI * 2) * 2.9 + 2.9;

      // Wall & Material Morph
      const wallT = smoothstep(0.48, 0.68, p);
      wallMat.color.lerpColors(legacyWallCol, dreamWallCol, wallT);
      plinthMat.color.lerpColors(legacyPlinthCol, dreamPlinthCol, wallT);
      groundMat.color.lerpColors(legacyGroundCol, dreamGroundCol, atmosT);

      const winGlowT = smoothstep(0.64, 0.84, p);
      windowMat.color.lerpColors(legacyWinCol, dreamWinCol, winGlowT);
      windowMat.emissiveIntensity = winGlowT * 0.78;

      // Staggered Modular Construction
      const facadeT = easeOutBack(smoothstep(0.5, 0.66, p));
      remodelFacade.scale.set(1, Math.max(0.01, facadeT), 1);
      remodelFacade.visible = facadeT > 0.02;

      const solarT = easeOutBack(smoothstep(0.54, 0.72, p));
      solarGroup.visible = solarT > 0.02;
      solarGroup.position.y = 5.25 + (1 - solarT) * 2.6;
      solarGroup.scale.setScalar(Math.max(0.01, solarT));
      solarPanelMat.emissiveIntensity = 0.1 + 0.14 * Math.sin(now * 0.003) * atmosT;

      const stemT = easeOutBack(smoothstep(0.56, 0.74, p));
      stemGroup.scale.setScalar(Math.max(0.01, stemT));
      stemGroup.visible = stemT > 0.02;

      const blockT = easeOutBack(smoothstep(0.58, 0.75, p));
      blockGroup.scale.setScalar(Math.max(0.01, blockT));
      blockGroup.visible = blockT > 0.02;

      const libT = easeOutBack(smoothstep(0.62, 0.78, p));
      libraryGroup.scale.setScalar(Math.max(0.01, libT));
      libraryGroup.visible = libT > 0.02;

      const playT = easeOutBack(smoothstep(0.64, 0.81, p));
      playGroup.scale.set(Math.max(0.01, playT), 1, Math.max(0.01, playT));
      playGroup.visible = playT > 0.02;

      const gateT = easeOutBack(smoothstep(0.66, 0.83, p));
      gateGroup.scale.setScalar(Math.max(0.01, gateT));
      gateGroup.visible = gateT > 0.02;

      const treeT = easeOutBack(smoothstep(0.68, 0.86, p));
      treeCanopies.forEach((c) => c.scale.setScalar(Math.max(0.08, treeT)));

      // Focus Ring
      if (exploreModeRef.current) {
        focusRing.visible = true;
        focusRing.position.copy(zoneCenters[selectedZoneRef.current]);
        focusRing.scale.setScalar(1 + Math.sin(now * 0.005) * 0.08);
      } else {
        focusRing.visible = false;
      }

      // Camera Choreography
      controls.enabled = exploreModeRef.current;
      if (!exploreModeRef.current) {
        const angle = -0.78 + p * 1.65;
        const radius = 21.5 - Math.sin(p * Math.PI) * 3.5;
        const camH = 8.8 + Math.sin(p * Math.PI * 2) * 1.4;
        camera.position.set(Math.sin(angle) * radius, camH, Math.cos(angle) * radius);
        camera.lookAt(0, 1.9, 0);
      } else {
        controls.update();
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      renderer.dispose();
      rendererRef.current = null;
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onSelectServiceZone]);

  const handleCaptureSnapshot = () => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    const url = renderer.domElement.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'the-renovations-3d-school-concept.png';
    a.click();
  };

  const activeChapter =
    CHAPTERS.find((c) => progress >= c.start && progress < c.end) ?? CHAPTERS[CHAPTERS.length - 1];
  const currentSec = Math.floor(progress * DURATION_SECONDS);
  const timeText = `00:${String(currentSec).padStart(2, '0')} / 00:${DURATION_SECONDS}`;
  const activeService =
    SERVICES.find((s) => s.mappedZone === selectedZone) ?? SERVICES[0];

  return (
    <section className="relative overflow-hidden bg-white/45 backdrop-blur-[2px]">
      {/* Subtle Colourful Glow Aura Behind the 3D Video Theater */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] -z-10 h-[440px] w-[85%] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#0EA5E9]/25 via-[#F28C28]/25 to-[#10B981]/25 blur-3xl"
      />
      {/* Top Hero Copy Area (Clean White, Navy Blue & Warm Orange) */}
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#142B49]/15 bg-[#F5F7FA] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#142B49]">
              <Sparkles className="h-3.5 w-3.5 text-[#F28C28]" />
              {BRAND.name} • {BRAND.slogan.toUpperCase()}
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#142B49] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {BRAND.heroHeadline}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {BRAND.heroDescription}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <button
              onClick={onExploreServices}
              className="inline-flex items-center gap-2 rounded-xl bg-[#142B49] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1e3d66] cursor-pointer"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onFreeConsultation}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#df7b18] cursor-pointer"
            >
              Get Your Free Consultation
            </button>
          </div>
        </div>

        {/* Premium 3D School Video Player Frame */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-[#142B49]/15 bg-[#142B49] shadow-2xl shadow-[#142B49]/15">
          {/* Top Video HUD */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#142B49] px-4 py-3 text-white sm:px-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F28C28] px-3 py-1 text-xs font-bold text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                {activeChapter.title}
              </span>
              <span className="hidden text-xs text-slate-200 sm:inline">
                {activeChapter.subtitle}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCaptureSnapshot}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/15 cursor-pointer"
                title="Download current 3D frame as PNG"
              >
                <Camera className="h-3.5 w-3.5 text-[#F28C28]" />
                <span className="hidden sm:inline">Save 3D Frame</span>
              </button>
              <button
                onClick={() => {
                  setExploreMode((prev) => !prev);
                  if (!exploreMode) setIsPlaying(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  exploreMode
                    ? 'bg-[#F28C28] text-white'
                    : 'border border-white/15 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {exploreMode ? <Film className="h-3.5 w-3.5" /> : <Orbit className="h-3.5 w-3.5" />}
                {exploreMode ? 'Watch 3D Film' : 'Explore 3D Campus'}
              </button>
            </div>
          </div>

          {/* 3D Canvas Viewport */}
          <div className="relative">
            {webglError ? (
              <div className="flex h-[420px] flex-col items-center justify-center bg-[#142B49] p-8 text-center text-white">
                <p className="text-lg font-bold text-[#F28C28]">
                  3D Interactive Viewport Unavailable
                </p>
                <p className="mt-2 max-w-md text-sm text-slate-300">
                  Explore our Custom Budget Planner and Before & After Transformation Gallery below.
                </p>
              </div>
            ) : (
              <div
                ref={mountRef}
                className={`h-[320px] w-full sm:h-[480px] lg:h-[540px] ${
                  exploreMode
                    ? 'touch-none cursor-grab active:cursor-grabbing'
                    : 'touch-pan-y cursor-pointer'
                }`}
                onClick={() => {
                  if (!exploreMode) setIsPlaying((p) => !p);
                }}
              />
            )}

            {/* Mobile-Friendly Active Zone Strip */}
            <div className="border-t border-white/10 bg-[#142B49] px-4 py-3 text-white md:hidden">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#F28C28]">
                    {activeService.zoneHint} • Service {activeService.number}
                  </p>
                  <h3 className="text-sm font-bold">{activeService.title}</h3>
                </div>
                <button
                  onClick={onFreeConsultation}
                  className="shrink-0 rounded-lg bg-[#F28C28] px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                >
                  Plan Zone →
                </button>
              </div>
            </div>

            {/* Floating Service Callout Card */}
            <div className="pointer-events-auto absolute bottom-4 right-4 z-10 hidden w-72 rounded-2xl border border-white/15 bg-[#142B49]/92 p-4 text-white shadow-xl backdrop-blur-md md:block">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#F28C28]">
                {activeService.zoneHint} • Service {activeService.number}
              </p>
              <h3 className="mt-0.5 text-base font-bold">{activeService.title}</h3>
              <p className="mt-1 text-xs text-slate-200">{activeService.subtitle}</p>
              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs">
                <span className="font-semibold text-slate-300">
                  Custom Budget • {activeService.typicalDuration}
                </span>
                <button
                  onClick={onFreeConsultation}
                  className="font-bold text-[#F28C28] hover:underline cursor-pointer"
                >
                  Plan in Your Budget →
                </button>
              </div>
            </div>
          </div>

          {/* Video Scrubber & Zone Pills */}
          <div className="border-t border-white/10 bg-[#0e2038] px-4 py-3.5 text-white sm:px-6">
            <div className="mb-3 grid grid-cols-4 gap-2">
              {CHAPTERS.map((chap) => {
                const fill = clamp01((progress - chap.start) / (chap.end - chap.start)) * 100;
                const isActive = activeChapter.id === chap.id;
                return (
                  <button
                    key={chap.id}
                    onClick={() => {
                      setProgress(chap.start + 0.02);
                      setExploreMode(false);
                    }}
                    className="group text-left cursor-pointer"
                  >
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className={`h-full transition-all duration-100 ${
                          isActive ? 'bg-[#F28C28]' : 'bg-white/70'
                        }`}
                        style={{ width: `${fill}%` }}
                      />
                    </div>
                    <p
                      className={`mt-1 truncate text-[11px] font-semibold ${
                        isActive ? 'text-[#F28C28]' : 'text-slate-300 group-hover:text-white'
                      }`}
                    >
                      {chap.title}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#F28C28] px-3.5 text-xs font-bold text-white transition hover:bg-[#df7b18] cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {isPlaying ? 'Pause 3D' : 'Play 3D Film'}
                </button>
                <button
                  onClick={() => {
                    setProgress(0);
                    setIsPlaying(true);
                    setExploreMode(false);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-semibold text-white transition hover:bg-white/15 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay
                </button>
                <span className="ml-1 hidden font-mono text-xs text-slate-300 sm:inline">
                  {timeText}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 hidden items-center gap-1 text-[11px] text-slate-300 lg:inline-flex">
                  <Layers className="h-3.5 w-3.5 text-[#F28C28]" /> Jump to 3D Zone:
                </span>
                {SERVICES.map((srv) => {
                  const isSel = selectedZone === srv.mappedZone;
                  return (
                    <button
                      key={srv.id}
                      onClick={() => {
                        setSelectedZone(srv.mappedZone);
                        onSelectServiceZone(srv.mappedZone);
                        if (progress < 0.78) setProgress(0.86);
                        setExploreMode(true);
                        setIsPlaying(false);
                      }}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                        isSel
                          ? 'bg-[#F28C28] text-white'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {srv.number}. {srv.title.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Three Main Promises Strip */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {THREE_PROMISES.map((promise) => (
            <div
              key={promise.number}
              className="group flex items-start gap-3.5 rounded-2xl border border-[#142B49]/10 bg-[#F5F7FA] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#F28C28]/60 hover:bg-white hover:shadow-lg"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#142B49] text-xs font-extrabold text-[#F28C28] transition-transform duration-300 group-hover:scale-110">
                {promise.number}
              </span>
              <div>
                <h2 className="flex items-center gap-1.5 text-sm font-bold text-[#142B49]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#263B35]" />
                  {promise.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{promise.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
