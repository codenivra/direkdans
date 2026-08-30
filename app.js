```javascript
import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

import { GLTFLoader } from
"https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/loaders/GLTFLoader.js";


const app = document.getElementById("app");
const loading = document.getElementById("loading");


/* SAHNE */

const scene = new THREE.Scene();

scene.background =
    new THREE.Color(0x050509);


/* KAMERA */

const camera =
    new THREE.PerspectiveCamera(
        30,
        window.innerWidth /
        window.innerHeight,
        0.1,
        100
    );

camera.position.set(0, 1.5, 5);

camera.lookAt(0, 1.5, 0);


/* RENDERER */

const renderer =
    new THREE.WebGLRenderer({
        antialias: true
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

app.appendChild(
    renderer.domElement
);


/* IŞIK */

scene.add(
    new THREE.HemisphereLight(
        0xffffff,
        0x222222,
        2
    )
);

const light =
    new THREE.DirectionalLight(
        0xffffff,
        3
    );

light.position.set(2, 4, 3);

scene.add(light);


/* GLB */

const loader =
    new GLTFLoader();

const clock =
    new THREE.Clock();

let mixer = null;


loading.innerHTML =
    "<div>character.glb yükleniyor...</div>";


loader.load(

    "./models/character.glb",

    function(gltf) {

        console.log(
            "GLB başarıyla yüklendi"
        );

        console.log(
            "Animasyon sayısı:",
            gltf.animations.length
        );


        const character =
            gltf.scene;

        scene.add(character);


        /* MODEL BOYUTU */

        const box =
            new THREE.Box3()
                .setFromObject(character);

        const size =
            box.getSize(
                new THREE.Vector3()
            );


        if (size.y > 0) {

            const scale =
                3.2 / size.y;

            character.scale
                .setScalar(scale);

        }


        /* ZEMİNE OTURT */

        const box2 =
            new THREE.Box3()
                .setFromObject(character);

        character.position.y =
            -box2.min.y;


        /* ANİMASYON */

        if (gltf.animations.length > 0) {

            mixer =
                new THREE.AnimationMixer(
                    character
                );

            const action =
                mixer.clipAction(
                    gltf.animations[0]
                );

            action.play();

            console.log(
                "Dans animasyonu başladı"
            );

        } else {

            console.log(
                "GLB içinde animasyon yok"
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

            loading.innerHTML =
                "<div>3D karakter yükleniyor... " +
                percent +
                "%</div>";

        }

    },


    function(error) {

        console.error(
            "GLB HATASI:",
            error
        );

        loading.innerHTML =
            "<div>GLB yüklenemedi.</div>";

    }

);


/* ANİMASYON DÖNGÜSÜ */

function animate() {

    requestAnimationFrame(animate);

    const delta =
        clock.getDelta();

    if (mixer) {

        mixer.update(delta);

    }

    renderer.render(
        scene,
        camera
    );
}

animate();


/* TELEFON EKRANI */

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
