// =======================
// Typing Animation
// =======================

const typingElement = document.querySelector(".typing");

const words = [
    "Web Developer",
    "Competitive Programmer",
    "IT Student",
    "AI Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {
        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    }
    else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 70 : 120);
}

typeEffect();


// =======================
// Three.js Background
// =======================

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector("#bg"),
    alpha: true
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

camera.position.setZ(30);


// =======================
// Lighting
// =======================

const pointLight = new THREE.PointLight(0xffffff);
pointLight.position.set(10, 10, 10);

const ambientLight = new THREE.AmbientLight(0xffffff);

scene.add(pointLight, ambientLight);


// =======================
// Torus Object
// =======================

const geometry = new THREE.TorusGeometry(
    10,
    3,
    16,
    100
);

const material = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    wireframe: true
});

const torus = new THREE.Mesh(
    geometry,
    material
);

scene.add(torus);


// =======================
// Stars
// =======================

function addStar() {

    const geometry = new THREE.SphereGeometry(
        0.25,
        24,
        24
    );

    const material = new THREE.MeshStandardMaterial({
        color: 0xffffff
    });

    const star = new THREE.Mesh(
        geometry,
        material
    );

    const [x, y, z] = Array(3)
        .fill()
        .map(() =>
            THREE.MathUtils.randFloatSpread(200)
        );

    star.position.set(x, y, z);

    scene.add(star);
}

Array(300)
    .fill()
    .forEach(addStar);


// =======================
// Mouse Movement Effect
// =======================

document.addEventListener("mousemove", (event) => {

    let mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    let mouseY = -(event.clientY / window.innerHeight) * 2 + 1;

    torus.rotation.x += mouseY * 0.001;
    torus.rotation.y += mouseX * 0.001;

});


// =======================
// Animation Loop
// =======================

function animate() {

    requestAnimationFrame(animate);

    torus.rotation.x += 0.003;
    torus.rotation.y += 0.005;
    torus.rotation.z += 0.002;

    renderer.render(scene, camera);
}

animate();


// =======================
// Resize Handling
// =======================

window.addEventListener("resize", () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

});


// =======================
// Navbar Active Link
// =======================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
                .includes(current)
        ) {
            link.classList.add("active");
        }

    });

});