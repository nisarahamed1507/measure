<template>
    <div class="position-relative cos-bg-dark">
        <header><Header :navTitle="'Angle'"></Header></header>
        <div class="content">
            <div class="p-4 position-absolute cos-color-light">
                <h5 class="text-start">Before Starting</h5>
                <p class="text-start">1. Click the AR button at the bottom of the page</p>
                <p class="text-start">2. Waiting until there is a reticle on screen</p>
                <p class="text-start">3. Tap on the screen to draw two lines</p>
                <p class="text-start">4. The angle will appears in the upper left corner of the screen</p>
                <hr/>
                <p class="text-start cos-color-danger">This function is under the support of <strong>Google Play Services for AR</strong>, you may need to install first.</p>
                <p class="text-start cos-color-danger">If there is no AR button downside, your phone may not support this function.</p>
            </div>

            <!-- overlay infomation and button -->
            <div id="info-overlay">
                <ul id="info-card" class="list-group float-end me-5">
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        <strong>Sizer Included Angle</strong>
                    </li>

                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        Line1<span class="badge bg-primary rounded-pill">{{distanceList[0]}} cm</span>
                    </li>

                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        Line2<span class="badge bg-primary rounded-pill">{{distanceList[1]}} cm</span>
                    </li>

                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        Angle<span class="badge bg-primary rounded-pill">{{angle}} deg</span>
                    </li>

                    <li class="list-group-item d-flex align-items-center">
                        <button class="btn btn-danger btn-sm w-100" id="exit-scene">Exit</button>
                    </li>

                </ul>

                <div class="plain-message position-absolute my-5 py-5 text-light text-start d-flex flex-row">
                    <div v-if="!hasPlain" class="spinner-border spinner-border-sm text-light me-3 mb-1" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <svg v-show="hasPlain" class="me-1 mt-1" t="1606139382881" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3017" width="16" height="16"><path d="M502.690909 502.690909m-502.690909 0a502.690909 502.690909 0 1 0 1005.381818 0 502.690909 502.690909 0 1 0-1005.381818 0Z" fill="#65CB7A" p-id="3018"></path><path d="M837.818182 279.272727c-27.927273-27.927273-68.266667-27.927273-96.19394 0L406.49697 617.50303l-142.739394-145.842424c-27.927273-24.824242-71.369697-24.824242-96.19394 3.10303-24.824242 24.824242-24.824242 68.266667 0 93.090909l189.284849 192.387879c27.927273 27.927273 68.266667 27.927273 96.193939 0L837.818182 375.466667c24.824242-24.824242 24.824242-68.266667 0-96.19394z" fill="#FFFFFF" p-id="3019"></path></svg>
                    {{message}}
                </div>
            </div>

            <!-- camera scene -->
            <a-scene 
                webxr="requiredFeatures: hit-test,local-floor; optionalFeatures: dom-overlay,dom-overlay-for-handheld-ar; overlayElement: #info-overlay;" 
                vr-mode-ui="enabled: true" 
                renderer="colorManagement: true; physicallyCorrectLights: true; alpha: true;" 
                ar-control 
                exit-ar="exitARElId: #exit-scene"
                background="transparent: true">
                
                <a-assets>
                    <img id="sight" :src="sightImg">
                </a-assets>

                <a-camera position="0 0 0"></a-camera>

                <!-- reticle -->
                <a-entity id="reticle" scale="0.5 0.5 0.5" visible="false">
                    <a-plane src="#sight" position="0 0 0" height="0.1" width="0.1" rotation="-90 0 45" material="transparent: true; opacity: 0.8" shadow="receive: false"></a-plane>
                </a-entity>
            </a-scene>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance } from 'vue'
import Header from "@/components/Header.vue"
import sightImg from '../assets/img/sight.png'

const { proxy } = getCurrentInstance()

const scene = ref(null)
const sceneEl = ref(null)
const camera = ref(null)
const renderer = ref(null)
const controller = ref(null)
const reticle = ref(null)
const hitTestSource = ref(null)
const hitTestSourceRequested = ref(false)

const pointList = ref([])
const distanceList = ref([])
const vectorList = ref([])
const line = ref(null)

const loading = ref(false)
const message = ref("Detecting plane...")
const hasPlain = ref(false)

const angle = ref(0)

const ARControl = () => {
    AFRAME.registerComponent('ar-control', {
        init: function () {
            const sceneElComponent = this.el
            
            // Wait for scene to be ready
            sceneElComponent.addEventListener('loaded', () => {
                renderer.value = sceneElComponent.sceneEl.renderer
                renderer.value.xr.enabled = true

                controller.value = renderer.value.xr.getController(0)
                controller.value.addEventListener('select', onSelect)

                let sceneObj = document.querySelector("a-scene")
                let sceneElObj = sceneObj.object3D
                scene.value = sceneElObj
                sceneEl.value = sceneElComponent

                camera.value = document.querySelector("a-camera").object3D.children[0]

                reticle.value = document.querySelector("#reticle").object3D
                reticle.value.visible = false
                reticle.value.matrixAutoUpdate = false
                sceneElObj.add(reticle.value)
                
                console.log('AR scene initialized')
            })
        },
        tick: function(){
            render()
        }
    })
}

const exitARControl = () => {

    AFRAME.registerComponent('exit-ar', {
        schema: {
            exitARElId: {type: 'selector'}
        },
        init: function () {
            this.data.exitARElId.addEventListener('click', function(){
                renderer.value.xr.getSession().end()
            })
        }
    })
}

const updateLine = (matrix) => {
    let reticlePos = line.value.geometry.attributes.position.array
    for(let i=3; i<6; i++){
        reticlePos[i] = matrix.elements[i+9]
    }
    line.value.geometry.attributes.position.needsUpdate = true
    line.value.geometry.computeBoundingSphere()
}

const onSelect = () => {
    if (reticle.value.visible) {
        let pVector = new THREE.Vector3()
        pVector.setFromMatrixPosition(reticle.value.matrix)

        pointList.value.push(pVector)

        if (pointList.value.length == 2) {
            let preDistance = pointList.value[0].distanceTo(pointList.value[1])
            let distance = preDistance * 100
            distance = distance.toFixed(1)

            let lineVector = new THREE.Vector3().subVectors(pointList.value[0], pointList.value[1])
            vectorList.value.push(lineVector)

            distanceList.value.push(distance)

            if(distanceList.value.length==2){
                let rad = vectorList.value[0].angleTo(vectorList.value[1])
                angle.value = (180 - THREE.Math.radToDeg(rad).toFixed(1)).toFixed(1)
                vectorList.value = []
            }

            if(distanceList.value.length>2){
                distanceList.value=[]
                distanceList.value.push(distance)
            }
            
            pointList.value = []
            line.value = null

            if(distanceList.value.length<2){
                onSelect()
            }
        } else {
            let material = new THREE.LineBasicMaterial({ linewidth: 4, color: 0x5dbff2 })
            let geometry = new THREE.BufferGeometry().setFromPoints([pointList.value[0], pointList.value[0]])
            line.value = new THREE.Line(geometry, material)

            if(scene.value.children.length > 7){
                scene.value.children.splice(5,2)
            }

            scene.value.add(line.value)
        }
    }
}

const render = () => {
    if (!sceneEl.value || !sceneEl.value.frame) {
        return
    }
    
    let frame = sceneEl.value.frame
    if (frame) {
        let referenceSpace = renderer.value.xr.getReferenceSpace()
        let session = renderer.value.xr.getSession()

        if (hitTestSourceRequested.value === false) {
            session.requestReferenceSpace('viewer').then(function (refSpace) {
                session.requestHitTestSource({ space: refSpace }).then(function (source) {
                    hitTestSource.value = source
                }).catch((err) => {
                    console.error('Hit test source error:', err)
                })
            }).catch((err) => {
                console.error('Reference space error:', err)
            })
            session.addEventListener('end', function () {
                hitTestSourceRequested.value = false
                hitTestSource.value = null
            })
            hitTestSourceRequested.value = true
        }

        if (hitTestSource.value) {
            let hitTestResults = frame.getHitTestResults(hitTestSource.value)

            if (hitTestResults.length) {
                let hit = hitTestResults[0]
                reticle.value.visible = true
                reticle.value.matrix.fromArray(hit.getPose(referenceSpace).transform.matrix)
                message.value = "Plane detected!"
                hasPlain.value = true
            } else {
                message.value = "Detecting plane..."
                hasPlain.value = false
                reticle.value.visible = false
            }

            if (line.value) {
                updateLine(reticle.value.matrix)
            }
        }
    }
    if (renderer.value && scene.value && camera.value) {
        renderer.value.render(scene.value, camera.value)
    }
}

onMounted(() => {
    proxy.$$global.adjustHeight()
    ARControl()
    exitARControl()
})
</script>

<style scoped>
a-scene {
    height: 100vh;
    width: 100%;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1;
}

.content {
    position: relative;
    z-index: 10;
}

#info-overlay{
    display: none;
    pointer-events: none;
}

#info-overlay:xr-overlay{
    display: block;
    z-index: 9999;
    pointer-events: auto;
}

#info-card{
    width: 50%;
    transform: rotate(90deg);
    opacity: 0.9;
    pointer-events: auto;
}

.plain-message{
    transform: rotate(90deg);
    opacity: 0.9;
}
</style>