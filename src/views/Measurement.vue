<template>
    <div class="position-relative cos-bg-dark">
        <header><Header :navTitle="'Measure'"></Header></header>
        <div class="content">
            <!-- Manual AR Button as fallback -->
            <button 
                v-if="!isInAR && arSupported" 
                @click="enterAR" 
                class="btn btn-primary position-fixed start-ar-btn"
                style="bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 9999;">
                Enter AR Mode 🥽
            </button>
            
            <div v-if="!arSupported" class="alert alert-warning position-fixed" style="bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 9999; width: 90%;">
                WebXR AR is not supported on this device/browser. Please use Chrome on Android with ARCore installed.
            </div>

            <div class="p-4 position-absolute cos-color-light">
                <h5 class="text-start">Before Starting</h5>
                <p class="text-start">1. Click the AR button to enter AR mode</p>
                <p class="text-start">2. Wait until the crosshair appears on screen</p>
                <p class="text-start">3. Tap on the screen to set measurement points</p>
                <p class="text-start">4. First measurement = Length, Second = Width</p>
                <hr/>
                <p class="text-start cos-color-danger">This function requires <strong>Google Play Services for AR</strong>.</p>
                <p class="text-start cos-color-danger">Use Chrome on Android with ARCore installed.</p>
            </div>

            <!-- overlay infomation and button -->
            <div id="info-overlay">
                <ul id="info-card" class="list-group float-end me-5">
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        <strong>Measure</strong>
                    </li>

                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        length<span class="badge bg-primary rounded-pill">{{m.length}}cm</span>
                    </li>

                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        width<span class="badge bg-primary rounded-pill">{{m.width}}cm</span>
                    </li>

                    <li class="list-group-item d-flex align-items-center">
                        <div class="position-relative d-inline-block w-100">
                            <button :disabled="loading" class="btn btn-secondary btn-sm cos-bg-lightblue cos-color-gray border-0 w-100" @click="saveHistory()">Save</button>
                            <div v-if="loading" class="spinner-border spinner-border-sm position-absolute top-50 start-50 translate-middle" role="status">
                                <span class="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    </li>

                </ul>

                <div class="plain-message position-absolute text-light text-start d-flex flex-row" style="right: 10px; top: 10px;">
                    <div v-if="!hasPlain" class="spinner-border spinner-border-sm text-light me-2" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <svg v-show="hasPlain && showSuccessIcon" class="me-2" t="1606139382881" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3017" width="16" height="16"><path d="M502.690909 502.690909m-502.690909 0a502.690909 502.690909 0 1 0 1005.381818 0 502.690909 502.690909 0 1 0-1005.381818 0Z" fill="#65CB7A" p-id="3018"></path><path d="M837.818182 279.272727c-27.927273-27.927273-68.266667-27.927273-96.19394 0L406.49697 617.50303l-142.739394-145.842424c-27.927273-24.824242-71.369697-24.824242-96.19394 3.10303-24.824242 24.824242-24.824242 68.266667 0 93.090909l189.284849 192.387879c27.927273 27.927273 68.266667 27.927273 96.193939 0L837.818182 375.466667c24.824242-24.824242 24.824242-68.266667 0-96.19394z" fill="#FFFFFF" p-id="3019"></path></svg>
                    <span v-if="statusMessage">{{statusMessage}}</span>
                </div>

                <button class="btn btn-danger position-absolute my-4 mx-2 px-3 py-2" id="exit-scene">Exit</button>
            </div>

            <!-- camera scene -->
            <a-scene 
                webxr="optionalFeatures: hit-test,dom-overlay,dom-overlay-for-handheld-ar,local-floor; overlayElement: #info-overlay;" 
                vr-mode-ui="enterAREnabled: true; enterVREnabled: false;" 
                renderer="colorManagement: true; physicallyCorrectLights: true; alpha: true; antialias: true;" 
                ar-control 
                exit-ar="exitARElId: #exit-scene"
                device-orientation-permission-ui="enabled: false">
                
                <a-assets>
                    <img id="sight" :src="sightImg">
                </a-assets>

                <a-camera position="0 0 0" look-controls="enabled: false" wasd-controls="enabled: false"></a-camera>

                <!-- reticle -->
                <a-entity id="reticle" visible="false">
                    <a-plane src="#sight" position="0 0 0" height="0.2" width="0.2" rotation="-90 0 0" material="transparent: true; opacity: 1; shader: flat" shadow="receive: false"></a-plane>
                </a-entity>
            </a-scene>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance } from 'vue'
import { useRouter } from 'vue-router'
import Header from "@/components/Header.vue"
import sightImg from '../assets/img/sight.png'

const router = useRouter()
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
const line = ref(null)

const loading = ref(false)
const message = ref("Detecting plane...")
const hasPlain = ref(false)
const arSupported = ref(false)
const isInAR = ref(false)
const showSuccessIcon = ref(false)
const statusMessage = ref('')

const m = ref({
    length: 0,
    width: 0
})
const sizeLength = ref(0)

const checkARSupport = async () => {
    if (navigator.xr) {
        try {
            const supported = await navigator.xr.isSessionSupported('immersive-ar')
            arSupported.value = supported
            console.log('WebXR AR supported:', supported)
        } catch (err) {
            console.error('Error checking AR support:', err)
            arSupported.value = false
        }
    } else {
        console.log('WebXR not available')
        arSupported.value = false
    }
}

const enterAR = async () => {
    const sceneEl = document.querySelector('a-scene')
    if (!sceneEl) {
        console.error('Scene element not found')
        return
    }

    // Wait for scene to be ready
    if (!sceneEl.hasLoaded) {
        await new Promise(resolve => {
            sceneEl.addEventListener('loaded', resolve, { once: true })
        })
    }

    try {
        console.log('Attempting to enter AR...')
        isInAR.value = true
        
        // Use A-Frame's built-in enterVR/enterAR method
        if (sceneEl.enterAR) {
            await sceneEl.enterAR()
        } else if (sceneEl.enterVR) {
            await sceneEl.enterVR()
        } else {
            console.error('No AR/VR methods available on scene')
        }
    } catch (err) {
        console.error('Error entering AR:', err)
        isInAR.value = false
        alert('Failed to enter AR mode: ' + err.message)
    }
}

const ARControl = () => {
    AFRAME.registerComponent('ar-control', {
        init: function () {
            const sceneElComponent = this.el
            
            // Wait for scene to be ready
            sceneElComponent.addEventListener('loaded', () => {
                console.log('Scene loaded')
                renderer.value = sceneElComponent.sceneEl.renderer
                renderer.value.xr.enabled = true

                // Listen for AR session start
                renderer.value.xr.addEventListener('sessionstart', () => {
                    console.log('AR session started')
                    isInAR.value = true
                    message.value = "AR started, detecting surfaces..."
                })

                renderer.value.xr.addEventListener('sessionend', () => {
                    console.log('AR session ended')
                    isInAR.value = false
                    hitTestSourceRequested.value = false
                    hitTestSource.value = null
                })

                controller.value = renderer.value.xr.getController(0)
                controller.value.addEventListener('select', onSelect)

                // Also add screen tap handler for mobile
                const sceneObj = document.querySelector("a-scene")
                sceneObj.addEventListener('click', (e) => {
                    if (isInAR.value && reticle.value && reticle.value.visible) {
                        onSelect()
                    }
                })

                let sceneElObj = sceneObj.object3D
                scene.value = sceneElObj
                sceneEl.value = sceneElComponent

                camera.value = document.querySelector("a-camera").object3D.children[0]

                const reticleEl = document.querySelector("#reticle")
                reticle.value = reticleEl.object3D
                reticle.value.visible = false
                reticle.value.matrixAutoUpdate = false
                
                console.log('AR scene initialized successfully', {
                    scene: !!scene.value,
                    camera: !!camera.value,
                    reticle: !!reticle.value,
                    renderer: !!renderer.value
                })
            })
        },
        tick: function(){
            if (isInAR.value) {
                render()
            }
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

const storeSize = (cm) => {
    console.log('Storing size:', cm, 'at position:', sizeLength.value)
    
    // Round to 1 decimal place for display but keep precision
    const roundedCm = Math.round(cm * 10) / 10
    
    if(sizeLength.value == 0){
        m.value.length = roundedCm
        console.log('Length set to:', m.value.length)
    }else if(sizeLength.value == 1){
        m.value.width = roundedCm
        console.log('Width set to:', m.value.width)
    }else if(sizeLength.value >= 2){
        sizeLength.value = 0
        m.value.length = roundedCm
        m.value.width = 0
        console.log('Reset - Length set to:', m.value.length)
    }
    sizeLength.value++
    
    // Force Vue reactivity update
    m.value = { ...m.value }
}

const saveHistory = () => {

    let date = new Date()
    proxy.$$history.store({
        "type": "Measurement",
        "date": parseInt(parseInt(date.getMonth())+1)+"/"+date.getDate()+" "+date.getHours()+":"+date.getMinutes(),
        "data": {
            "0": {
                "position": [0,0,0],
                "size": [m.value.length, m.value.width]
            }
        }
    })

    loading.value = true

    router.push({ 
        name: "Home"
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
    console.log('Select triggered, reticle visible:', reticle.value?.visible)
    
    if (!reticle.value || !reticle.value.visible) {
        console.log('Reticle not visible, ignoring tap')
        statusMessage.value = "Point at a surface first"
        showSuccessIcon.value = false
        setTimeout(() => {
            statusMessage.value = ''
        }, 2000)
        return
    }

    let pVector = new THREE.Vector3()
    pVector.setFromMatrixPosition(reticle.value.matrix)
    
    console.log('Point added:', pVector)
    pointList.value.push(pVector)

    if (pointList.value.length == 2) {
        let preDistance = pointList.value[0].distanceTo(pointList.value[1])
        // Improve accuracy by using more decimal places internally
        let distance = (preDistance * 100).toFixed(2)
        
        console.log('Distance measured:', distance, 'cm')
        storeSize(parseFloat(distance))
        
        // Update message based on what was measured
        const measurements = ['Length', 'Width']
        const measureIndex = (sizeLength.value - 1) % 2
        statusMessage.value = `${measurements[measureIndex]}: ${distance}cm ✓`
        showSuccessIcon.value = true
        
        // Clear message after 3 seconds
        setTimeout(() => {
            statusMessage.value = ''
        }, 3000)
        
        pointList.value = []
        
        if (line.value && scene.value) {
            scene.value.remove(line.value)
        }
        line.value = null
    } else {
        console.log('First point set, tap again to measure')
        statusMessage.value = "Tap second point"
        showSuccessIcon.value = false
        
        let material = new THREE.LineBasicMaterial({ linewidth: 4, color: 0x5dbff2 })
        let geometry = new THREE.BufferGeometry().setFromPoints([pointList.value[0], pointList.value[0]])
        line.value = new THREE.Line(geometry, material)

        // Remove old lines if too many
        if(scene.value.children.length > 7){
            scene.value.children.pop()
            scene.value.children.pop()
            scene.value.children.pop()
        }
        scene.value.add(line.value)
    }
}

const render = () => {
    if (!sceneEl.value || !sceneEl.value.frame) {
        return
    }
    
    let frame = sceneEl.value.frame
    let session = renderer.value.xr.getSession()
    
    if (!session) {
        return
    }

    if (hitTestSourceRequested.value === false) {
        session.requestReferenceSpace('viewer').then(function (refSpace) {
            session.requestHitTestSource({ space: refSpace }).then(function (source) {
                hitTestSource.value = source
                console.log('Hit test source created successfully')
            }).catch((err) => {
                console.error('Hit test source error:', err)
                message.value = "Hit test not supported"
            })
        }).catch((err) => {
            console.error('Reference space error:', err)
            message.value = "AR initialization error"
        })
        
        session.addEventListener('end', function () {
            hitTestSourceRequested.value = false
            hitTestSource.value = null
        })
        
        hitTestSourceRequested.value = true
    }

    if (hitTestSource.value) {
        let referenceSpace = renderer.value.xr.getReferenceSpace()
        let hitTestResults = frame.getHitTestResults(hitTestSource.value)

        if (hitTestResults.length) {
            let hit = hitTestResults[0]
            let pose = hit.getPose(referenceSpace)
            
            if (pose) {
                if (!reticle.value.visible) {
                    console.log('Showing reticle')
                    // Show plane detected message only once
                    statusMessage.value = "Ready to measure"
                    showSuccessIcon.value = true
                    setTimeout(() => {
                        statusMessage.value = ''
                    }, 2000)
                }
                reticle.value.visible = true
                reticle.value.matrix.fromArray(pose.transform.matrix)
                reticle.value.matrixWorldNeedsUpdate = true
                
                // Update reticle element visibility
                const reticleEl = document.querySelector("#reticle")
                if (reticleEl) {
                    reticleEl.setAttribute('visible', 'true')
                }
                
                message.value = "Plane detected! Tap to measure"
                hasPlain.value = true
                
                if (line.value) {
                    updateLine(reticle.value.matrix)
                }
            }
        } else {
            message.value = "Move your device to find surfaces"
            hasPlain.value = false
            showSuccessIcon.value = false
            reticle.value.visible = false
            
            const reticleEl = document.querySelector("#reticle")
            if (reticleEl) {
                reticleEl.setAttribute('visible', 'false')
            }
            
            if (!statusMessage.value || statusMessage.value === 'Ready to measure') {
                statusMessage.value = 'Scanning...'
            }
        }
    } else if (hitTestSourceRequested.value) {
        message.value = "Initializing AR..."
    }
}

onMounted(() => {
    proxy.$$global.adjustHeight()
    checkARSupport()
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
    display: block !important;
    z-index: 9999;
    pointer-events: auto;
}

#info-card{
    width: 50%;
    transform: rotate(90deg);
    opacity: 0.95;
    pointer-events: auto;
    background: white;
}

#exit-scene{
    bottom: 0;
    right: 0;
    transform: rotate(90deg);
    opacity: 0.9;
    pointer-events: auto;
}

.plain-message{
    transform: rotate(90deg);
    opacity: 0.95;
    background: rgba(0, 0, 0, 0.8);
    padding: 8px 15px;
    border-radius: 8px;
    pointer-events: none;
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    max-width: 300px;
}

/* Ensure A-Frame VR/AR button is visible */
.a-enter-vr-button,
.a-enter-ar-button {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    z-index: 99999 !important;
    position: fixed !important;
    bottom: 20px !important;
    right: 20px !important;
}

.start-ar-btn {
    box-shadow: 0 4px 6px rgba(0,0,0,0.3);
    padding: 15px 30px;
    font-size: 18px;
    font-weight: bold;
}
</style>