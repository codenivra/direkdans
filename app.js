```javascript
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/loaders/GLTFLoader.js";

const app = document.getElementById("app");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");
const danceButton = document.getElementById("danceButton");

let scene;
let camera;
let renderer;
let character;
let mixer;

const clock = new THREE.Clock();


/* =========================
   SAHNE
========================= */

scene = new THREE.Scene();

scene.background =
    new THREE.Color(0x050509);


/* =========================
   KAMERA
========================= */

camera = new THREE.PerspectiveCamera(
    30,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(
    0,
    1.5,
    5
);

camera.lookAt(
    0,
    1.5,
    0
);


/* =========================
   RENDERER
========================= */

renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance"
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.outputColorSpace =
    THREE.SRGBColorSpace;

renderer.shadowMap.enabled = true;

app.appendChild(
    renderer.domElement
);


/* =========================
   IŞIKLAR
========================= */

scene.add(
    new THREE.HemisphereLight(
        0xffffff,
        0x201020,
        2
    )
);


const mainLight =
    new THREE.DirectionalLight(
        0xffffff,
        3
    );

mainLight.position.set(
    2,
    4,
    3
);

mainLight.castShadow = true;

scene.add(
    mainLight
);


const pinkLight =
    new THREE.PointLight(
        0xff00cc,
        25,
        10
    );

pinkLight.position.set(
    -2,
    2,
    -2
);

scene.add(
    pinkLight
);


const blueLight =
    new THREE.PointLight(
        0x0088ff,
        20,
        10
    );

blueLight.position.set(
    2,
    2,
    -2
);

scene.add(
    blueLight
);


/* =========================
   ZEMİN
========================= */

const floor =
    new THREE.Mesh(
        new THREE.CircleGeometry(4, 64),
        new THREE.MeshStandardMaterial({
            color: 0x111116,
            roughness: 0.7,
            metalness: 0.15
        })
    );

floor.rotation.x =
    -Math.PI / 2;

floor.receiveShadow = true;

scene.add(
    floor
);


/* =========================
   GLB YÜKLE
========================= */

const loader =
    new GLTFLoader();


loader.load(

    "./models/character.glb",

    function(gltf) {

        console.log(
            "CHARACTER OK"
        );

        character =
            gltf.scene;


        character.traverse(
            function(object) {

                if (object.isMesh) {

                    object.castShadow =
                        true;

                    object.receiveShadow =
                        true;

                }

            }
        );


        scene.add(
            character
        );


        /* =====================
           MODEL BOYUTU
        ===================== */

        const box =
            new THREE.Box3()
                .setFromObject(
                    character
                );

        const size =
            box.getSize(
                new THREE.Vector3()
            );


        if (size.y > 0) {

            const targetHeight = 3.4;

            const scale =
                targetHeight / size.y;

            character.scale.setScalar(
                scale
            );

        }


        /* Zemine oturt */

        const box2 =
            new THREE.Box3()
                .setFromObject(
                    character
                );

        character.position.y =
            -box2.min.y;


        /* =====================
           ANİMASYON
        ===================== */

        if (
            gltf.animations &&
            gltf.animations.length > 0
        ) {

            mixer =
                new THREE.AnimationMixer(
                    character
                );


            console.log(
                "Animasyon sayısı:",
                gltf.animations.length
            );


            const action =
                mixer.clipAction(
                    gltf.animations[0]
                );

            action.play();

        } else {

            console.log(
                "Bu GLB içinde animasyon yok."
            );

        }


        loading.style.display =
            "none";

    },


    function(xhr) {

        if (xhr.total) {

            const percent =
                Math.round(
                    xhr.loaded /
                    xhr.total *
                    100
                );

            console.log(
                "GLB:",
                percent + "%"
            );

        }

    },


    function(error) {

        console.error(
            "GLB HATASI:",
            error
        );

        loading.style.display =
            "none";

        errorBox.style.display =
            "flex";

        errorBox.innerHTML =
            "3D karakter yüklenemedi.<br><br>" +
            "Console'u kontrol et.";

    }

);


/* =========================
   BUTON
========================= */

danceButton.addEventListener(
    "click",
    function(event) {

        event.stopPropagation();

        if (!mixer) return;

        mixer.stopAllAction();

        const action =
            mixer.clipAction(
                character.userData.currentAnimation ||
                character.animations?.[0]
            );

    }
);


/* =========================
   ANİMASYON
========================= */

function animate() {

    requestAnimationFrame(
        animate
    );

    const delta =
        clock.getDelta();

    if (mixer) {

        mixer.update(
            delta
        );

    }

    renderer.render(
        scene,
        camera
    );
}

animate();


/* =========================
   EKRAN BOYUTU
========================= */

window.addEventListener(
    "resize",
    function() {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }
);
```
