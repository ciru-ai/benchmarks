import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export class CinematicPipeline {
  constructor(renderer, scene, camera) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.sceneTarget = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true
    });
    this.sceneTarget.samples = 0;

    const bloomOptions = {
      type: THREE.HalfFloatType, format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
      depthBuffer: false
    };
    this.brightTarget = new THREE.WebGLRenderTarget(1, 1, bloomOptions);
    this.blurA = new THREE.WebGLRenderTarget(1, 1, bloomOptions);
    this.blurB = new THREE.WebGLRenderTarget(1, 1, bloomOptions);

    this.quadScene = new THREE.Scene();
    this.quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
    this.quad.frustumCulled = false;
    this.quadScene.add(this.quad);

    this.brightMaterial = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: this.sceneTarget.texture },
        threshold: { value: .72 }, knee: { value: .32 }
      },
      vertexShader,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float threshold;
        uniform float knee;
        varying vec2 vUv;
        void main() {
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          float brightness = max(c.r, max(c.g, c.b));
          float soft = clamp(brightness - threshold + knee, 0.0, 2.0 * knee);
          soft = soft * soft / (4.0 * knee + .0001);
          float contribution = max(soft, brightness - threshold) / max(brightness, .0001);
          gl_FragColor = vec4(c * max(contribution, 0.0), 1.0);
        }
      `,
      depthTest: false, depthWrite: false, toneMapped: false
    });

    this.blurMaterial = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        direction: { value: new THREE.Vector2(1, 0) }
      },
      vertexShader,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform vec2 direction;
        varying vec2 vUv;
        void main() {
          vec3 color = texture2D(tDiffuse, vUv).rgb * .227027;
          color += texture2D(tDiffuse, vUv + direction * 1.384615).rgb * .316216;
          color += texture2D(tDiffuse, vUv - direction * 1.384615).rgb * .316216;
          color += texture2D(tDiffuse, vUv + direction * 3.230769).rgb * .070270;
          color += texture2D(tDiffuse, vUv - direction * 3.230769).rgb * .070270;
          gl_FragColor = vec4(color, 1.0);
        }
      `,
      depthTest: false, depthWrite: false, toneMapped: false
    });

    this.finalMaterial = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: this.sceneTarget.texture },
        tBloom: { value: this.blurA.texture },
        bloomStrength: { value: .7 },
        exposure: { value: 1.1 },
        vignette: { value: .3 },
        resolution: { value: new THREE.Vector2(1, 1) },
        time: { value: 0 }
      },
      vertexShader,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform sampler2D tBloom;
        uniform float bloomStrength;
        uniform float exposure;
        uniform float vignette;
        uniform vec2 resolution;
        uniform float time;
        varying vec2 vUv;
        float random(vec2 p) { return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        float luma(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
        vec3 fxaa(vec2 uv) {
          vec3 rgbM = texture2D(tDiffuse, uv).rgb;
          vec3 rgbNW = texture2D(tDiffuse, uv + vec2(-1., 1.) * resolution).rgb;
          vec3 rgbNE = texture2D(tDiffuse, uv + vec2(1., 1.) * resolution).rgb;
          vec3 rgbSW = texture2D(tDiffuse, uv + vec2(-1., -1.) * resolution).rgb;
          vec3 rgbSE = texture2D(tDiffuse, uv + vec2(1., -1.) * resolution).rgb;
          float lumaM = luma(rgbM), lumaNW = luma(rgbNW), lumaNE = luma(rgbNE);
          float lumaSW = luma(rgbSW), lumaSE = luma(rgbSE);
          float lumaMin = min(lumaM, min(min(lumaNW, lumaNE), min(lumaSW, lumaSE)));
          float lumaMax = max(lumaM, max(max(lumaNW, lumaNE), max(lumaSW, lumaSE)));
          vec2 dir = vec2(-((lumaNW + lumaNE) - (lumaSW + lumaSE)), (lumaNW + lumaSW) - (lumaNE + lumaSE));
          float reduce = max((lumaNW + lumaNE + lumaSW + lumaSE) * .03125, .0078125);
          dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + reduce), -8., 8.) * resolution;
          vec3 rgbA = .5 * (texture2D(tDiffuse, uv + dir * (1./3. - .5)).rgb + texture2D(tDiffuse, uv + dir * (2./3. - .5)).rgb);
          return rgbA;
        }
        void main() {
          vec3 color = fxaa(vUv);
          vec3 bloom = texture2D(tBloom, vUv).rgb;
          color += bloom * bloomStrength;
          color *= exposure;
          float lumaValue = dot(color, vec3(.2126, .7152, .0722));
          color = mix(vec3(lumaValue), color, 1.075);
          color = max((color - .5) * 1.035 + .5, 0.0);
          float edge = smoothstep(.28, .82, length(vUv - .5));
          color *= 1.0 - edge * vignette;
          gl_FragColor = vec4(color, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      depthTest: false, depthWrite: false
    });
  }

  pass(material, target) {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quadScene, this.quadCamera);
  }

  setSize(width, height) {
    const ratio = this.renderer.getPixelRatio();
    const w = Math.max(1, Math.floor(width * ratio));
    const h = Math.max(1, Math.floor(height * ratio));
    this.sceneTarget.setSize(w, h);
    this.finalMaterial.uniforms.resolution.value.set(1 / w, 1 / h);
    const bw = Math.max(1, Math.floor(w * .35));
    const bh = Math.max(1, Math.floor(h * .35));
    this.blurA.setSize(bw, bh);
    this.blurB.setSize(bw, bh);
    this.bloomWidth = bw;
    this.bloomHeight = bh;
  }

  setLook({ bloom = .7, threshold = .72, exposure = 1.1, vignette = .3 } = {}) {
    this.finalMaterial.uniforms.bloomStrength.value = bloom;
    this.finalMaterial.uniforms.exposure.value = exposure;
    this.finalMaterial.uniforms.vignette.value = vignette;
    this.brightMaterial.uniforms.threshold.value = threshold;
  }

  render(time = 0) {
    this.finalMaterial.uniforms.time.value = time;
    this.renderer.setRenderTarget(this.sceneTarget);
    this.renderer.render(this.scene, this.camera);
    this.sceneStats = {
      calls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles
    };

    this.pass(this.brightMaterial, this.brightTarget);
    this.blurMaterial.uniforms.tDiffuse.value = this.brightTarget.texture;
    this.blurMaterial.uniforms.direction.value.set(1 / this.bloomWidth, 0);
    this.pass(this.blurMaterial, this.blurA);
    this.blurMaterial.uniforms.tDiffuse.value = this.blurA.texture;
    this.blurMaterial.uniforms.direction.value.set(0, 1 / this.bloomHeight);
    this.pass(this.blurMaterial, this.blurB);

    this.finalMaterial.uniforms.tBloom.value = this.blurB.texture;
    this.quad.material = this.finalMaterial;
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.quadScene, this.quadCamera);
  }
}
