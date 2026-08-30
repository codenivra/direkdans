```javascript
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";


/* ==========================================
   TEMEL DEĞİŞKENLER
========================================== */

let scene;
let camera;
let renderer;

let character = null;

let mixer = null;

let animations = [];

let currentAnimation = 0;

const clock = new THREE.Clock();

const app =
    document.getElementById("app");

const loading =
    document.getElementById("loading");

const errorBox =
    document.getElementById("error");

const danceButton =
    document.getElementById("danceButton");


/* ==========================================
   SAHNE
========================================== */

scene = new THREE.Scene();

scene.background =
    new THREE.Color(0x050509);


/* ==========================================
   KAMERA
========================================== */

camera =
    new THREE.PerspectiveCamera(
        30,
        window.innerWidth /
        window.innerHeight,
        0.1,
        100
    );

camera.position.set(
    0,
    1.45,
    5
);

camera.lookAt(
    0,
    1.45,
    0
);


/* ==========================================
   RENDERER
========================================== */

renderer =
    new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance"
    });

renderer.setPixelRatio(
    Math.min(
        window.devicePixelRatio,
        2
    )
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


/* ==========================================
   IŞIKLANDIRMA
========================================== */

const ambientLight =
    new THREE.HemisphereLight(
        0xffffff,
        0x201020,
        2
    );

scene.add(
    ambientLight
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


/* ==========================================
   ZEMİN
========================================== */

const floorGeometry =
    new THREE.CircleGeometry(
        4,
        64
    );

const floorMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x111116,
        roughness: .7,
        metalness: .15
    });

const floor =
    new THREE.Mesh(
        floorGeometry,
        floorMaterial
    );

floor.rotation.x =
    -Math.PI / 2;

floor.receiveShadow = true;

scene.add(
    floor
);


/* ==========================================
   3D KARAKTERİ YÜKLE
========================================== */

const loader =
    new GLTFLoader();


loader.load(

    "models/character.glb",


    /* BAŞARILI */

    function(gltf) {

        console.log(
            "3D karakter yüklendi."
        );

        character =
            gltf.scene;


        /* Model özellikleri */

        character.traverse(
            function(object) {

                if (
                    object.isMesh
                ) {

                    object.castShadow =
                        true;

                    object.receiveShadow =
                        true;

                    if (
                        object.material
                    ) {

                        object.material
                            .roughness = .55;

                    }

                }

            }
        );


        scene.add(
            character
        );


        /* ==================================
           KARAKTER BOYUTU
        ================================== */

        const box =
            new THREE.Box3()
                .setFromObject(
                    character
                );

        const size =
            box.getSize(
                new THREE.Vector3()
            );


        const desiredHeight =
            3.4;


        const scale =
            desiredHeight /
            size.y;


        character.scale.setScalar(
            scale
        );


        /* Zemine oturt */

        const newBox =
            new THREE.Box3()
                .setFromObject(
                    character
                );

        character.position.y =
            -newBox.min.y;


        /* ==================================
           ANİMASYON SİSTEMİ
        ================================== */

        mixer =
            new THREE.AnimationMixer(
                character
            );


        animations =
            gltf.animations;


        console.log(
            "Animasyon sayısı:",
            animations.length
        );


        if (
            animations.length > 0
        ) {

            const firstAction =
                mixer.clipAction(
                    animations[0]
                );

            firstAction.play();


        } else {

            console.warn(
                "GLB içinde animasyon bulunamadı."
            );

        }


        loading.style.display =
            "none";

    },


    /* YÜKLEME İLERLEMESİ */

    function(progress) {

        if (
            progress.total
        ) {

            const percent =
                Math.round(
                    progress.loaded /
                    progress.total *
                    100
                );

            console.log(
                "Yükleniyor:",
                percent + "%"
            );

        }

    },


    /* HATA */

    function(error) {

        console.error(
            "GLB yükleme hatası:",
            error
        );


        loading.style.display =
            "none";


        errorBox.style.display =
            "flex";


        errorBox.innerHTML = `
            <div>
                <h2>3D karakter yüklenemedi</h2>

                <p>
                models/character.glb
                dosyasını kontrol et.
                </p>
            </div>
        `;

    }

);


/* ==========================================
   DANS DEĞİŞTİR
========================================== */

function changeDance() {

    if (
        !mixer ||
        animations.length === 0
    ) {
        return;
    }


    const oldAction =
        mixer.clipAction(
            animations[currentAnimation]
        );


    currentAnimation =
        (currentAnimation + 1)
        % animations.length;


    const newAction =
        mixer.clipAction(
            animations[currentAnimation]
        );


    oldAction.fadeOut(
        .25
    );


    newAction
        .reset()
        .fadeIn(.25)
        .play();

}


/* ==========================================
   BUTON
========================================== */

danceButton.addEventListener(
    "click",
    function(event) {

        event.stopPropagation();

        changeDance();

    }
);


/* ==========================================
   EKRANA DOKUN
========================================== */

renderer.domElement.addEventListener(
    "pointerdown",
    function() {

        changeDance();

    }
);


/* ==========================================
   ANİMASYON DÖNGÜSÜ
========================================== */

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


/* ==========================================
   TELEFON EKRANI
========================================== */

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


        renderer.setPixelRatio(
            Math.min(
                window.devicePixelRatio,
                2
            )
        );

    }
);
```

