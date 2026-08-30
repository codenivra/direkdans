```javascript
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");

function status(message) {
    console.log(message);

    if (loading) {
        loading.innerHTML = `
            <div>${message}</div>
        `;
    }
}

status("Three.js kontrol ediliyor...");


/* THREE KONTROLÜ */

if (typeof THREE === "undefined") {

    status("HATA: Three.js yüklenmedi.");
    throw new Error("Three.js yüklenmedi.");

}

status("Three.js OK");


/* GLTFLoader KONTROLÜ */

if (typeof THREE.GLTFLoader === "undefined") {

    status("HATA: GLTFLoader yüklenmedi.");
    throw new Error("GLTFLoader yüklenmedi.");

}

status("GLTFLoader OK");


/* =====================================
   SAHNE
===================================== */

const scene = new THREE.Scene();

scene.background =
    new THREE.Color(0x050509);


/* =====================================
   KAMERA
===================================== */

const camera =
    new THREE.PerspectiveCamera(
        30,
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

camera.lookAt(
    0,
    1.5,
    0
);


/* =====================================
   RENDERER
===================================== */

const renderer =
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

document
    .getElementById("app")
    .appendChild(renderer.domElement);


/* =====================================
   IŞIK
===================================== */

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

light.position.set(
    2,
    4,
    3
);

scene.add(light);


/* =====================================
   GLB
===================================== */

status("character.glb yükleniyor...");


const loader =
    new THREE.GLTFLoader();


loader.load(

    "./models/character.glb",

    function(gltf) {

        console.log(
            "GLB başarıyla yüklendi:",
            gltf
        );

        const character =
            gltf.scene;

        scene.add(
            character
        );


        /* Modeli otomatik ölçekle */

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


        if (size.y > 0) {

            const scale =
                3.2 / size.y;

            character.scale.setScalar(
                scale
            );

        }


        /* Zemine oturt */

        const newBox =
            new THREE.Box3()
                .setFromObject(
                    character
                );

        character.position.y =
            -newBox.min.y;


        /* Animasyon */

        if (
            gltf.animations &&
            gltf.animations.length
        ) {

            console.log(
                "Animasyon:",
                gltf.animations.length
            );

            const mixer =
                new THREE.AnimationMixer(
                    character
                );

            const action =
                mixer.clipAction(
                    gltf.animations[0]
                );

            action.play();


            function animateWithMixer() {

                requestAnimationFrame(
                    animateWithMixer
                );

                mixer.update(
                    0.016
                );

                renderer.render(
                    scene,
                    camera
                );

            }

            animateWithMixer();

        } else {

            console.log(
                "GLB içinde animasyon yok."
            );

            status(
                "Karakter yüklendi — animasyon bulunamadı."
            );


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

            status(
                "character.glb yükleniyor... " +
                percent +
                "%"
            );

        } else {

            status(
                "character.glb indiriliyor..."
            );

        }

    },


    function(error) {

        console.error(
            "GLB HATASI:",
            error
        );

        status(
            "GLB yükleme hatası. F12 Console'u kontrol et."
        );

    }

);


/* =====================================
   EKRAN
===================================== */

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
