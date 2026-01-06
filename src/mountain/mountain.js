import * as THREE from 'three';

import { CONFIG } from '../Config.js';
import { fogParsVert, fogVert, fogParsFrag, fogFrag } from '../fog/shader/fogShader.js';

//

import vertexShader from './shader/vertexShader.glsl';
import defaultNormalVertex from './shader/defaultnormal_vertex.glsl';
import mapFragment from './shader/map_fragment.glsl'

//

export default class Mountain extends THREE.Mesh {
    constructor(textures) {

        super();

        this.geometry = this.initGeometry();
        this.material = this.initMaterial(textures);

        this.castShadow = true;
        this.receiveShadow = true;

        const { rotation, scale } = CONFIG.mountain;
        this.rotation.set(rotation.x, rotation.y, rotation.z);
        this.scale.set(scale.x, scale.y, scale.z);

    }

    //

    initGeometry() {
        const { size, resolutionX, resolutionZ } = CONFIG.mountain;
        let geometry = new THREE.PlaneBufferGeometry(size, size, resolutionX, resolutionZ);
        return geometry;
    }

    //

    initMaterial(textures) {
        const { roughness } = CONFIG.mountain;

        // rock, rockAO, rockHeight, rockNormal, rockRoughness 
        let material = new THREE.MeshStandardMaterial({
            // wireframe: true,
            side: THREE.FrontSide,
            roughness: roughness,
            map: textures.rock,
            aoMap: textures.rockAO,
            displacementMap: textures.rockHeight,
            normalMap: textures.rockNormal,
            roughnessMap: textures.rockRoughness,
        });

        material.onBeforeCompile = shader => {
    
            // console.log(shader.vertexShader)

            const { size, resolutionX } = CONFIG.mountain;
            const { fog, snow } = CONFIG.scene; // Wait, snow is top level in CONFIG

            // fbm
    
            // uniforms
            shader.uniforms.size = { value: size };
            shader.uniforms.resolution = { value: resolutionX }; // does fact both aspects of RESOLUTION
            shader.vertexShader = (
                'uniform float size;\n' + 
                'uniform float resolution;\n' + 
                shader.vertexShader
            );
    
            shader.vertexShader = shader.vertexShader.replace(
                'void main() {',
                vertexShader
            )
    
            shader.vertexShader = shader.vertexShader.replace(
                '#include <defaultnormal_vertex>',
                defaultNormalVertex
            )
    
            shader.vertexShader = shader.vertexShader.replace(
                '#include <displacementmap_vertex>',
                `transformed = displacedPosition;`
            )

            // fog

            shader.vertexShader = shader.vertexShader.replace(
                '#include <fog_pars_vertex>',
                fogParsVert
            );
            shader.vertexShader = shader.vertexShader.replace(
                '#include <fog_vertex>',
                fogVert
            );
            shader.fragmentShader = shader.fragmentShader.replace(
                '#include <fog_pars_fragment>',
                fogParsFrag
            );
            shader.fragmentShader = shader.fragmentShader.replace(
                '#include <fog_fragment>',
                fogFrag
            );
    
            const fogConfig = CONFIG.scene.fog;

            shader.uniforms.fogNearColor = { value: new THREE.Color( fogConfig.nearColor.value ) };
            shader.uniforms.fogNoiseFreq = { value: fogConfig.noiseFreq.value };
            shader.uniforms.fogNoiseSpeed = { value: fogConfig.noiseSpeed.value };
            shader.uniforms.fogNoiseImpact = { value: fogConfig.noiseImpact.value };
            shader.uniforms.time = { value: 0 };

            // snow
            
            shader.uniforms.snowCoverage = { value: CONFIG.snow.coverage.value };
            shader.uniforms.snowTexture = { type: "t", value: textures.snow };
    
            shader.fragmentShader = (
                'uniform float snowCoverage;\n' + 
                'uniform sampler2D snowTexture;\n' + 
                shader.fragmentShader
            );
    
            shader.fragmentShader = shader.fragmentShader.replace(
                '#include <map_fragment>', 
                mapFragment
            );

            this.terrainShader = shader;
    
        }

        return material;

    }

    //

    update(deltaTime) {
        if (this.terrainShader) {
            this.terrainShader.uniforms.time.value += deltaTime;

            // Sync with Config
            const fogConfig = CONFIG.scene.fog;
            this.terrainShader.uniforms.fogNoiseFreq.value = fogConfig.noiseFreq.value;
            this.terrainShader.uniforms.fogNoiseSpeed.value = fogConfig.noiseSpeed.value;
            this.terrainShader.uniforms.fogNoiseImpact.value = fogConfig.noiseImpact.value;

            // Check if color string changed and update color object if needed?
            // Better to handle color update via onChange callback in index.js to avoid parsing color every frame.
            // But we need to update uniforms.

            // For snow coverage
            this.terrainShader.uniforms.snowCoverage.value = CONFIG.snow.coverage.value;
        }
    }
}
