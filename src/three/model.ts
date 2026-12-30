import {
  BackSide,
  BoxGeometry,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  Mesh,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Stylized Nintendo / Brawl Stars / Fall Guys cel-vinyl shader with warm shadows & Fresnel rim light
const vinyl = new ShaderMaterial({
  uniforms: {
    uLightDir: { value: new Vector3(-0.42, 0.78, 0.46).normalize() },
    uRimColor: { value: new Color('#fff7d6') },
    uShadowTint: { value: new Color('#4d3c78') },
  },
  vertexShader: /* glsl */ `
    attribute vec3 color;
    varying vec3 vColor;
    varying vec3 vNormal;
    varying vec3 vViewPos;
    void main() {
      vColor = color;
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vViewPos = -mvPos.xyz;
      gl_Position = projectionMatrix * mvPos;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 uLightDir;
    uniform vec3 uRimColor;
    uniform vec3 uShadowTint;
    varying vec3 vColor;
    varying vec3 vNormal;
    varying vec3 vViewPos;
    void main() {
      vec3 N = normalize(vNormal);
      vec3 V = normalize(vViewPos);
      vec3 L = normalize(uLightDir);

      // Soft-stepped cel ramp: rich saturated colors in light, warm plum-navy shadows
      float ndl = dot(N, L);
      float lit = smoothstep(-0.22, 0.30, ndl);
      float bounce = max(0.0, N.y) * 0.08;
      vec3 shadowCol = vColor * mix(vec3(0.56, 0.54, 0.68), uShadowTint, 0.25);
      vec3 base = mix(shadowCol, vColor * (0.98 + bounce), lit);
      float luma = dot(base, vec3(0.299, 0.587, 0.114));
      base = mix(vec3(luma), base, 1.12);

      // Glossy toy-vinyl specular pop
      vec3 H = normalize(L + V);
      float spec = smoothstep(0.88, 0.96, max(0.0, dot(N, H))) * 0.18;

      // Crisp Fresnel rim glow to separate silhouettes from busy backgrounds
      float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.3);
      vec3 rim = uRimColor * fresnel * (0.10 + 0.14 * lit);

      gl_FragColor = vec4(base + vec3(spec) + rim, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,
})

function outlineMaterial(width: number) {
  return new ShaderMaterial({
    side: BackSide,
    uniforms: {
      uWidth: { value: width },
      uColor: { value: new Color('#101930') },
    },
    vertexShader: /* glsl */ `
      uniform float uWidth;
      void main() {
        vec3 extruded = position + normal * uWidth;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(extruded, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  })
}

const outlineCache = new Map<number, ShaderMaterial>()
function getOutline(width: number) {
  let mat = outlineCache.get(width)
  if (!mat) {
    mat = outlineMaterial(width)
    outlineCache.set(width, mat)
  }
  return mat
}

const ball = new SphereGeometry(1, 18, 12)
const block = new BoxGeometry()
type Point = [number, number, number]

// Each independently animated piece becomes a single mesh, including its painted details.
export class Model {
  private parts: BufferGeometry[] = []
  part(g: BufferGeometry, color: string, x: number, y: number, z: number) {
    const tint = new Color(color)
    const rgb = new Float32Array(g.attributes.position.count * 3)
    for (let i = 0; i < rgb.length; i += 3) tint.toArray(rgb, i)
    g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
    this.parts.push(g.translate(x, y, z))
  }
  oval(
    col: string,
    x: number,
    y: number,
    z: number,
    rx: number,
    ry: number,
    rz: number,
    roll = 0,
    pitch = 0,
  ) {
    this.part(ball.clone().scale(rx, ry, rz).rotateZ(roll).rotateX(pitch), col, x, y, z)
  }
  box(col: string, x: number, y: number, z: number, w: number, h: number, d: number, yaw = 0) {
    this.part(block.clone().scale(w, h, d).rotateY(yaw), col, x, y, z)
  }
  drum(
    col: string,
    x: number,
    y: number,
    z: number,
    top: number,
    base: number,
    h: number,
    sides = 24,
    roll = 0,
  ) {
    this.part(new CylinderGeometry(top, base, h, sides).rotateZ(roll), col, x, y, z)
  }
  hoop(col: string, x: number, y: number, z: number, radius: number, tube: number, scaleZ = 1) {
    this.part(new TorusGeometry(radius, tube, 8, 40).rotateX(-Math.PI / 2).scale(1, 1, scaleZ), col, x, y, z)
  }
  stroke(col: string, r: number, ...points: Point[]) {
    const path = new CatmullRomCurve3(points.map((p) => new Vector3(...p)))
    this.part(new TubeGeometry(path, points.length * 3, r, 8, false), col, 0, 0, 0)
  }
  mesh(outline = 0) {
    const mixed = this.parts.some((p) => !p.index)
    const normalized = this.parts.map((p) => {
      const g = mixed && p.index ? p.toNonIndexed() : p
      g.deleteAttribute('uv')
      return g
    })
    const geometry = mergeGeometries(normalized)
    this.parts = []
    const main = new Mesh(geometry, vinyl)
    if (outline > 0) {
      const hull = new Mesh(geometry, getOutline(outline))
      main.add(hull)
    }
    return main
  }
}
