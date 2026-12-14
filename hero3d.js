/**
 * ZUBBY TECK — Full-Width Interactive 3D Hardware Showcase (WebGL / Three.js)
 *
 * Covers the entire full-width hero stage beneath the navbar:
 *   Scene 0: Pro Laptop opens smoothly from closed clamshell to 108°, then rotates 360°
 *   Scene 1: Flagship Titanium Smartphone glides in & rotates 360° showing OLED + Pro triple-camera
 *   Scene 2: Zubby Teck Ecosystem Duo (Pro Laptop + Flagship Phone orbiting together)
 *
 * Interactive: Drag with mouse or finger to inspect any angle 360°.
 * Theme-Aware: Instantly adapts studio lighting, reflections, and ambiance to Light/Dark mode.
 */

window.ZubbyHero3D = (function createHero3DController() {
  const SCENES = [
    {
      id: 'laptop',
      label: '01 Pro Laptops',
      eyebrow: '3D SHOWCASE · LAPTOP SPECIALISTS',
      title: 'MacBook, Dell XPS & HP Pro.',
      desc: 'Watch it open. Inspect every millimeter. 100% serial-verified laptops delivered across Nigeria.',
      priceText: 'From ₦640,000',
      ctaText: 'Shop Laptops',
      ctaRoute: '#/laptops',
      fallbackImage: './assets/macbook-pro.jpg'
    },
    {
      id: 'phone',
      label: '02 Flagship Phones',
      eyebrow: '3D SHOWCASE · TITANIUM FLAGSHIPS',
      title: 'iPhone 16 Pro & Galaxy Ultra.',
      desc: 'Factory-unlocked 5G smartphones with authentic IMEI verification and nationwide insured shipping.',
      priceText: 'From ₦1,350,000',
      ctaText: 'Shop Phones',
      ctaRoute: '#/phones',
      fallbackImage: './assets/iphone-16-pro.jpg'
    },
    {
      id: 'duo',
      label: '03 Zubby Ecosystem',
      eyebrow: 'ZUBBY TECK · NIGERIA’S TRUSTED PLUG',
      title: 'Laptop + Phone Power Bundles.',
      desc: 'Pair your flagship laptop with a verified phone & 140W GaN power kit. Same-day Lagos dispatch.',
      priceText: 'Save up to ₦180,000',
      ctaText: 'View Hot Deals',
      ctaRoute: '#/deals',
      fallbackImage: './assets/dell-xps.jpg'
    }
  ];

  const SCENE_DURATION = 9.5; // seconds per ad chapter
  let state = {
    mounted: false,
    rafId: null,
    sceneIndex: 0,
    sceneTime: 0,
    isDark: false,
    isDragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    userYawOffset: 0,
    userPitchOffset: 0,
    targetYawOffset: 0,
    targetPitchOffset: 0,
    lastInteractionTime: 0,
    renderer: null,
    resizeObserver: null
  };

  function easeOutCubic(t) {
    const x = Math.max(0, Math.min(1, t));
    return 1 - Math.pow(1 - x, 3);
  }

  function easeInOutCubic(t) {
    const x = Math.max(0, Math.min(1, t));
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  /** Helper: Create rounded rectangle THREE.Shape */
  function createRoundedRectShape(THREE, width, height, radius) {
    const s = new THREE.Shape();
    const x = -width / 2;
    const y = -height / 2;
    const r = Math.min(radius, width / 2, height / 2);
    s.moveTo(x + r, y);
    s.lineTo(x + width - r, y);
    s.quadraticCurveTo(x + width, y, x + width, y + r);
    s.lineTo(x + width, y + height - r);
    s.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    s.lineTo(x + r, y + height);
    s.quadraticCurveTo(x, y + height, x, y + height - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }

  /** Procedural Softbox Studio Environment for lifelike metallic reflections */
  function createStudioEnvironment(THREE, renderer, isDark) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(isDark ? 0x0b0f18 : 0xeef2f7);

    // Overhead main studio softbox
    const topLight = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 12),
      new THREE.MeshBasicMaterial({ color: isDark ? 0x94b8ff : 0xffffff, side: THREE.DoubleSide })
    );
    topLight.position.set(0, 9, 0);
    topLight.rotation.x = Math.PI / 2;
    envScene.add(topLight);

    // Left warm/cool fill strip
    const leftStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 6),
      new THREE.MeshBasicMaterial({ color: isDark ? 0x38bdf8 : 0xdbeafe, side: THREE.DoubleSide })
    );
    leftStrip.position.set(-10, 3, 2);
    leftStrip.rotation.y = Math.PI / 2;
    envScene.add(leftStrip);

    // Right bright rim strip
    const rightStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 6),
      new THREE.MeshBasicMaterial({ color: isDark ? 0xa78bfa : 0xffffff, side: THREE.DoubleSide })
    );
    rightStrip.position.set(10, 3, -2);
    rightStrip.rotation.y = -Math.PI / 2;
    envScene.add(rightStrip);

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  }

  /** Dynamic 4K-style Laptop Screen Texture */
  function createLaptopScreenTexture(THREE) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    function draw(time) {
      const w = canvas.width;
      const h = canvas.height;
      // Rich dark-silver sleek wallpaper
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#070b14');
      grad.addColorStop(0.5, '#132038');
      grad.addColorStop(1, '#080c15');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Animated flowing silk waves
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const yBase = h * (0.28 + i * 0.16);
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 24) {
          const y =
            yBase +
            Math.sin(x * 0.006 + time * 0.9 + i * 1.4) * 48 +
            Math.cos(x * 0.01 - time * 0.6 + i) * 24;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        const waveGrad = ctx.createLinearGradient(0, yBase - 60, w, yBase + 90);
        if (i % 2 === 0) {
          waveGrad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
          waveGrad.addColorStop(0.5, 'rgba(148, 163, 184, 0.18)');
          waveGrad.addColorStop(1, 'rgba(99, 102, 241, 0.22)');
        } else {
          waveGrad.addColorStop(0, 'rgba(226, 232, 240, 0.14)');
          waveGrad.addColorStop(1, 'rgba(59, 130, 246, 0.18)');
        }
        ctx.fillStyle = waveGrad;
        ctx.fill();
      }

      // Top macOS-style menu bar
      ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
      ctx.fillRect(0, 0, w, 34);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 15px Inter, sans-serif';
      ctx.fillText('ZT  ZUBBY TECK OS', 22, 22);
      ctx.font = '500 14px Inter, sans-serif';
      ctx.fillStyle = 'rgba(248, 250, 252, 0.78)';
      ctx.fillText('Laptops · Phones · Nationwide Delivery', w - 295, 22);

      // Center frosted glass product showcase card
      const cw = 540;
      const ch = 220;
      const cx = (w - cw) / 2;
      const cy = (h - ch) / 2 - 12;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.52)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx, cy, cw, ch, 26);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 17px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('VERIFIED HARDWARE · NIGERIA', w / 2, cy + 52);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 46px Inter, sans-serif';
      ctx.fillText('ZUBBY TECK', w / 2, cy + 114);

      ctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
      ctx.font = '500 20px Inter, sans-serif';
      ctx.fillText('MacBook Pro · Dell XPS · HP Spectre · ThinkPad', w / 2, cy + 162);

      // Glass Dock at bottom
      const dw = 330;
      const dh = 46;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.beginPath();
      ctx.roundRect((w - dw) / 2, h - 64, dw, dh, 16);
      ctx.fill();
      const colors = ['#38bdf8', '#10b981', '#818cf8', '#f59e0b', '#f43f5e', '#e2e8f0'];
      colors.forEach((col, idx) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.roundRect((w - dw) / 2 + 22 + idx * 50, h - 55, 30, 28, 8);
        ctx.fill();
      });

      ctx.textAlign = 'left';
      texture.needsUpdate = true;
    }

    draw(0);
    return { texture, draw };
  }

  /** Dynamic OLED Smartphone Screen Texture */
  function createPhoneScreenTexture(THREE) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    function draw(time) {
      const w = canvas.width;
      const h = canvas.height;
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#090d16');
      grad.addColorStop(0.45, '#1d2b44');
      grad.addColorStop(1, '#0c101b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Luminous curved Titanium ribbon
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const cx = w * 0.5 + Math.sin(time * 0.8 + i * 2) * 70;
        const cy = h * (0.48 + i * 0.08);
        const rad = 190 + i * 55;
        const rg = ctx.createRadialGradient(cx, cy, 12, cx, cy, rad);
        rg.addColorStop(0, i === 0 ? 'rgba(186, 230, 253, 0.55)' : 'rgba(129, 140, 248, 0.34)');
        rg.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = rg;
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dynamic Island
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.roundRect(w / 2 - 72, 26, 144, 38, 20);
      ctx.fill();

      // Clock
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.font = '600 22px Inter, sans-serif';
      ctx.fillText('ZUBBY TECK · 5G', w / 2, 126);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 108px Inter, sans-serif';
      ctx.fillText('9:41', w / 2, 234);

      // Glass notification badge
      ctx.fillStyle = 'rgba(15, 23, 42, 0.58)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(42, h - 300, w - 84, 150, 28);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#34d399';
      ctx.font = '700 18px Inter, sans-serif';
      ctx.fillText('100% FACTORY UNLOCKED', w / 2, h - 252);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 28px Inter, sans-serif';
      ctx.fillText('iPhone 16 Pro Max', w / 2, h - 210);

      ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
      ctx.font = '600 22px Inter, sans-serif';
      ctx.fillText('₦1,980,000 · IMEI Verified', w / 2, h - 172);

      // Home bar
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.roundRect(w / 2 - 84, h - 28, 168, 8, 4);
      ctx.fill();

      texture.needsUpdate = true;
    }

    draw(0);
    return { texture, draw };
  }

  /** Glowing ZT Monogram Emblem Texture for Rear of Laptop Lid */
  function createLogoDecalTexture(THREE) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);

    ctx.strokeStyle = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = 18;
    ctx.lineJoin = 'miter';

    // Crisp geometric ZT monogram mark
    ctx.beginPath();
    ctx.moveTo(54, 62);
    ctx.lineTo(202, 62);
    ctx.lineTo(74, 194);
    ctx.lineTo(202, 194);
    ctx.stroke();

    ctx.fillRect(119, 88, 18, 126);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /** Build Ultra-Detailed Articulated 3D Pro Laptop */
  function buildLaptop3D(THREE, screenTexture, logoTexture) {
    const laptopRoot = new THREE.Group();

    const aluminumMat = new THREE.MeshStandardMaterial({
      color: 0xd9dee6,
      metalness: 0.88,
      roughness: 0.22
    });

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x151922,
      metalness: 0.55,
      roughness: 0.42
    });

    const keyMat = new THREE.MeshStandardMaterial({
      color: 0x12151d,
      metalness: 0.25,
      roughness: 0.55
    });

    const trackpadMat = new THREE.MeshStandardMaterial({
      color: 0xc8cfd9,
      metalness: 0.75,
      roughness: 0.16
    });

    const baseW = 3.15;
    const baseD = 2.15;
    const baseH = 0.085;

    // 1. Machined Unibody Base (Extruded Rounded Rect rotated flat)
    const baseShape = createRoundedRectShape(THREE, baseW, baseD, 0.14);
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: baseH,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 4
    });
    baseGeo.rotateX(Math.PI / 2);
    const baseMesh = new THREE.Mesh(baseGeo, aluminumMat);
    baseMesh.position.y = baseH;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    laptopRoot.add(baseMesh);

    // 2. Keyboard Well + Subtle Backlight Glow
    const kbWell = new THREE.Mesh(
      new THREE.BoxGeometry(2.68, 0.016, 1.02),
      darkMetalMat
    );
    kbWell.position.set(0, baseH + 0.012, -0.22);
    laptopRoot.add(kbWell);

    const backlightMat = new THREE.MeshBasicMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.45
    });
    const backlightPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.58, 0.94), backlightMat);
    backlightPlane.rotation.x = -Math.PI / 2;
    backlightPlane.position.set(0, baseH + 0.021, -0.22);
    laptopRoot.add(backlightPlane);

    // Chiclet Keys Grid (InstancedMesh for buttery 60fps performance)
    const rows = 5;
    const cols = 13;
    const keyGeo = new THREE.BoxGeometry(0.165, 0.022, 0.145);
    const keyInst = new THREE.InstancedMesh(keyGeo, keyMat, rows * cols);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const kx = -1.16 + c * 0.193;
        const kz = -0.60 + r * 0.188;
        dummy.position.set(kx, baseH + 0.026, kz);
        dummy.scale.set(1, 1, 1);
        if (r === 4 && c >= 4 && c <= 8) {
          // Spacebar center cluster
          dummy.scale.set(1.12, 1, 1);
        }
        dummy.updateMatrix();
        keyInst.setMatrixAt(idx++, dummy.matrix);
      }
    }
    laptopRoot.add(keyInst);

    // 3. Glass Force Touch Trackpad
    const trackpad = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.008, 0.68), trackpadMat);
    trackpad.position.set(0, baseH + 0.016, 0.64);
    laptopRoot.add(trackpad);

    // 4. Side Speaker Grilles & USB-C Ports
    const portGeo = new THREE.BoxGeometry(0.02, 0.026, 0.12);
    [-0.55, -0.35].forEach((zPos) => {
      const portL = new THREE.Mesh(portGeo, darkMetalMat);
      portL.position.set(-baseW / 2 - 0.012, baseH * 0.42, zPos);
      laptopRoot.add(portL);
    });
    const portR = new THREE.Mesh(portGeo, darkMetalMat);
    portR.position.set(baseW / 2 + 0.012, baseH * 0.42, -0.45);
    laptopRoot.add(portR);

    // 5. Rear Precision Hinge Cylinder
    const hingeMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 2.24, 18),
      darkMetalMat
    );
    hingeMesh.rotation.z = Math.PI / 2;
    hingeMesh.position.set(0, baseH + 0.012, -baseD / 2 + 0.05);
    laptopRoot.add(hingeMesh);

    // 6. Articulated Screen Lid Pivot Group (Opens from 0° closed -> 108° open!)
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, baseH + 0.022, -baseD / 2 + 0.04);
    laptopRoot.add(lidPivot);

    const lidThick = 0.042;
    const lidShape = createRoundedRectShape(THREE, baseW, baseD, 0.14);
    const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
      depth: lidThick,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 4
    });
    // Position lid so bottom edge sits cleanly at hinge (y=0) and extends upwards (+Y)
    const lidShell = new THREE.Mesh(lidGeo, aluminumMat);
    lidShell.position.set(0, baseD / 2, -lidThick);
    lidShell.castShadow = true;
    lidPivot.add(lidShell);

    // Glossy Black Glass Bezel on front of lid
    const bezelMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(baseW - 0.06, baseD - 0.06),
      new THREE.MeshStandardMaterial({ color: 0x05070b, metalness: 0.35, roughness: 0.14 })
    );
    bezelMesh.position.set(0, baseD / 2, 0.013);
    lidPivot.add(bezelMesh);

    // Illuminated 4K Display Panel
    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTexture,
      emissive: 0xffffff,
      emissiveMap: screenTexture,
      emissiveIntensity: 0.85,
      roughness: 0.12,
      metalness: 0.1
    });
    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(baseW - 0.19, baseD - 0.24), screenMat);
    screenPlane.position.set(0, baseD / 2 + 0.02, 0.016);
    lidPivot.add(screenPlane);

    // Subtle Glowing ZT Emblem on Back of Aluminum Lid
    const logoPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.48, 0.48),
      new THREE.MeshBasicMaterial({
        map: logoTexture,
        transparent: true,
        opacity: 0.78
      })
    );
    logoPlane.rotation.y = Math.PI;
    logoPlane.position.set(0, baseD / 2, -lidThick - 0.015);
    lidPivot.add(logoPlane);

    return { root: laptopRoot, lidPivot, screenMat, backlightMat };
  }

  /** Build Ultra-Detailed 3D Titanium Flagship Smartphone */
  function buildPhone3D(THREE, phoneScreenTexture, logoTexture) {
    const phoneRoot = new THREE.Group();

    const titaniumFrameMat = new THREE.MeshStandardMaterial({
      color: 0xbcb6ad, // Natural Titanium
      metalness: 0.9,
      roughness: 0.22
    });

    const frostedBackMat = new THREE.MeshStandardMaterial({
      color: 0xa6a097,
      metalness: 0.45,
      roughness: 0.38
    });

    const lensRingMat = new THREE.MeshStandardMaterial({
      color: 0xd6d1c9,
      metalness: 0.95,
      roughness: 0.12
    });

    const sapphireGlassMat = new THREE.MeshStandardMaterial({
      color: 0x0b1020,
      metalness: 0.92,
      roughness: 0.05
    });

    const pW = 1.24;
    const pH = 2.52;
    const pD = 0.13;

    // 1. Precision Rounded Grade-5 Titanium Chassis
    const bodyShape = createRoundedRectShape(THREE, pW, pH, 0.2);
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: pD,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 5
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, titaniumFrameMat);
    bodyMesh.position.z = -pD / 2;
    bodyMesh.castShadow = true;
    phoneRoot.add(bodyMesh);

    // 2. Frosted Back Glass Panel
    const backShape = createRoundedRectShape(THREE, pW - 0.06, pH - 0.06, 0.18);
    const backGlass = new THREE.Mesh(new THREE.ShapeGeometry(backShape), frostedBackMat);
    backGlass.rotation.y = Math.PI;
    backGlass.position.z = -pD / 2 - 0.022;
    phoneRoot.add(backGlass);

    // Subtle ZT emblem on rear glass
    const rearLogo = new THREE.Mesh(
      new THREE.PlaneGeometry(0.28, 0.28),
      new THREE.MeshBasicMaterial({ map: logoTexture, transparent: true, opacity: 0.35 })
    );
    rearLogo.rotation.y = Math.PI;
    rearLogo.position.set(0, 0.05, -pD / 2 - 0.025);
    phoneRoot.add(rearLogo);

    // 3. Raised Pro Triple-Camera Plateau
    const camPlateShape = createRoundedRectShape(THREE, 0.56, 0.58, 0.11);
    const camPlateGeo = new THREE.ExtrudeGeometry(camPlateShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3
    });
    const camPlate = new THREE.Mesh(camPlateGeo, frostedBackMat);
    camPlate.position.set(0.24, 0.82, -pD / 2 - 0.06);
    phoneRoot.add(camPlate);

    // Three Pro Sapphire Lenses + Metallic Bezel Rings
    const lensCoords = [
      [0.37, 0.96],
      [0.37, 0.68],
      [0.12, 0.82]
    ];
    lensCoords.forEach(([lx, ly]) => {
      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.115, 0.06, 28),
        lensRingMat
      );
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(lx, ly, -pD / 2 - 0.08);
      phoneRoot.add(barrel);

      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.086, 0.086, 0.065, 24),
        sapphireGlassMat
      );
      glass.rotation.x = Math.PI / 2;
      glass.position.set(lx, ly, -pD / 2 - 0.083);
      phoneRoot.add(glass);

      // Inner optical blue/purple glint
      const optic = new THREE.Mesh(
        new THREE.CircleGeometry(0.036, 18),
        new THREE.MeshBasicMaterial({ color: 0x3b82f6 })
      );
      optic.rotation.y = Math.PI;
      optic.position.set(lx, ly, -pD / 2 - 0.117);
      phoneRoot.add(optic);
    });

    // LED Flash + LiDAR Sensor
    const flash = new THREE.Mesh(
      new THREE.CircleGeometry(0.038, 16),
      new THREE.MeshBasicMaterial({ color: 0xfef3c7 })
    );
    flash.rotation.y = Math.PI;
    flash.position.set(0.12, 0.98, -pD / 2 - 0.074);
    phoneRoot.add(flash);

    const lidar = new THREE.Mesh(
      new THREE.CircleGeometry(0.038, 16),
      new THREE.MeshBasicMaterial({ color: 0x111827 })
    );
    lidar.rotation.y = Math.PI;
    lidar.position.set(0.12, 0.66, -pD / 2 - 0.074);
    phoneRoot.add(lidar);

    // 4. Front Glossy Black Bezel + Glowing OLED Display
    const frontBezel = new THREE.Mesh(
      new THREE.ShapeGeometry(createRoundedRectShape(THREE, pW - 0.04, pH - 0.04, 0.18)),
      new THREE.MeshStandardMaterial({ color: 0x04060a, roughness: 0.1, metalness: 0.3 })
    );
    frontBezel.position.z = pD / 2 + 0.022;
    phoneRoot.add(frontBezel);

    const phoneScreenMat = new THREE.MeshStandardMaterial({
      map: phoneScreenTexture,
      emissive: 0xffffff,
      emissiveMap: phoneScreenTexture,
      emissiveIntensity: 0.9,
      roughness: 0.08,
      metalness: 0.1
    });
    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(pW - 0.11, pH - 0.12), phoneScreenMat);
    screenPlane.position.z = pD / 2 + 0.026;
    phoneRoot.add(screenPlane);

    // 5. Metallic Side Buttons (Power, Volume, Action)
    const powerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.32, 0.04), titaniumFrameMat);
    powerBtn.position.set(pW / 2 + 0.022, 0.24, 0);
    phoneRoot.add(powerBtn);

    [0.45, 0.15, -0.1].forEach((yPos, i) => {
      const btn = new THREE.Mesh(
        new THREE.BoxGeometry(0.025, i === 0 ? 0.14 : 0.22, 0.04),
        titaniumFrameMat
      );
      btn.position.set(-pW / 2 - 0.022, yPos, 0);
      phoneRoot.add(btn);
    });

    return { root: phoneRoot, screenMat: phoneScreenMat };
  }

  /** Update floating HUD caption & scene pills */
  function updateHeroHUD(index) {
    const info = SCENES[index];
    const eyebrowEl = document.getElementById('hero-ad-eyebrow');
    const titleEl = document.getElementById('hero-ad-title');
    const descEl = document.getElementById('hero-ad-desc');
    const priceEl = document.getElementById('hero-price-chip');
    const ctaEl = document.getElementById('hero-cta-btn');

    if (eyebrowEl) eyebrowEl.textContent = info.eyebrow;
    if (titleEl) titleEl.textContent = info.title;
    if (descEl) descEl.textContent = info.desc;
    if (priceEl) priceEl.textContent = info.priceText;
    if (ctaEl) {
      ctaEl.textContent = info.ctaText;
      ctaEl.setAttribute('href', info.ctaRoute);
    }

    document.querySelectorAll('.hero-scene-btn').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === index);
    });

    // Update fallback image if fallback mode is active
    const fallbackImg = document.getElementById('hero-fallback-img');
    if (fallbackImg) {
      fallbackImg.src = info.fallbackImage;
      fallbackImg.alt = info.title;
    }
  }

  /** Render graceful interactive CSS-3D fallback if Three.js CDN/WebGL unavailable */
  function mountFallback(container) {
    container.innerHTML = `
      <div class="hero-fallback-stage">
        <img id="hero-fallback-img" class="hero-fallback-device" src="${SCENES[0].fallbackImage}" alt="Zubby Teck 3D Showcase" />
      </div>
    `;
    updateHeroHUD(0);

    let last = performance.now();
    function tick(now) {
      if (!state.mounted) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      state.sceneTime += dt;
      if (state.sceneTime >= SCENE_DURATION) {
        state.sceneTime = 0;
        state.sceneIndex = (state.sceneIndex + 1) % SCENES.length;
        updateHeroHUD(state.sceneIndex);
      }
      const fill = document.getElementById('hero-progress-fill');
      if (fill) fill.style.width = `${(state.sceneTime / SCENE_DURATION) * 100}%`;
      state.rafId = requestAnimationFrame(tick);
    }
    state.rafId = requestAnimationFrame(tick);
  }

  function mount(containerEl) {
    unmount();
    if (!containerEl) return;

    state.mounted = true;
    state.sceneIndex = 0;
    state.sceneTime = 0;
    state.isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    const THREE = window.THREE;
    if (!THREE) {
      mountFallback(containerEl);
      // Automatically upgrade to full WebGL 3D the moment Three.js module loads
      const upgradeHandler = () => {
        window.removeEventListener('zubby:threeready', upgradeHandler);
        if (state.mounted && document.body.contains(containerEl)) {
          mount(containerEl);
        }
      };
      window.addEventListener('zubby:threeready', upgradeHandler);
      state._threeReadyHandler = upgradeHandler;
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (_) {
      mountFallback(containerEl);
      return;
    }

    containerEl.innerHTML = '';
    const width = containerEl.clientWidth || window.innerWidth;
    const height = containerEl.clientHeight || 540;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = state.isDark ? 1.15 : 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerEl.appendChild(renderer.domElement);
    state.renderer = renderer;

    const scene = new THREE.Scene();
    let currentEnv = createStudioEnvironment(THREE, renderer, state.isDark);
    scene.environment = currentEnv;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    function updateCameraResponsive(w) {
      if (w < 600) {
        camera.position.set(0, 1.2, 8.2);
        camera.lookAt(0, -0.52, 0);
      } else if (w < 960) {
        camera.position.set(0, 1.15, 7.0);
        camera.lookAt(0, -0.35, 0);
      } else {
        camera.position.set(0, 1.12, 5.85);
        camera.lookAt(-0.35, -0.08, 0);
      }
    }
    updateCameraResponsive(width);

    // Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, state.isDark ? 0.45 : 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, state.isDark ? 1.8 : 2.1);
    keyLight.position.set(4.5, 7.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const rimLightCool = new THREE.PointLight(0x38bdf8, state.isDark ? 4.2 : 1.1, 16);
    rimLightCool.position.set(-4.2, 2.8, -3.2);
    scene.add(rimLightCool);

    const rimLightViolet = new THREE.PointLight(0x818cf8, state.isDark ? 3.5 : 0.7, 16);
    rimLightViolet.position.set(4.5, 2.2, -3.0);
    scene.add(rimLightViolet);

    // Subtle Shadow Catcher Floor & Halo Ring
    const floorShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.ShadowMaterial({ opacity: state.isDark ? 0.45 : 0.16 })
    );
    floorShadow.rotation.x = -Math.PI / 2;
    floorShadow.position.y = -0.82;
    floorShadow.receiveShadow = true;
    scene.add(floorShadow);

    const stageRingMat = new THREE.MeshBasicMaterial({
      color: state.isDark ? 0x38bdf8 : 0x94a3b8,
      transparent: true,
      opacity: state.isDark ? 0.24 : 0.22,
      side: THREE.DoubleSide
    });
    const stageRing = new THREE.Mesh(new THREE.RingGeometry(2.1, 2.135, 72), stageRingMat);
    stageRing.rotation.x = -Math.PI / 2;
    stageRing.position.y = -0.81;
    scene.add(stageRing);

    // Ambient Floating Tech Particles across Full Width
    const pCount = 85;
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 1] = (Math.random() - 0.35) * 5.2;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: state.isDark ? 0x7dd3fc : 0x64748b,
      size: 0.045,
      transparent: true,
      opacity: state.isDark ? 0.55 : 0.28
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Build 3D Models
    const laptopScreen = createLaptopScreenTexture(THREE);
    const phoneScreen = createPhoneScreenTexture(THREE);
    const logoTex = createLogoDecalTexture(THREE);

    const laptop = buildLaptop3D(THREE, laptopScreen.texture, logoTex);
    const phone = buildPhone3D(THREE, phoneScreen.texture, logoTex);

    const stageGroup = new THREE.Group();
    stageGroup.position.y = 0.06;
    scene.add(stageGroup);
    stageGroup.add(laptop.root);
    stageGroup.add(phone.root);

    // Apply Theme Updates Live when Auto-Theme Flips!
    function onThemeChange(ev) {
      const dark = ev.detail.theme === 'dark';
      state.isDark = dark;
      if (currentEnv) currentEnv.dispose();
      currentEnv = createStudioEnvironment(THREE, renderer, dark);
      scene.environment = currentEnv;
      renderer.toneMappingExposure = dark ? 1.18 : 1.05;
      ambientLight.intensity = dark ? 0.45 : 0.78;
      keyLight.intensity = dark ? 1.8 : 2.15;
      rimLightCool.intensity = dark ? 4.4 : 1.0;
      rimLightViolet.intensity = dark ? 3.6 : 0.65;
      floorShadow.material.opacity = dark ? 0.48 : 0.15;
      stageRingMat.color.setHex(dark ? 0x38bdf8 : 0x94a3b8);
      stageRingMat.opacity = dark ? 0.26 : 0.2;
      particleMat.color.setHex(dark ? 0x7dd3fc : 0x64748b);
      particleMat.opacity = dark ? 0.55 : 0.28;
    }
    window.addEventListener('zubby:themechange', onThemeChange);
    state._themeHandler = onThemeChange;

    // Interactive Drag-to-Orbit (Mouse & Touch)
    function onPointerDown(e) {
      state.isDragging = true;
      state.lastPointerX = e.clientX;
      state.lastPointerY = e.clientY;
      state.lastInteractionTime = performance.now();
    }

    function onPointerMove(e) {
      if (!state.isDragging) return;
      const dx = e.clientX - state.lastPointerX;
      const dy = e.clientY - state.lastPointerY;
      state.lastPointerX = e.clientX;
      state.lastPointerY = e.clientY;
      state.targetYawOffset += dx * 0.009;
      state.targetPitchOffset = Math.max(-0.35, Math.min(0.42, state.targetPitchOffset + dy * 0.005));
      state.lastInteractionTime = performance.now();
    }

    function onPointerUp() {
      state.isDragging = false;
    }

    containerEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    state._cleanupPointers = () => {
      containerEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    // Responsive ResizeObserver
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          updateCameraResponsive(w);
          renderer.setSize(w, h);
        }
      }
    });
    ro.observe(containerEl);
    state.resizeObserver = ro;

    updateHeroHUD(0);

    // Master Animation Loop
    let lastNow = performance.now();
    let elapsedTotal = 0;
    let frameCounter = 0;

    function animate(now) {
      if (!state.mounted) return;
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      elapsedTotal += dt;
      frameCounter++;

      // Advance ad chapter timeline automatically (pause auto-advance while actively dragging)
      if (!state.isDragging) {
        state.sceneTime += dt;
        if (state.sceneTime >= SCENE_DURATION) {
          state.sceneTime = 0;
          state.sceneIndex = (state.sceneIndex + 1) % SCENES.length;
          updateHeroHUD(state.sceneIndex);
        }
      }

      // Gently relax user orbit offset back toward zero 4s after releasing drag
      if (!state.isDragging && now - state.lastInteractionTime > 4000) {
        state.targetYawOffset *= 0.96;
        state.targetPitchOffset *= 0.96;
      }
      state.userYawOffset += (state.targetYawOffset - state.userYawOffset) * 0.1;
      state.userPitchOffset += (state.targetPitchOffset - state.userPitchOffset) * 0.1;

      // Update animated screen CanvasTextures every 3 frames (~20fps video texture, silky smooth & lightweight)
      if (frameCounter % 3 === 0) {
        laptopScreen.draw(elapsedTotal);
        phoneScreen.draw(elapsedTotal);
      }

      const t = state.sceneTime;
      const progress = Math.min(1, t / SCENE_DURATION);
      const fill = document.getElementById('hero-progress-fill');
      if (fill) fill.style.width = `${progress * 100}%`;

      // Subtle ambient particle drift
      particles.rotation.y = elapsedTotal * 0.04;
      stageRing.rotation.z = elapsedTotal * 0.12;

      // Smoothly interpolate Laptop & Phone poses based on active 3D Ad Chapter
      let lapScaleT = 0;
      let lapPosX = 0;
      let lapPosY = -0.15;
      let lapRotY = 0;
      let lapLidAngle = Math.PI / 2; // closed = Math.PI/2 (lies flat over keyboard)

      let phScaleT = 0;
      let phPosX = 0;
      let phPosY = 0.45;
      let phRotY = 0;
      let phRotZ = 0;

      if (state.sceneIndex === 0) {
        // CHAPTER 0: PRO LAPTOP OPENS UP & TURNS 360° TO SHOWCASE EVERY ANGLE
        const enter = easeOutCubic(t / 1.1);
        const exit = t > SCENE_DURATION - 0.8 ? 1 - easeInOutCubic((t - (SCENE_DURATION - 0.8)) / 0.8) : 1;
        lapScaleT = 1.05 * enter * exit;
        lapPosX = 0;
        lapPosY = -0.2 + Math.sin(elapsedTotal * 1.6) * 0.06;

        // Lid opens from closed (+90deg forward over keyboard) -> -0.32 rad (~108deg open!)
        const openProgress = easeInOutCubic((t - 0.45) / 1.85);
        lapLidAngle = (Math.PI * 0.49) * (1 - openProgress) + (-0.32) * openProgress;

        // Smooth full 360° turntable orbit after opening
        const spinT = Math.max(0, t - 1.2) / (SCENE_DURATION - 1.6);
        lapRotY = -0.45 + easeInOutCubic(Math.min(1, spinT)) * (Math.PI * 2.15);

        // Screen illuminates as lid opens
        laptop.screenMat.emissiveIntensity = 0.15 + openProgress * 0.85;
        laptop.backlightMat.opacity = 0.1 + openProgress * 0.42;

        // Phone tucked away cleanly
        phScaleT = 0.001;
      } else if (state.sceneIndex === 1) {
        // CHAPTER 1: FLAGSHIP TITANIUM SMARTPHONE ENTERS & SPINS 360° SHOWING FRONT OLED & TRIPLE CAMERAS
        const enter = easeOutCubic(t / 1.0);
        const exit = t > SCENE_DURATION - 0.8 ? 1 - easeInOutCubic((t - (SCENE_DURATION - 0.8)) / 0.8) : 1;
        phScaleT = 1.08 * enter * exit;
        phPosX = 0;
        phPosY = 0.56 + Math.sin(elapsedTotal * 1.9) * 0.07;
        // Full 360° cinematic showcase spin showing OLED display -> titanium edge -> Pro triple camera -> front
        phRotY = -0.35 + (t / SCENE_DURATION) * (Math.PI * 2.25);
        phRotZ = Math.sin(elapsedTotal * 1.2) * 0.08;

        lapScaleT = 0.001;
      } else {
        // CHAPTER 2: COMPLETE ZUBBY ECOSYSTEM (OPEN LAPTOP + FLOATING FLAGSHIP PHONE SIDE BY SIDE)
        const enter = easeOutCubic(t / 1.1);
        const exit = t > SCENE_DURATION - 0.8 ? 1 - easeInOutCubic((t - (SCENE_DURATION - 0.8)) / 0.8) : 1;
        const envFactor = enter * exit;

        lapScaleT = 0.88 * envFactor;
        lapPosX = -0.78;
        lapPosY = -0.18 + Math.sin(elapsedTotal * 1.5) * 0.05;
        lapLidAngle = -0.28;
        lapRotY = 0.35 + Math.sin(elapsedTotal * 0.65) * 0.38;
        laptop.screenMat.emissiveIntensity = 0.92;

        phScaleT = 0.82 * envFactor;
        phPosX = 1.48;
        phPosY = 0.55 + Math.cos(elapsedTotal * 1.7) * 0.07;
        phRotY = -0.42 + (t / SCENE_DURATION) * Math.PI * 2;
        phRotZ = -0.06;
      }

      // Apply smooth spring interpolation
      laptop.root.scale.lerp(new THREE.Vector3(lapScaleT, lapScaleT, lapScaleT), 0.14);
      laptop.root.position.x += (lapPosX - laptop.root.position.x) * 0.12;
      laptop.root.position.y += (lapPosY - laptop.root.position.y) * 0.12;
      laptop.root.rotation.y = lapRotY + state.userYawOffset;
      laptop.root.rotation.x = 0.12 + state.userPitchOffset;
      laptop.lidPivot.rotation.x += (lapLidAngle - laptop.lidPivot.rotation.x) * 0.14;
      laptop.root.visible = laptop.root.scale.x > 0.02;

      phone.root.scale.lerp(new THREE.Vector3(phScaleT, phScaleT, phScaleT), 0.14);
      phone.root.position.x += (phPosX - phone.root.position.x) * 0.12;
      phone.root.position.y += (phPosY - phone.root.position.y) * 0.12;
      phone.root.rotation.y = phRotY + state.userYawOffset;
      phone.root.rotation.x = 0.06 + state.userPitchOffset;
      phone.root.rotation.z = phRotZ;
      phone.root.visible = phone.root.scale.x > 0.02;

      renderer.render(scene, camera);
      state.rafId = requestAnimationFrame(animate);
    }

    state.rafId = requestAnimationFrame(animate);
  }

  function setScene(index) {
    if (index < 0 || index >= SCENES.length) return;
    state.sceneIndex = index;
    state.sceneTime = 0;
    state.targetYawOffset = 0;
    state.targetPitchOffset = 0;
    updateHeroHUD(index);
  }

  function unmount() {
    state.mounted = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (state._themeHandler) {
      window.removeEventListener('zubby:themechange', state._themeHandler);
      state._themeHandler = null;
    }
    if (state._threeReadyHandler) {
      window.removeEventListener('zubby:threeready', state._threeReadyHandler);
      state._threeReadyHandler = null;
    }
    if (state._cleanupPointers) {
      state._cleanupPointers();
      state._cleanupPointers = null;
    }
    if (state.resizeObserver) {
      state.resizeObserver.disconnect();
      state.resizeObserver = null;
    }
    if (state.renderer) {
      state.renderer.dispose();
      state.renderer = null;
    }
  }

  return {
    SCENES,
    mount,
    unmount,
    setScene
  };
})();
