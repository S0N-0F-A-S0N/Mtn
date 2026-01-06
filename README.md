# Mountain

Three.js Procedural Mountain

![Mountain](./src/mountain.png)

## Description

A procedural mountain generation experiment using Three.js and shaders.

## Setup

### Development

To run the development server:

```bash
npm install
npm start
```

### Build

To build the project:

```bash
npm run build
```

This will generate the distribution files in `dist/`.

## Importing via CDN

To use this project (or parts of it) via CDN, you can use jsdelivr.

Example setup:

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Mountain Demo</title>
<script type="importmap">
{ "imports": {
  "three": "https://cdn.jsdelivr.net/npm/three@0.182.0/build/three.module.min.js",
  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.182.0/examples/jsm/"
}}</script>
</head>
<body>
<div id="canvas"></div>
<script type="module">
  // Example importing the bundle if hosted on GitHub via jsdelivr
  // Replace 'Author/repo' with actual path
  import 'https://cdn.jsdelivr.net/gh/Author/repo@latest/dist/index.bundle.min.js';
</script>
</body>
</html>
```

## Configuration

All tweakable parameters are located in `src/Config.js`. The UI is automatically generated from this configuration.
