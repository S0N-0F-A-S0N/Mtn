import * as THREE from 'three';
import Stats from 'three/examples/jsm/libs/stats.module.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// composer
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';

// non libary js
import { CONFIG } from './src/Config.js';
import { UI } from './src/UI.js';
import LoadTextures from './src/LoadTextures.js'
import Mountain from './src/mountain/mountain.js'
import Snow from './src/snow/snow.js'

require('normalize.css/normalize.css');
require("./src/css/index.css");

//

// scene
let scene, camera, renderer, composer;
// general
let container, stats, clock, controls;
// objects
let mountain, snow, textures;
// lights
let hemiLight, directionalLight, spotLight;

//

window.onload = function () {

    textures = new LoadTextures();

    const promises = [textures.load()];

    initScene();
    initPostProcessing();
    initFog();
    initLights();
    initControls();
    initStats();

    // ensure textures are fully loaded
    Promise.all(promises).then(() => {
        initObjects();
        initUI();
    
        initEventListeners();
        onWindowResize();

        animate();
    });

}

//

function initScene() {

    scene = new THREE.Scene();

    container = document.getElementById('canvas');

    var width = container.offsetWidth;
    var height = container.offsetHeight;

    camera = new THREE.PerspectiveCamera(
        75,
        width / height,
        0.1,
        1000
    );

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);

    container.appendChild(renderer.domElement);

}

//

function initPostProcessing() {

    composer = new EffectComposer(renderer);

    var renderPass = new RenderPass(scene, camera);

    var smaaPass = new SMAAPass(window.innerWidth * renderer.getPixelRatio(), window.innerHeight * renderer.getPixelRatio());

    renderPass.renderToScreen = false;
    smaaPass.renderToScreen = true;

    composer.addPass(renderPass);
    composer.addPass(smaaPass);

}

//

function initLights() {

    renderer.toneMapping = THREE.ReinhardToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = true;

    const { hemi, spot, directional } = CONFIG.scene.lights;

    hemiLight = new THREE.HemisphereLight(new THREE.Color(hemi.skyColor.value), new THREE.Color(hemi.groundColor.value), hemi.intensity.value);
    scene.add(hemiLight);

    spotLight = new THREE.SpotLight(new THREE.Color(spot.color.value), spot.intensity.value);
    spotLight.castShadow = true;
    spotLight.shadow.bias = spot.bias;
    spotLight.shadow.mapSize = new THREE.Vector2(spot.mapSize, spot.mapSize);
    scene.add(spotLight);

    directionalLight = new THREE.DirectionalLight(new THREE.Color(directional.color.value), directional.intensity.value);
    directionalLight.castShadow = true;
    directionalLight.shadow.bias = directional.bias;
    directionalLight.shadow.mapSize = new THREE.Vector2(directional.mapSize, directional.mapSize);
    
    directionalLight.position.set(directional.position.x, directional.position.y, directional.position.z);
    
    // scene.add(directionalLight);
}

function initFog() {
    const { fog } = CONFIG.scene;
    scene.background = new THREE.Color(fog.horizonColor.value);
    scene.fog = new THREE.FogExp2(fog.horizonColor.value, fog.density.value);
}

//

function initStats() {
    stats = new Stats();
    document.body.appendChild(stats.dom);
    clock = new THREE.Clock();
}

//

function initObjects() {

    textures.rock.anisotropy = renderer.capabilities.getMaxAnisotropy();

    mountain = new Mountain(textures);
    scene.add(mountain);

    snow = new Snow();
    scene.add(snow)
}

//

function initControls() {
    const { camera: camConfig, controls: controlsConfig } = CONFIG.scene;

    controls = new OrbitControls(camera, renderer.domElement);

    controls.enablePan = true;
    controls.enableZoom = true;
    controls.enableRotate = true;

    camera.position.set(camConfig.position.x, camConfig.position.y, camConfig.position.z);
    controls.target = new THREE.Vector3(controlsConfig.target.x, controlsConfig.target.y, controlsConfig.target.z);

}

function initUI() {
    // Setup listeners for changes that need immediate reaction beyond simple polling in update()
    // or complex objects update.

    const { fog, lights } = CONFIG.scene;

    fog.horizonColor.onChange = (val) => {
        scene.background.set(val);
        scene.fog.color.set(val);
    };

    fog.density.onChange = (val) => {
        scene.fog.density = val;
    };

    fog.nearColor.onChange = (val) => {
        if(mountain && mountain.terrainShader) {
            mountain.terrainShader.uniforms.fogNearColor.value.set(val);
        }
    };

    // Lights
    lights.hemi.skyColor.onChange = (val) => hemiLight.color.set(val);
    lights.hemi.groundColor.onChange = (val) => hemiLight.groundColor.set(val);
    lights.hemi.intensity.onChange = (val) => hemiLight.intensity = val;

    lights.spot.color.onChange = (val) => spotLight.color.set(val);
    lights.spot.intensity.onChange = (val) => spotLight.intensity = val;

    lights.directional.color.onChange = (val) => directionalLight.color.set(val);
    lights.directional.intensity.onChange = (val) => directionalLight.intensity = val;


    // Create UI
    const ui = new UI(CONFIG);
}

//

function animate() {
    requestAnimationFrame(animate);

    let deltaTime = clock.getDelta();

    stats.update();

    spotLight.position.set(
        camera.position.x + 1,
        camera.position.y + 1,
        camera.position.z + 1,
    );

    mountain.update(deltaTime);
    snow.update(deltaTime);

    // renderer.render(scene, camera);
    composer.render(scene, camera);
    controls.update();
}

//

// Event Listeners

function initEventListeners() {
    window.addEventListener('resize', onWindowResize, false);
    window.addEventListener('onmousemove', onMouseMove, false);
    window.addEventListener('click', onClick, false);
}

//

function onWindowResize() {
    container = document.getElementById('canvas');

    var width = container.offsetWidth;
    var height = container.offsetHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    composer.setPixelRatio(window.devicePixelRatio);
    composer.setSize(width, height);

}

//

function onMouseMove(e) {
    //console.log();
}

//

function onClick(e) {
    console.log("Camera Pos: " + camera.position.x + ", " + camera.position.y + ", " + camera.position.z)
    console.log("Camera Looking: " + controls.target.x + ", " + controls.target.y + ", " + controls.target.z);
}

//
