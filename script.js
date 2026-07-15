import * as THREE from "three";

import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector("#bg"),
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

camera.position.z = 5;

const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

const starGeometry = new THREE.BufferGeometry();

const starCount = 10000;

const positions = [];

for (let i = 0; i < starCount; i++) {

    positions.push(
        (Math.random() - 0.5) * 1000,
        (Math.random() - 0.5) * 1000,
        (Math.random() - 0.5) * 1000
    );

}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
);

const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.7
});

const stars = new THREE.Points(starGeometry, starMaterial);

scene.add(stars);

const loader = new THREE.TextureLoader();

const earthTexture = loader.load(
    "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg"
);

const earthGeometry = new THREE.SphereGeometry(1.2, 64, 64);

const earthMaterial = new THREE.MeshStandardMaterial({
    map: earthTexture
});

const earth = new THREE.Mesh(
    earthGeometry,
    earthMaterial
);

scene.add(earth);

const atmosphereGeometry = new THREE.SphereGeometry(1.3, 64, 64);

const atmosphereMaterial = new THREE.MeshBasicMaterial({
    color: 0x3399ff,
    transparent: true,
    opacity: 0.18,
    side: THREE.BackSide
});

const atmosphere = new THREE.Mesh(
    atmosphereGeometry,
    atmosphereMaterial
);

scene.add(atmosphere);

const moonGeometry = new THREE.SphereGeometry(0.3, 32, 32);

const moonMaterial = new THREE.MeshStandardMaterial({
    color: 0xaaaaaa
});

const moon = new THREE.Mesh(
    moonGeometry,
    moonMaterial
);

scene.add(moon);

const saturnGeometry = new THREE.SphereGeometry(0.8, 64, 64);

const saturnMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8b47a
});

const saturn = new THREE.Mesh(
    saturnGeometry,
    saturnMaterial
);

saturn.position.set(4, 1, -2);

scene.add(saturn);

const sunGeometry = new THREE.SphereGeometry(2.5, 64, 64);

const sunMaterial = new THREE.MeshBasicMaterial({
    color: 0xffdd44
});

const sun = new THREE.Mesh(
    sunGeometry,
    sunMaterial
);

sun.position.set(-12, 0, -6);

scene.add(sun);

const glowGeometry = new THREE.SphereGeometry(3.2, 64, 64);

const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0xffaa00,
    transparent: true,
    opacity: 0.18,
    side: THREE.BackSide
});

const sunGlow = new THREE.Mesh(
    glowGeometry,
    glowMaterial
);

sunGlow.position.copy(sun.position);

scene.add(sunGlow);

const marsGeometry = new THREE.SphereGeometry(0.65, 64, 64);

const marsTexture = loader.load(
    "https://threejs.org/examples/textures/planets/mars_1k_color.jpg"
);

const marsMaterial = new THREE.MeshStandardMaterial({
    color: 0xc1440e
});

const mars = new THREE.Mesh(
    marsGeometry,
    marsMaterial
);

mars.position.set(7, -1.5, -3);

scene.add(mars);

// MERCURY
const mercury = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 48, 48),
    new THREE.MeshStandardMaterial({
        color: 0x888888,
        roughness: 1
    })
);

mercury.position.set(-6.5, -1, -2);
scene.add(mercury);


// VENUS
const venus = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 48, 48),
    new THREE.MeshStandardMaterial({
        color: 0xd9a35f,
        roughness: 0.9
    })
);

venus.position.set(-3.8, 1.5, -1);
scene.add(venus);


// JUPITER
const jupiterTexture = loader.load(
    "https://threejs.org/examples/textures/planets/jupiter_2k.jpg"
);

const jupiterMaterial = new THREE.MeshBasicMaterial({
    color: 0xc79a6b
});
const jupiter = new THREE.Mesh(
    new THREE.SphereGeometry(1.6, 64, 64),
    jupiterMaterial
);

jupiter.position.set(10, 2, -5);
scene.add(jupiter);

// URANUS
const uranus = new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 64, 64),
    new THREE.MeshStandardMaterial({
        color: 0x7fdde8,
        roughness: 0.7
    })
);

uranus.position.set(14, -2, -7);
scene.add(uranus);


// NEPTUNE
const neptune = new THREE.Mesh(
    new THREE.SphereGeometry(0.85, 64, 64),
    new THREE.MeshStandardMaterial({
        color: 0x3158c7,
        roughness: 0.7
    })
);

neptune.position.set(18, 1, -9);
scene.add(neptune);

const asteroidBelt = new THREE.Group();

const asteroidGeometry = new THREE.DodecahedronGeometry(0.08, 0);

const asteroidMaterial = new THREE.MeshStandardMaterial({
    color: 0x777777,
    roughness: 1
});

for (let i = 0; i < 500; i++) {
    const asteroid = new THREE.Mesh(
        asteroidGeometry,
        asteroidMaterial
    );

    const angle = Math.random() * Math.PI * 2;
    const distance = 11.5 + Math.random() * 1.5;

    asteroid.position.x =
        sun.position.x + Math.cos(angle) * distance;

    asteroid.position.z =
        sun.position.z + Math.sin(angle) * distance;

    asteroid.position.y =
        (Math.random() - 0.5) * 0.8;

    const size = 0.5 + Math.random() * 1.5;
    asteroid.scale.set(size, size, size);

    asteroid.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
    );

    asteroidBelt.add(asteroid);
}

scene.add(asteroidBelt);

const shipGeometry = new THREE.ConeGeometry(0.15, 0.5, 16);

const shipMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.8,
    roughness: 0.2
});

const ship = new THREE.Mesh(
    shipGeometry,
    shipMaterial
);

ship.rotation.z = Math.PI / 2;

scene.add(ship);

let shipAngle = 0;

const cometGeometry = new THREE.SphereGeometry(0.18, 32, 32);

const cometMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff
});

const comet = new THREE.Mesh(
    cometGeometry,
    cometMaterial
);

comet.position.set(-20, 5, -10);

scene.add(comet);

let cometX = -20;

const ringGeometry = new THREE.RingGeometry(1.1, 1.8, 64);

const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0xc9b18a,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.8
});

const ring = new THREE.Mesh(
    ringGeometry,
    ringMaterial
);

ring.rotation.x = Math.PI / 2.5;

saturn.add(ring);

const light = new THREE.PointLight(0xffffff, 3);

light.position.copy(sun.position);

scene.add(light);

const ambient = new THREE.AmbientLight(0xffffff, 0.3);

scene.add(ambient);

let moonAngle = 0;
let mercuryAngle = 0;
let venusAngle = 0;
let earthAngle = 0;
let marsAngle = 0;
let jupiterAngle = 0;
let saturnAngle = 0;
let uranusAngle = 0;
let neptuneAngle = 0;

let cameraTarget = null;
function createOrbit(radius) {
    const orbitGeometry = new THREE.RingGeometry(
        radius - 0.02,
        radius + 0.02,
        128
    );

    const orbitMaterial = new THREE.MeshBasicMaterial({
        color: 0x555555,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35
    });

    const orbit = new THREE.Mesh(
        orbitGeometry,
        orbitMaterial
    );

    orbit.rotation.x = Math.PI / 2;
    orbit.position.copy(sun.position);

    scene.add(orbit);
}

createOrbit(4);
createOrbit(6);
createOrbit(8);
createOrbit(10);
createOrbit(13);
createOrbit(16);
createOrbit(19);
createOrbit(22);

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

const planetLabel = document.querySelector("#planetLabel");

const clickablePlanets = [



    { object: mercury, name: "Mercury" },
    { object: venus, name: "Venus" },
    { object: earth, name: "Earth" },
    { object: mars, name: "Mars" },
    { object: jupiter, name: "Jupiter" },
    { object: saturn, name: "Saturn" },
    { object: uranus, name: "Uranus" },
    { object: neptune, name: "Neptune" }
];

const planetCard = document.querySelector("#planetCard");
const planetTitle = document.querySelector("#planetTitle");
const planetInfo = document.querySelector("#planetInfo");
const closeCard = document.querySelector("#closeCard");

const planetDetails = {
    Mercury: "The closest planet to the Sun. It has extreme temperatures.",
    Venus: "The hottest planet in the Solar System.",
    Earth: "Our home planet. It has liquid water and one Moon.",
    Mars: "The red planet, known for its dusty surface.",
    Jupiter: "The largest planet in the Solar System.",
    Saturn: "Famous for its beautiful ring system.",
    Uranus: "An ice giant that rotates on its side.",
    Neptune: "The farthest planet, with extremely strong winds."
};

closeCard.addEventListener("click", () => {
    planetCard.classList.remove("show");
});

    let introFlight = false;

    let isPaused = false;

const pauseButton = document.querySelector("#pauseButton");

pauseButton.addEventListener("click", (event) => {
    event.stopPropagation();
    isPaused = !isPaused;

    pauseButton.textContent = isPaused
        ? "▶ Resume"
        : "⏸ Pause";
});


window.addEventListener("mousemove", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});


window.addEventListener("click", () => {
    
    
    raycaster.setFromCamera(mouse, camera);

    const planetObjects = clickablePlanets.map(
        (planet) => planet.object
    );

    const intersections = raycaster.intersectObjects(planetObjects);

    if (intersections.length > 0) {
    cameraTarget = intersections[0].object;

    const selectedPlanet = clickablePlanets.find(
        (planet) => planet.object === cameraTarget
    );

    if (selectedPlanet) {
        planetTitle.textContent = selectedPlanet.name;
        planetInfo.textContent = planetDetails[selectedPlanet.name];

        planetCard.classList.add("show");
    }
}
});


let nightMode = false;

window.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "n") {
        nightMode = !nightMode;

        if (nightMode) {
            scene.background = new THREE.Color(0x000010);
            ambient.intensity = 0.08;
            light.intensity = 1.2;
            starMaterial.size = 1.1;
        } else {
            scene.background = new THREE.Color(0x000000);
            ambient.intensity = 0.3;
            light.intensity = 3;
            starMaterial.size = 0.7;
        }
    }
});

function animate() {
    requestAnimationFrame(animate);

stars.rotation.y += 0.0002;
asteroidBelt.rotation.y += 0.0008;
stars.rotation.x += 0.00005;
earth.rotation.y += 0.003;

mercury.position.x = sun.position.x + Math.cos(mercuryAngle) * 4;
mercury.position.z = sun.position.z + Math.sin(mercuryAngle) * 4;
venus.position.x = sun.position.x + Math.cos(venusAngle) * 6;
venus.position.z = sun.position.z + Math.sin(venusAngle) * 6;
earth.position.x = sun.position.x + Math.cos(earthAngle) * 8;
earth.position.z = sun.position.z + Math.sin(earthAngle) * 8;
mars.position.x = sun.position.x + Math.cos(marsAngle) * 10;
mars.position.z = sun.position.z + Math.sin(marsAngle) * 10;
jupiter.position.x = sun.position.x + Math.cos(jupiterAngle) * 13;
jupiter.position.z = sun.position.z + Math.sin(jupiterAngle) * 13;
saturn.position.x = sun.position.x + Math.cos(saturnAngle) * 16;
saturn.position.z = sun.position.z + Math.sin(saturnAngle) * 16;
uranus.position.x = sun.position.x + Math.cos(uranusAngle) * 19;
uranus.position.z = sun.position.z + Math.sin(uranusAngle) * 19;
neptune.position.x = sun.position.x + Math.cos(neptuneAngle) * 22;
neptune.position.z = sun.position.z + Math.sin(neptuneAngle) * 22;
atmosphere.rotation.y += 0.003;

moonAngle += 0.01;

moon.position.x = earth.position.x + Math.cos(moonAngle) * 2.2;
moon.position.z = earth.position.z + Math.sin(moonAngle) * 2.2;
moon.position.y = earth.position.y + 0.3;
atmosphere.position.copy(earth.position);

moon.rotation.y += 0.01;
saturn.rotation.y += 0.002;
sun.rotation.y += 0.001;
const pulse = 1 + Math.sin(Date.now() * 0.002) * 0.04;

sunGlow.scale.set(pulse, pulse, pulse);
sunGlow.material.opacity =
 0.14 + Math.sin(Date.now() * 0.002) * 0.04;
sunGlow.rotation.y += 0.001;
mars.rotation.y += 0.004;

    if (!isPaused) {
    mercuryAngle += 0.02;
    venusAngle += 0.015;
    earthAngle += 0.01;
    marsAngle += 0.008;
    jupiterAngle += 0.004;
    saturnAngle += 0.003;
    uranusAngle += 0.002;
    neptuneAngle += 0.0015;
}

cometX += 0.12;

if (cometX > 20) {
    cometX = -20;
}

comet.position.x = cometX;
comet.position.y = Math.sin(cometX * 0.3) * 3;

shipAngle += 0.004;

ship.position.x = Math.cos(shipAngle) * 11;
ship.position.z = Math.sin(shipAngle) * 11;
ship.position.y = Math.sin(shipAngle * 2) * 0.8;

ship.lookAt(0, 0, 0);

if (cameraTarget) {
    const targetPosition = cameraTarget.position.clone();

    const cameraOffset = new THREE.Vector3(0, 1.5, 4);
    const desiredPosition = targetPosition.clone().add(cameraOffset);

    camera.position.lerp(desiredPosition, 0.08);
    controls.target.lerp(targetPosition, 0.1);

    if (camera.position.distanceTo(desiredPosition) < 0.15) {
        camera.position.copy(desiredPosition);
        controls.target.copy(targetPosition);

        cameraTarget = null;
    }
}

controls.update();

renderer.render(scene, camera);

}

animate();

const startScreen = document.querySelector("#startScreen");
const startButton = document.querySelector("#startButton");
const spaceMusic = document.querySelector("#spaceMusic");   

startButton.addEventListener("click", async () => { 
    cameraTarget = null;
    introFlight = true;
    
    startScreen.classList.add("hidden");

    try {
        spaceMusic.volume = 0.35;
        await spaceMusic.play();
    } catch (e) {
        console.log(e);
    }
});

window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

});