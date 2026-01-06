export const CONFIG = {
    scene: {
        camera: {
            position: { x: -0.53, y: 1.6, z: -0.38 }
        },
        controls: {
            target: { x: 0.0, y: 1.15, z: 0.02 }
        },
        lights: {
            hemi: {
                skyColor: { value: '#9db4ff', label: 'Hemi Sky' },
                groundColor: { value: '#edeeff', label: 'Hemi Ground' },
                intensity: { value: 4, min: 0, max: 10, label: 'Hemi Intensity' }
            },
            spot: {
                color: { value: '#ffa95c', label: 'Spot Color' },
                intensity: { value: 4, min: 0, max: 10, label: 'Spot Intensity' },
                bias: -0.0001,
                mapSize: 2048
            },
            directional: {
                color: { value: '#ffa95c', label: 'Dir Color' },
                intensity: { value: 2, min: 0, max: 10, label: 'Dir Intensity' },
                bias: -0.0001,
                mapSize: 2048,
                position: { x: -0.5, y: 0.5, z: -1 }
            }
        },
        fog: {
            horizonColor: { value: '#d3d3d3', label: 'Fog Horizon' },
            nearColor: { value: '#f8f8ff', label: 'Fog Near' },
            density: { value: 0.4, min: 0, max: 1, label: 'Fog Density' },
            noiseSpeed: { value: 100, min: 0, max: 1000, step: 10, label: 'Noise Speed' },
            noiseFreq: { value: 0.0024, min: 0, max: 0.01, step: 0.0001, label: 'Noise Freq' },
            noiseImpact: { value: 0.5, min: 0, max: 1, label: 'Noise Impact' }
        }
    },
    mountain: {
        size: 3.0,
        height: 2.5,
        resolutionX: 512,
        resolutionZ: 512,
        roughness: 0.7,
        scale: { x: 1.2, y: 1.2, z: 2.0 },
        rotation: { x: -Math.PI / 2, y: 0, z: 0 }
    },
    snow: {
        coverage: { value: 0.32, min: 0, max: 1, label: 'Snow Coverage' },
        size: { value: 1.0, min: 1, max: 5, label: 'Snow Size' },
        count: 3000,
        offsetX: 0.0,
        offsetZ: 0.0,
        rangeY: { min: 0.2, max: 2.5 },
        randRange: { min: 2, max: 4 }
    }
};
