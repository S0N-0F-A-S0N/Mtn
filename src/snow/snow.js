import * as THREE from 'three';
import Particle from './particle.js';
import { CONFIG } from '../Config.js';

//

import vertex from './shader/vertexShader.glsl';
import fragment from './shader/fragmentShader.glsl';

//

export default class Snow extends THREE.Points {
    constructor() {
        
        super();

        this.particles = [];
        this.geometry = this.initGeometry();
        this.material = this.initMaterial();

    }

    initGeometry() {

        const { count, size, offsetX, offsetZ, rangeY, randRange } = CONFIG.snow;
        const mountainSize = CONFIG.mountain.size;
        const mountainHeight = CONFIG.mountain.height;

        let geometry = new THREE.BufferGeometry();

        var position = new Float32Array(count * 3);
        var rands = new Float32Array(count);
    
        var x, y, z, particle;
    
        for (let i = 0 ; i < count ; i++) {
            // x y z
    
            x = this.getRandomRange((-mountainSize/2) - (offsetX / 2), (mountainSize/2) + (offsetX / 2));
            y = this.getRandomRange(rangeY.min, rangeY.max); // Was 0.2, HEIGHT in old code. Config uses max=2.5 which is HEIGHT.
            z = this.getRandomRange((-mountainSize/2) - (offsetZ / 2), (mountainSize/2) + (offsetZ / 2));
    
            position[i * 3] = x;
            position[(i * 3) + 1] = y;
            position[(i * 3) + 2] = z;
    
            particle = new Particle(x, y, z);   
            
            this.particles.push(particle);
    
            rands[i] = this.getRandomRange(randRange.min, randRange.max);
        };
    
        geometry.setAttribute(
            "position",
            new THREE.BufferAttribute(position, 3)
        );
    
        geometry.setAttribute(
            "rands",
            new THREE.BufferAttribute(rands, 1)
        );

        return geometry;

    }

    initMaterial() {
        
        let material = new THREE.ShaderMaterial({
            vertexShader: vertex,
            fragmentShader: fragment,
            uniforms: {
                u_time: { value: 0 },
                size_multiplier: { value: CONFIG.snow.size.value }
            }
        });

        return material;

    }

    update(delta) {

        this.material.uniforms.u_time.value += delta;
        this.material.uniforms.size_multiplier.value = CONFIG.snow.size.value;

        var particle;
        for (let i = 0 ; i < this.particles.length ; i++) {
            particle = this.particles[i]
            particle.updatePosition();

            this.geometry.attributes.position.set([particle.pos.x, particle.pos.y, particle.pos.z], i * 3);
        }

        this.geometry.attributes.position.needsUpdate = true;

    }

    getRandomRange(min, max) {
        return Math.random() * (max - min) + min;
    }
}
