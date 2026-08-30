import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

import { GLTFLoader } from
"https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/loaders/GLTFLoader.js";


const loading =
    document.getElementById("loading");


loading.innerHTML =
    "<div>GLTFLoader test ediliyor...</div>";


console.log("Three.js OK");
console.log("GLTFLoader:", GLTFLoader);


/* SAHNE */

const scene =
    new THREE.Scene();

scene.background =
    new THREE.Color(0x111111);


/* KAMERA */

const camera =
    new THREE.PerspectiveCamera(
        35,
        window.innerWidth /
        window.innerHeight,
        0.1,
        100
    );

camera.position.set(
    0,
    1.5,
    5
);


/* RENDERER */

const renderer =
    new THREE.WebGLRenderer({
        antialias: true
    });

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

document
    .getElementById("app")
    .appendChild(
        renderer.domElement
    );


/* IŞIK */

scene.add(
    new THREE.HemisphereLight(
        0xffffff,
        0x333333,
        3
    )
);


const light =
    new THREE.DirectionalLight(
        0xffffff,
        4
    );

light.position.set(
    2,
    4,
    5
);

scene.add(light);


/* GLB */

loading.innerHTML =
    "<div>CHARACTER.GLB YÜKLENİYOR...</div>";


const loader =
    new GLTFLoader();


loader.load(

    "./models/character.glb",

    function(gltf) {

        console.log(
            "🎉 KARAKTER BAŞARIYLA YÜKLENDİ!",
            gltf
        );


        const character =
            gltf.scene;


        scene.add(
            character
        );


        /* Boyutu hesapla */

        const box =
            new THREE.Box3()
                .setFromObject(
                    character
                );


        const size =
            box.getSize(
                new THREE.Vector3()
            );


        console.log(
            "Model boyutu:",
            size
        );


        /* Boyutlandır */

        if (size.y > 0) {

            const scale =
                3 / size.y;

            character.scale
                .setScalar(scale);

        }


        /* Ortala */

        const center =
            new THREE.Box3()
                .setFromObject(
                    character
                )
                .getCenter(
                    new THREE.Vector3()
                );


        character.position.x -=
            center.x;

        character.position.z -=
            center.z;


        loading.innerHTML =
            "<div>🎉 KARAKTER YÜKLENDİ!</div>";


        setTimeout(
            function() {

                loading.style.display =
                    "none";

            },
            1000
        );

    },

    function(xhr) {

        if (xhr.total) {

            const percent =
                Math.round(
                    xhr.loaded /
                    xhr.total *
                    100
                );

            loading.innerHTML =
                "<div>GLB YÜKLENİYOR: " +
                percent +
                "%</div>";

        } else {

            loading.innerHTML =
                "<div>GLB İNDİRİLİYOR...</div>";

        }

    },

    function(error) {

        console.error(
            "❌ GLB HATASI:",
            error
        );


        loading.innerHTML =
            "<div>❌ GLB YÜKLENEMEDİ</div>";

    }

);


/* RENDER */

function animate() {

    requestAnimationFrame(
        animate
    );

    renderer.render(
        scene,
        camera
    );

}

animate();


/* EKRAN */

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
