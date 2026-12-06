import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

function createOctagonLine(radius, color, opacity) {
  const pts = []
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8
    pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0))
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts)
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  return new THREE.Line(geo, mat)
}

export default function CyberCore3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(window.innerWidth, window.innerHeight)
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2('#070709', 0.068)

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 80)
    camera.position.set(0, 0.4, 8.8)

    // Lighting
    const ambient = new THREE.AmbientLight('#FFFFFF', 0.35)
    scene.add(ambient)

    const primaryLight = new THREE.PointLight('#E61E2A', 16, 20, 1.6)
    primaryLight.position.set(3.8, 2.2, 4.5)
    scene.add(primaryLight)

    const secondaryLight = new THREE.PointLight('#F59E0B', 10, 18, 1.6)
    secondaryLight.position.set(-4.0, -1.8, 3.0)
    scene.add(secondaryLight)

    // =====================================================
    // 1. AKIRA NEO-TOKYO PERSPECTIVE WIREFRAME HORIZON
    // =====================================================
    const horizonGroup = new THREE.Group()
    horizonGroup.position.set(0, -2.5, -6)
    scene.add(horizonGroup)

    const gridMat = new THREE.LineBasicMaterial({
      color: '#E61E2A',
      transparent: true,
      opacity: 0.17,
    })

    // Custom clean infinite-feeling perspective grid lines
    const gridPts = []
    const halfW = 18
    const depth = 34
    for (let x = -halfW; x <= halfW; x += 1.8) {
      gridPts.push(new THREE.Vector3(x, 0, 8))
      gridPts.push(new THREE.Vector3(x, 0, -depth))
    }
    for (let z = 8; z >= -depth; z -= 1.8) {
      gridPts.push(new THREE.Vector3(-halfW, 0, z))
      gridPts.push(new THREE.Vector3(halfW, 0, z))
    }
    const gridGeo = new THREE.BufferGeometry().setFromPoints(gridPts)
    const floorLines = new THREE.LineSegments(gridGeo, gridMat)
    horizonGroup.add(floorLines)

    // Akira highway light trails streaking along Z-axis
    const streakGroup = new THREE.Group()
    horizonGroup.add(streakGroup)
    const streaks = []
    const streakGeo = new THREE.BoxGeometry(0.032, 0.025, 2.6)
    for (let i = 0; i < 14; i++) {
      const isCrimson = i % 3 !== 0
      const mat = new THREE.MeshBasicMaterial({
        color: isCrimson ? '#E61E2A' : '#F59E0B',
        transparent: true,
        opacity: isCrimson ? 0.65 : 0.45,
      })
      const mesh = new THREE.Mesh(streakGeo, mat)
      const laneX = (i - 7) * 1.9 + (Math.random() - 0.5) * 0.6
      mesh.position.set(laneX, 0.04, -Math.random() * 30 + 4)
      mesh.userData = {
        speed: 4.5 + Math.random() * 6.5,
        isCrimson,
      }
      streakGroup.add(mesh)
      streaks.push(mesh)
    }

    // =====================================================
    // 2. EVANGELION A.T. FIELD + BEBOP ORBITAL SCULPTURE
    // =====================================================
    const sculpture = new THREE.Group()
    sculpture.position.set(2.35, 0.15, 0)
    scene.add(sculpture)

    // Faceted matte obsidian core
    const coreMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.02, 1),
      new THREE.MeshStandardMaterial({
        color: '#0D0D11',
        roughness: 0.65,
        metalness: 0.5,
        flatShading: true,
      }),
    )
    sculpture.add(coreMesh)

    // Crisp monochrome architectural wireframe shell
    const cageMat = new THREE.LineBasicMaterial({
      color: '#F2EFE9',
      transparent: true,
      opacity: 0.24,
    })
    const cage = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.42, 1)),
      cageMat,
    )
    sculpture.add(cage)

    // Evangelion concentric A.T. Field octagons
    const atRings = []
    const radii = [1.65, 2.02, 2.42]
    radii.forEach((r, idx) => {
      const oct = createOctagonLine(r, '#E61E2A', 0.58 - idx * 0.15)
      oct.position.z = -0.35 - idx * 0.28
      sculpture.add(oct)
      atRings.push(oct)
    })

    // Cowboy Bebop tilted amber orbital meridian ring
    const bebopRingMat = new THREE.MeshBasicMaterial({
      color: '#F59E0B',
      transparent: true,
      opacity: 0.55,
    })
    const bebopRing = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.011, 8, 120), bebopRingMat)
    bebopRing.rotation.set(Math.PI * 0.36, -Math.PI * 0.18, 0)
    sculpture.add(bebopRing)

    // Subtle deep-space dust (Cowboy Bebop starfield)
    const starCount = 130
    const starPos = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 26
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 14
      starPos[i * 3 + 2] = -Math.random() * 24 + 3
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = new THREE.PointsMaterial({
      color: '#F2EFE9',
      size: 0.045,
      transparent: true,
      opacity: 0.42,
    })
    const starField = new THREE.Points(starGeo, starMat)
    scene.add(starField)

    // State tracked across scroll & pointer
    const pointer = { x: 0, y: 0 }
    let scrollProgress = 0
    let smoothScroll = 0

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1)
    }
    updateScroll()

    const handlePointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }

    const handleResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('resize', handleResize)

    // Anime chapter color keyframes matching the 3 exact references:
    // 0.00 Hero (Akira Crimson) -> 0.30 Sobre (Bebop Warm Lamp Amber) -> 0.58 Engenharia/Pipeline (Eva-01 Purple + Green / NERV Orange) -> 1.00 Finale (Akira Crimson)
    const colAkira = new THREE.Color('#E61E2A')
    const colBebop = new THREE.Color('#F59E0B')
    const colEvaPurple = new THREE.Color('#7C3AED')
    const colNerv = new THREE.Color('#FF6B00')
    const colEvaGreen = new THREE.Color('#39FF88')
    const activePrimary = new THREE.Color('#E61E2A')
    const activeSecondary = new THREE.Color('#F59E0B')

    let rafId = 0
    let lastNow = performance.now()
    const startNow = lastNow

    const animate = () => {
      rafId = requestAnimationFrame(animate)

      const now = performance.now()
      const dt = Math.min((now - lastNow) / 1000, 0.05)
      lastNow = now
      const t = (now - startNow) / 1000

      // Smoothly interpolate scroll progress
      smoothScroll += (scrollProgress - smoothScroll) * 0.065

      // Dynamic chapter color blending across Akira -> Bebop -> Evangelion -> Akira
      if (smoothScroll < 0.28) {
        const k = smoothScroll / 0.28
        activePrimary.copy(colAkira).lerp(colBebop, k)
        activeSecondary.copy(colBebop).lerp(colAkira, k)
      } else if (smoothScroll < 0.56) {
        const k = (smoothScroll - 0.28) / 0.28
        activePrimary.copy(colBebop).lerp(colEvaPurple, k)
        activeSecondary.copy(colAkira).lerp(colEvaGreen, k)
      } else if (smoothScroll < 0.78) {
        const k = (smoothScroll - 0.56) / 0.22
        activePrimary.copy(colEvaPurple).lerp(colNerv, k)
        activeSecondary.copy(colEvaGreen).lerp(colAkira, k)
      } else {
        const k = (smoothScroll - 0.78) / 0.22
        activePrimary.copy(colNerv).lerp(colAkira, k)
        activeSecondary.copy(colAkira).lerp(colBebop, k)
      }

      gridMat.color.lerp(activePrimary, 0.08)
      primaryLight.color.lerp(activePrimary, 0.08)
      secondaryLight.color.lerp(activeSecondary, 0.08)
      bebopRingMat.color.lerp(activeSecondary, 0.08)
      atRings.forEach((r) => r.material.color.lerp(activePrimary, 0.08))

      // Position sculpture gracefully across desktop vs mobile & scroll journey
      const isNarrow = window.innerWidth < 960
      const baseX = isNarrow ? 0 : 2.45 - Math.sin(smoothScroll * Math.PI * 1.4) * 1.4
      const targetSculptureX = baseX + pointer.x * 0.25
      const targetSculptureY = 0.22 - smoothScroll * 0.55 - pointer.y * 0.18
      const targetSculptureZ = -smoothScroll * 2.2
      sculpture.position.x += (targetSculptureX - sculpture.position.x) * 0.05
      sculpture.position.y += (targetSculptureY - sculpture.position.y) * 0.05
      sculpture.position.z += (targetSculptureZ - sculpture.position.z) * 0.05

      // Camera subtle parallax & journey glide
      camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.04
      camera.position.y += (0.45 - pointer.y * 0.25 - smoothScroll * 0.4 - camera.position.y) * 0.04
      camera.lookAt(0, -0.15 - smoothScroll * 0.25, -4)

      if (!reducedMotion) {
        // Core & rings continuous kinetic motion boosted by scroll
        coreMesh.rotation.y += dt * 0.18
        coreMesh.rotation.x += dt * 0.1
        cage.rotation.y -= dt * 0.12
        cage.rotation.z += dt * 0.06
        bebopRing.rotation.z += dt * 0.22
        bebopRing.rotation.y = smoothScroll * Math.PI * 1.2

        atRings.forEach((ring, idx) => {
          const dir = idx % 2 === 0 ? 1 : -1
          ring.rotation.z += dt * (0.1 + idx * 0.04) * dir
          const pulse = 1 + Math.sin(t * 1.6 - idx * 0.8) * 0.025
          ring.scale.setScalar(pulse)
        })

        // Glide Neo-Tokyo grid & light streaks continuously
        floorLines.position.z = ((t * 1.15 + smoothScroll * 16) % 1.8)
        streaks.forEach((s) => {
          s.position.z += dt * (s.userData.speed + Math.abs(scrollProgress - smoothScroll) * 35)
          if (s.position.z > 8) {
            s.position.z = -30 - Math.random() * 8
          }
        })

        starField.rotation.y = t * 0.015 + smoothScroll * 0.35
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('resize', handleResize)
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
        }
      })
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="webgl-journey-bg" aria-hidden="true" />
}
