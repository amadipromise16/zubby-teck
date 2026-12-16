/**
 * ZUBBY TECK — Full-Width Pure Hardware 3D Showcase (Three.js WebGL)
 *
 * Scene 0: Pure 2025 MacBook Pro — opens smoothly from closed clamshell to 108° and rotates 360°
 * Scene 1: Pure iPhone 18 / 17 Pro Max (Deep Burgundy / Copper Titanium) — full 360° showcase with wide Pro camera bar
 * Scene 2: MacBook Pro + Burgundy iPhone Pro Max Duo orbiting side by side
 *
 * Clean unobstructed framing on both mobile & desktop — floating transparent typography only.
 * Adapts lighting & studio reflections instantaneously to automatic Light/Dark mode.
 */

window.ZubbyHero3D = (function createHero3DController() {
  const SCENES = [
    {
      id: 'macbook',
      label: 'MacBook Pro 2025',
      eyebrow: 'NEW ARRIVAL · 2025 SERIES',
      title: 'MacBook Pro M4.',
      desc: 'Authentic 2019–2025 MacBooks, Dell XPS & HP Pro. Brand New & UK Used.',
      ctaText: 'Shop Mac & Laptops',
      ctaRoute: '#/laptops',
      fallbackImage: './assets/macbook-pro.jpg'
    },
    {
      id: 'iphone',
      label: 'iPhone 18 Pro Max',
      eyebrow: 'DEEP BURGUNDY · TITANIUM',
      title: 'iPhone 18 & 17 Pro Max.',
      desc: 'From iPhone X to 18 Pro Max. Choose 64GB–1TB & Brand New or UK Used.',
      ctaText: 'Shop iPhones',
      ctaRoute: '#/iphones',
      fallbackImage: './assets/iphone-17-orange.jpg'
    },
    {
      id: 'duo',
      label: 'Pro Ecosystem',
      eyebrow: 'ZUBBY TECK STORE · NIGERIA',
      title: 'Original Devices. Zero Gamble.',
      desc: 'Pay on Delivery (Owerri), Store Pickup, or fast nationwide WhatsApp dispatch.',
      ctaText: 'Explore Shop',
      ctaRoute: '#/shop',
      fallbackImage: './assets/iphone-16-pro.jpg'
    }
  ];

  const SCENE_DURATION = 9.0;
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

  function createStudioEnvironment(THREE, renderer, isDark) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(isDark ? 0x090b10 : 0xf4f5f7);

    const topSoftbox = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 14),
      new THREE.MeshBasicMaterial({ color: isDark ? 0xcbd5e1 : 0xffffff, side: THREE.DoubleSide })
    );
    topSoftbox.position.set(0, 9, 1);
    topSoftbox.rotation.x = Math.PI / 2;
    envScene.add(topSoftbox);

    const leftStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 7),
      new THREE.MeshBasicMaterial({ color: isDark ? 0xfb923c : 0xfff7ed, side: THREE.DoubleSide })
    );
    leftStrip.position.set(-10, 3, 2);
    leftStrip.rotation.y = Math.PI / 2;
    envScene.add(leftStrip);

    const rightStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 7),
      new THREE.MeshBasicMaterial({ color: isDark ? 0x94a3b8 : 0xffffff, side: THREE.DoubleSide })
    );
    rightStrip.position.set(10, 3, -2);
    rightStrip.rotation.y = -Math.PI / 2;
    envScene.add(rightStrip);

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  }

  /** Pure 2025 MacBook Pro Display Wallpaper (NO store branding — authentic clean macOS look) */
  function createMacBookScreenTexture(THREE) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    function draw(time) {
      const w = canvas.width;
      const h = canvas.height;

      // Iconic sleek MacBook Pro Space Black geometric ribbon wallpaper
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#050608');
      bg.addColorStop(0.5, '#0f131b');
      bg.addColorStop(1, '#040507');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Flowing sculpted metallic ribbons (echoing real 2025 MacBook Pro wallpaper)
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        const yCenter = h * (0.24 + i * 0.14);
        ctx.moveTo(0, yCenter);
        for (let x = 0; x <= w; x += 20) {
          const wave =
            Math.sin(x * 0.0055 + time * 0.65 + i * 1.15) * 62 +
            Math.cos(x * 0.009 - time * 0.4 + i * 0.8) * 28;
          ctx.lineTo(x, yCenter + wave);
        }
        ctx.lineWidth = 42 - i * 4;
        const rg = ctx.createLinearGradient(0, yCenter - 80, w, yCenter + 80);
        if (i % 2 === 0) {
          rg.addColorStop(0, 'rgba(226, 232, 240, 0.06)');
          rg.addColorStop(0.35, 'rgba(248, 250, 252, 0.34)');
          rg.addColorStop(0.68, 'rgba(148, 163, 184, 0.14)');
          rg.addColorStop(1, 'rgba(255, 90, 31, 0.14)');
        } else {
          rg.addColorStop(0, 'rgba(56, 189, 248, 0.10)');
          rg.addColorStop(0.5, 'rgba(203, 213, 225, 0.24)');
          rg.addColorStop(1, 'rgba(30, 41, 59, 0.08)');
        }
        ctx.strokeStyle = rg;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // Authentic Top macOS Menu Bar + Camera Notch
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.fillRect(0, 0, w, 28);
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.roundRect(w / 2 - 68, 0, 136, 30, [0, 0, 10, 10]);
      ctx.fill();

      // Subtle macOS Dock at bottom
      const dw = 310;
      const dh = 42;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.beginPath();
      ctx.roundRect((w - dw) / 2, h - 56, dw, dh, 14);
      ctx.fill();
      const dockColors = ['#3b82f6', '#22c55e', '#f97316', '#a855f7', '#ec4899', '#e2e8f0', '#06b6d4'];
      dockColors.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.roundRect((w - dw) / 2 + 16 + i * 41, h - 48, 26, 26, 7);
        ctx.fill();
      });

      texture.needsUpdate = true;
    }

    draw(0);
    return { texture, draw };
  }

  /** Pure Authentic iPhone 18/17 Pro Max OLED Wallpaper (Burgundy / Copper Glow, clean 9:41 lock screen) */
  function createIPhoneScreenTexture(THREE) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    function draw(time) {
      const w = canvas.width;
      const h = canvas.height;
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#120609');
      bg.addColorStop(0.5, '#3b0d19');
      bg.addColorStop(1, '#090406');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Liquid copper/burgundy/gold flagship OLED waves
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const cx = w * 0.5 + Math.sin(time * 0.7 + i * 1.7) * 85;
        const cy = h * (0.42 + i * 0.11);
        const rad = 180 + i * 48;
        const rg = ctx.createRadialGradient(cx, cy, 10, cx, cy, rad);
        if (i % 2 === 0) {
          rg.addColorStop(0, 'rgba(255, 115, 55, 0.58)');
          rg.addColorStop(0.5, 'rgba(159, 18, 57, 0.36)');
          rg.addColorStop(1, 'rgba(18, 6, 9, 0)');
        } else {
          rg.addColorStop(0, 'rgba(251, 191, 146, 0.34)');
          rg.addColorStop(1, 'rgba(18, 6, 9, 0)');
        }
        ctx.fillStyle = rg;
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dynamic Island
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.roundRect(w / 2 - 68, 28, 136, 34, 18);
      ctx.fill();

      // Clean iOS Lock Screen Time ONLY (Zero promotional text plastered on the phone)
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255, 240, 232, 0.85)';
      ctx.font = '600 22px Inter, sans-serif';
      ctx.fillText('Wednesday, 16 December', w / 2, 134);

      ctx.fillStyle = 'rgba(255, 250, 245, 0.96)';
      ctx.font = '800 124px Inter, sans-serif';
      ctx.fillText('9:41', w / 2, 256);

      // Flashlight & Camera minimal lock buttons
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.beginPath();
      ctx.arc(92, h - 88, 30, 0, Math.PI * 2);
      ctx.arc(w - 92, h - 88, 30, 0, Math.PI * 2);
      ctx.fill();

      // Home indicator bar
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath();
      ctx.roundRect(w / 2 - 86, h - 26, 172, 7, 4);
      ctx.fill();

      texture.needsUpdate = true;
    }

    draw(0);
    return { texture, draw };
  }

  /** Clean Glossy Metallic Apple-Style Silhouette Emblem for Rear Lid & Phone Back */
  function createCleanAppleEmblemTexture(THREE, colorHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    ctx.fillStyle = colorHex;

    // Minimalist geometric bitten-apple emblem silhouette
    ctx.beginPath();
    ctx.moveTo(128, 86);
    ctx.bezierCurveTo(106, 74, 72, 82, 68, 124);
    ctx.bezierCurveTo(64, 168, 92, 212, 114, 212);
    ctx.bezierCurveTo(122, 212, 124, 206, 132, 206);
    ctx.bezierCurveTo(140, 206, 144, 212, 152, 212);
    ctx.bezierCurveTo(174, 212, 196, 174, 194, 152);
    ctx.bezierCurveTo(170, 142, 168, 110, 190, 98);
    ctx.bezierCurveTo(178, 80, 152, 76, 128, 86);
    ctx.closePath();
    ctx.fill();

    // Leaf
    ctx.beginPath();
    ctx.ellipse(144, 58, 18, 9, -Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /** Build Pure 2025 Apple MacBook Pro 3D Model */
  function buildMacBook3D(THREE, screenTexture, emblemTexture) {
    const root = new THREE.Group();

    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0xd4d8df, // Anodized Silver / Space Aluminum
      metalness: 0.9,
      roughness: 0.2
    });
    const darkWellMat = new THREE.MeshStandardMaterial({
      color: 0x111318,
      metalness: 0.45,
      roughness: 0.45
    });
    const keyMat = new THREE.MeshStandardMaterial({
      color: 0x0b0d11,
      metalness: 0.25,
      roughness: 0.52
    });
    const trackpadMat = new THREE.MeshStandardMaterial({
      color: 0xc2c8d1,
      metalness: 0.78,
      roughness: 0.14
    });

    const baseW = 3.15;
    const baseD = 2.15;
    const baseH = 0.082;

    const baseGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(THREE, baseW, baseD, 0.14), {
      depth: baseH,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.016,
      bevelSegments: 4
    });
    baseGeo.rotateX(Math.PI / 2);
    const baseMesh = new THREE.Mesh(baseGeo, chassisMat);
    baseMesh.position.y = baseH;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    root.add(baseMesh);

    const kbWell = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.016, 1.02), darkWellMat);
    kbWell.position.set(0, baseH + 0.012, -0.22);
    root.add(kbWell);

    const backlightMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.35
    });
    const backlightPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.58, 0.94), backlightMat);
    backlightPlane.rotation.x = -Math.PI / 2;
    backlightPlane.position.set(0, baseH + 0.021, -0.22);
    root.add(backlightPlane);

    const rows = 5;
    const cols = 13;
    const keyGeo = new THREE.BoxGeometry(0.165, 0.022, 0.145);
    const keyInst = new THREE.InstancedMesh(keyGeo, keyMat, rows * cols);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dummy.position.set(-1.16 + c * 0.193, baseH + 0.026, -0.60 + r * 0.188);
        dummy.scale.set(r === 4 && c >= 4 && c <= 8 ? 1.12 : 1, 1, 1);
        dummy.updateMatrix();
        keyInst.setMatrixAt(idx++, dummy.matrix);
      }
    }
    root.add(keyInst);

    const trackpad = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.008, 0.7), trackpadMat);
    trackpad.position.set(0, baseH + 0.016, 0.64);
    root.add(trackpad);

    // Side MagSafe + Thunderbolt Ports
    const portGeo = new THREE.BoxGeometry(0.02, 0.024, 0.11);
    [-0.58, -0.38, -0.18].forEach((zPos) => {
      const pL = new THREE.Mesh(portGeo, darkWellMat);
      pL.position.set(-baseW / 2 - 0.012, baseH * 0.45, zPos);
      root.add(pL);
    });

    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 2.24, 18), darkWellMat);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(0, baseH + 0.012, -baseD / 2 + 0.05);
    root.add(hinge);

    // Articulated Lid Pivot
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, baseH + 0.02, -baseD / 2 + 0.04);
    root.add(lidPivot);

    const lidThick = 0.038;
    const lidGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(THREE, baseW, baseD, 0.14), {
      depth: lidThick,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 4
    });
    const lidShell = new THREE.Mesh(lidGeo, chassisMat);
    lidShell.position.set(0, baseD / 2, -lidThick);
    lidShell.castShadow = true;
    lidPivot.add(lidShell);

    const bezel = new THREE.Mesh(
      new THREE.PlaneGeometry(baseW - 0.05, baseD - 0.05),
      new THREE.MeshStandardMaterial({ color: 0x050608, metalness: 0.35, roughness: 0.12 })
    );
    bezel.position.set(0, baseD / 2, 0.013);
    lidPivot.add(bezel);

    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTexture,
      emissive: 0xffffff,
      emissiveMap: screenTexture,
      emissiveIntensity: 0.92,
      roughness: 0.08,
      metalness: 0.08
    });
    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(baseW - 0.16, baseD - 0.2), screenMat);
    screenPlane.position.set(0, baseD / 2 + 0.015, 0.016);
    lidPivot.add(screenPlane);

    // Subtle Polished Mirror Emblem on Back of MacBook Lid (NO store text/logo)
    const emblem = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, 0.42),
      new THREE.MeshBasicMaterial({ map: emblemTexture, transparent: true, opacity: 0.65 })
    );
    emblem.rotation.y = Math.PI;
    emblem.position.set(0, baseD / 2, -lidThick - 0.014);
    lidPivot.add(emblem);

    return { root, lidPivot, screenMat, backlightMat };
  }

  /** Build Pure iPhone 18 / 17 Pro Max 3D Model (Deep Burgundy-Copper Titanium + Wide Pro Camera Bar) */
  function buildIPhone3D(THREE, phoneScreenTexture, emblemTexture) {
    const root = new THREE.Group();

    // Rich Deep Burgundy / Copper Titanium Finish
    const burgundyFrameMat = new THREE.MeshStandardMaterial({
      color: 0x7c1d30,
      metalness: 0.88,
      roughness: 0.22
    });

    const burgundyBackMat = new THREE.MeshStandardMaterial({
      color: 0x621426,
      metalness: 0.45,
      roughness: 0.36
    });

    const plateauMat = new THREE.MeshStandardMaterial({
      color: 0x751a2e,
      metalness: 0.75,
      roughness: 0.22
    });

    const lensRingMat = new THREE.MeshStandardMaterial({
      color: 0xa63c50,
      metalness: 0.95,
      roughness: 0.12
    });

    const sapphireMat = new THREE.MeshStandardMaterial({
      color: 0x090d16,
      metalness: 0.92,
      roughness: 0.05
    });

    const pW = 1.26;
    const pH = 2.54;
    const pD = 0.13;

    const bodyGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(THREE, pW, pH, 0.22), {
      depth: pD,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 5
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, burgundyFrameMat);
    bodyMesh.position.z = -pD / 2;
    bodyMesh.castShadow = true;
    root.add(bodyMesh);

    // Matte Frosted Back Panel
    const backGlass = new THREE.Mesh(
      new THREE.ShapeGeometry(createRoundedRectShape(THREE, pW - 0.06, pH - 0.06, 0.19)),
      burgundyBackMat
    );
    backGlass.rotation.y = Math.PI;
    backGlass.position.z = -pD / 2 - 0.022;
    root.add(backGlass);

    // Subtle Center Rear Emblem
    const rearEmblem = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.32),
      new THREE.MeshBasicMaterial({ map: emblemTexture, transparent: true, opacity: 0.35 })
    );
    rearEmblem.rotation.y = Math.PI;
    rearEmblem.position.set(0, -0.05, -pD / 2 - 0.025);
    root.add(rearEmblem);

    // Wide iPhone 17/18 Pro Max Full-Width Camera Plateau Bar!
    const camBarGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(THREE, pW - 0.16, 0.62, 0.14), {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 4
    });
    const camBar = new THREE.Mesh(camBarGeo, plateauMat);
    camBar.position.set(0, 0.84, -pD / 2 - 0.062);
    root.add(camBar);

    // Triple Pro Lenses on Left of Plateau + LiDAR & Flash on Right (Authentic 17/18 Pro Max layout!)
    const lenses = [
      [0.34, 0.99],
      [0.34, 0.69],
      [0.08, 0.84]
    ];
    lenses.forEach(([lx, ly]) => {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.12, 0.062, 28), lensRingMat);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(lx, ly, -pD / 2 - 0.084);
      root.add(barrel);

      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.066, 24), sapphireMat);
      glass.rotation.x = Math.PI / 2;
      glass.position.set(lx, ly, -pD / 2 - 0.087);
      root.add(glass);

      const glint = new THREE.Mesh(
        new THREE.CircleGeometry(0.036, 18),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      glint.rotation.y = Math.PI;
      glint.position.set(lx, ly, -pD / 2 - 0.121);
      root.add(glint);
    });

    // Flash & LiDAR positioned cleanly on opposite side of wide camera plateau
    const flash = new THREE.Mesh(
      new THREE.CircleGeometry(0.042, 18),
      new THREE.MeshBasicMaterial({ color: 0xfef3c7 })
    );
    flash.rotation.y = Math.PI;
    flash.position.set(-0.34, 0.98, -pD / 2 - 0.076);
    root.add(flash);

    const lidar = new THREE.Mesh(
      new THREE.CircleGeometry(0.044, 18),
      new THREE.MeshBasicMaterial({ color: 0x090b10 })
    );
    lidar.rotation.y = Math.PI;
    lidar.position.set(-0.34, 0.70, -pD / 2 - 0.076);
    root.add(lidar);

    // Front OLED Display
    const frontBezel = new THREE.Mesh(
      new THREE.ShapeGeometry(createRoundedRectShape(THREE, pW - 0.04, pH - 0.04, 0.19)),
      new THREE.MeshStandardMaterial({ color: 0x040507, roughness: 0.1, metalness: 0.3 })
    );
    frontBezel.position.z = pD / 2 + 0.022;
    root.add(frontBezel);

    const screenMat = new THREE.MeshStandardMaterial({
      map: phoneScreenTexture,
      emissive: 0xffffff,
      emissiveMap: phoneScreenTexture,
      emissiveIntensity: 0.92,
      roughness: 0.08,
      metalness: 0.1
    });
    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(pW - 0.1, pH - 0.12), screenMat);
    screenPlane.position.z = pD / 2 + 0.026;
    root.add(screenPlane);

    // Side Metallic Buttons
    const powerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.32, 0.04), burgundyFrameMat);
    powerBtn.position.set(pW / 2 + 0.022, 0.24, 0);
    root.add(powerBtn);

    [0.46, 0.15, -0.1].forEach((yPos, i) => {
      const btn = new THREE.Mesh(
        new THREE.BoxGeometry(0.025, i === 0 ? 0.14 : 0.22, 0.04),
        burgundyFrameMat
      );
      btn.position.set(-pW / 2 - 0.022, yPos, 0);
      root.add(btn);
    });

    return { root, screenMat };
  }

  function updateHeroHUD(index) {
    const info = SCENES[index];
    const eyebrowEl = document.getElementById('hero-ad-eyebrow');
    const titleEl = document.getElementById('hero-ad-title');
    const descEl = document.getElementById('hero-ad-desc');
    const ctaEl = document.getElementById('hero-cta-btn');

    if (eyebrowEl) eyebrowEl.textContent = info.eyebrow;
    if (titleEl) titleEl.textContent = info.title;
    if (descEl) descEl.textContent = info.desc;
    if (ctaEl) {
      ctaEl.textContent = info.ctaText;
      ctaEl.setAttribute('href', info.ctaRoute);
    }

    document.querySelectorAll('.hero-scene-btn').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === index);
    });

    const fallbackImg = document.getElementById('hero-fallback-img');
    if (fallbackImg) {
      fallbackImg.src = info.fallbackImage;
      fallbackImg.alt = info.title;
    }
  }

  function mountFallback(container) {
    container.innerHTML = `
      <div class="hero-fallback-stage">
        <img id="hero-fallback-img" class="hero-fallback-device" src="${SCENES[0].fallbackImage}" alt="MacBook Pro 2025 Showcase" />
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
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (_) {
      mountFallback(containerEl);
      return;
    }

    containerEl.innerHTML = '';
    const width = containerEl.clientWidth || window.innerWidth;
    const height = containerEl.clientHeight || 560;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = state.isDark ? 1.18 : 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerEl.appendChild(renderer.domElement);
    state.renderer = renderer;

    const scene = new THREE.Scene();
    let currentEnv = createStudioEnvironment(THREE, renderer, state.isDark);
    scene.environment = currentEnv;

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 60);
    function updateCameraResponsive(w) {
      if (w < 640) {
        // Mobile portrait: lift model cleanly into upper 60% of hero — ZERO overlap with floating bottom text!
        camera.position.set(0, 1.05, 8.9);
        camera.lookAt(0, -0.78, 0);
      } else if (w < 1000) {
        camera.position.set(0, 1.05, 7.2);
        camera.lookAt(0, -0.45, 0);
      } else {
        // Desktop widescreen: frame hero model cleanly centered-right, floating text unobstructed at bottom-left!
        camera.position.set(0, 1.08, 5.95);
        camera.lookAt(-0.42, -0.14, 0);
      }
    }
    updateCameraResponsive(width);

    const ambientLight = new THREE.AmbientLight(0xffffff, state.isDark ? 0.52 : 0.82);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, state.isDark ? 1.9 : 2.2);
    keyLight.position.set(4.5, 7.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const rimWarm = new THREE.PointLight(0xff6b35, state.isDark ? 4.2 : 1.1, 16);
    rimWarm.position.set(-4.2, 2.8, -3.2);
    scene.add(rimWarm);

    const rimCool = new THREE.PointLight(0x94a3b8, state.isDark ? 3.2 : 0.9, 16);
    rimCool.position.set(4.5, 2.2, -3.0);
    scene.add(rimCool);

    const floorShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.ShadowMaterial({ opacity: state.isDark ? 0.45 : 0.14 })
    );
    floorShadow.rotation.x = -Math.PI / 2;
    floorShadow.position.y = -0.82;
    floorShadow.receiveShadow = true;
    scene.add(floorShadow);

    const macScreen = createMacBookScreenTexture(THREE);
    const phoneScreen = createIPhoneScreenTexture(THREE);
    const darkEmblem = createCleanAppleEmblemTexture(THREE, '#1e293b');
    const lightEmblem = createCleanAppleEmblemTexture(THREE, '#f8fafc');

    const macbook = buildMacBook3D(THREE, macScreen.texture, darkEmblem);
    const iphone = buildIPhone3D(THREE, phoneScreen.texture, lightEmblem);

    const stageGroup = new THREE.Group();
    stageGroup.position.y = 0.08;
    scene.add(stageGroup);
    stageGroup.add(macbook.root);
    stageGroup.add(iphone.root);

    function onThemeChange(ev) {
      const dark = ev.detail.theme === 'dark';
      state.isDark = dark;
      if (currentEnv) currentEnv.dispose();
      currentEnv = createStudioEnvironment(THREE, renderer, dark);
      scene.environment = currentEnv;
      renderer.toneMappingExposure = dark ? 1.2 : 1.06;
      ambientLight.intensity = dark ? 0.52 : 0.82;
      keyLight.intensity = dark ? 1.9 : 2.2;
      rimWarm.intensity = dark ? 4.4 : 1.1;
      rimCool.intensity = dark ? 3.2 : 0.9;
      floorShadow.material.opacity = dark ? 0.46 : 0.14;
    }
    window.addEventListener('zubby:themechange', onThemeChange);
    state._themeHandler = onThemeChange;

    // Interactive Drag-to-Orbit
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

    let lastNow = performance.now();
    let elapsedTotal = 0;
    let frameCounter = 0;

    function animate(now) {
      if (!state.mounted) return;
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      elapsedTotal += dt;
      frameCounter++;

      if (!state.isDragging) {
        state.sceneTime += dt;
        if (state.sceneTime >= SCENE_DURATION) {
          state.sceneTime = 0;
          state.sceneIndex = (state.sceneIndex + 1) % SCENES.length;
          updateHeroHUD(state.sceneIndex);
        }
      }

      if (!state.isDragging && now - state.lastInteractionTime > 4000) {
        state.targetYawOffset *= 0.96;
        state.targetPitchOffset *= 0.96;
      }
      state.userYawOffset += (state.targetYawOffset - state.userYawOffset) * 0.1;
      state.userPitchOffset += (state.targetPitchOffset - state.userPitchOffset) * 0.1;

      if (frameCounter % 3 === 0) {
        macScreen.draw(elapsedTotal);
        phoneScreen.draw(elapsedTotal);
      }

      const t = state.sceneTime;
      const fill = document.getElementById('hero-progress-fill');
      if (fill) fill.style.width = `${Math.min(1, t / SCENE_DURATION) * 100}%`;

      let macScale = 0.001;
      let macX = 0;
      let macY = -0.18;
      let macRotY = 0;
      let macLid = Math.PI * 0.49;

      let phScale = 0.001;
      let phX = 0;
      let phY = 0.5;
      let phRotY = 0;
      let phRotZ = 0;

      if (state.sceneIndex === 0) {
        // Pure 2025 MacBook Pro opens up & rotates 360°
        const enter = easeOutCubic(t / 1.0);
        const exit = t > SCENE_DURATION - 0.75 ? 1 - easeInOutCubic((t - (SCENE_DURATION - 0.75)) / 0.75) : 1;
        macScale = 1.02 * enter * exit;
        macY = -0.18 + Math.sin(elapsedTotal * 1.5) * 0.05;
        const openP = easeInOutCubic((t - 0.4) / 1.75);
        macLid = Math.PI * 0.49 * (1 - openP) + -0.3 * openP;
        const spinT = Math.max(0, t - 1.0) / (SCENE_DURATION - 1.4);
        macRotY = -0.4 + easeInOutCubic(Math.min(1, spinT)) * (Math.PI * 2.15);
        macbook.screenMat.emissiveIntensity = 0.12 + openP * 0.88;
        macbook.backlightMat.opacity = 0.08 + openP * 0.35;
      } else if (state.sceneIndex === 1) {
        // Pure Deep Burgundy iPhone 18/17 Pro Max full 360° showcase
        const enter = easeOutCubic(t / 0.95);
        const exit = t > SCENE_DURATION - 0.75 ? 1 - easeInOutCubic((t - (SCENE_DURATION - 0.75)) / 0.75) : 1;
        phScale = 1.06 * enter * exit;
        phY = 0.56 + Math.sin(elapsedTotal * 1.8) * 0.06;
        phRotY = Math.PI - 0.45 + (t / SCENE_DURATION) * (Math.PI * 2.25); // starts showcasing iconic burgundy camera plateau first!
        phRotZ = Math.sin(elapsedTotal * 1.1) * 0.06;
      } else {
        // Ecosystem Duo
        const enter = easeOutCubic(t / 1.0);
        const exit = t > SCENE_DURATION - 0.75 ? 1 - easeInOutCubic((t - (SCENE_DURATION - 0.75)) / 0.75) : 1;
        const f = enter * exit;
        macScale = 0.84 * f;
        macX = -0.78;
        macY = -0.16 + Math.sin(elapsedTotal * 1.5) * 0.04;
        macLid = -0.28;
        macRotY = 0.34 + Math.sin(elapsedTotal * 0.65) * 0.35;
        macbook.screenMat.emissiveIntensity = 0.92;

        phScale = 0.8 * f;
        phX = 1.45;
        phY = 0.52 + Math.cos(elapsedTotal * 1.6) * 0.06;
        phRotY = -0.4 + (t / SCENE_DURATION) * Math.PI * 2;
        phRotZ = -0.05;
      }

      macbook.root.scale.lerp(new THREE.Vector3(macScale, macScale, macScale), 0.14);
      macbook.root.position.x += (macX - macbook.root.position.x) * 0.12;
      macbook.root.position.y += (macY - macbook.root.position.y) * 0.12;
      macbook.root.rotation.y = macRotY + state.userYawOffset;
      macbook.root.rotation.x = 0.12 + state.userPitchOffset;
      macbook.lidPivot.rotation.x += (macLid - macbook.lidPivot.rotation.x) * 0.14;
      macbook.root.visible = macbook.root.scale.x > 0.02;

      iphone.root.scale.lerp(new THREE.Vector3(phScale, phScale, phScale), 0.14);
      iphone.root.position.x += (phX - iphone.root.position.x) * 0.12;
      iphone.root.position.y += (phY - iphone.root.position.y) * 0.12;
      iphone.root.rotation.y = phRotY + state.userYawOffset;
      iphone.root.rotation.x = 0.05 + state.userPitchOffset;
      iphone.root.rotation.z = phRotZ;
      iphone.root.visible = iphone.root.scale.x > 0.02;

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

  return { SCENES, mount, unmount, setScene };
})();
