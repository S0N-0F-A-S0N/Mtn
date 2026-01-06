import * as THREE from 'three';
import { CONFIG } from '../Config.js';

export default class Particle extends THREE.Object3D{
    constructor(x, y, z) {

        super();

        this.pos = new THREE.Vector3();        
        this.pos.x = x;
        this.pos.y = y;
        this.pos.z = z;

        this.velX = this.getRandomBetween( 0.005, 0.012 );
        this.gravity = this.getRandomBetween( 0.007, 0.012 );
        this.velZ = this.getRandomBetween( 0.000, 0.005 );

    }

    updatePosition() {
        const { size, height } = CONFIG.mountain;
        const { offsetX, offsetZ } = CONFIG.snow;

        // x

        let vel = -Math.sin(this.velX);
        var offX = Number(this.pos.x < -(size/2) - (offsetX/2));
        this.pos.x += offX * (size + offsetX);
        this.pos.x += vel; // should times this by a random offset multiplier 

        // y

        var offY = Number(this.pos.y < -0.01);
        this.pos.y += offY * height;
        this.pos.y -= this.gravity; 

        // z
        var offZ = Number(this.pos.z > (size/2) + (offsetZ/2));
        this.pos.z -= offZ * (size + offsetZ);
        this.pos.z += this.velZ; 

    }

    getRandomBetween(min, max) {
        return Math.random() * (max - min) + min;
    }

    randomFavourMax(min, max, bias) {
        return min + (max - min) * Math.pow(Math.random(), bias)
    }
}
