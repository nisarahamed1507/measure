# Quick Manual Updates for Remaining Files

## Files That Still Need Bootstrap-Vue Removal

### 1. Measurement.vue - Line-by-line changes needed:

**Template changes:**
- Line ~31-45: Replace `<b-list-group>` with `<ul class="list-group">`
- Line ~32: `<b-list-group-item>` → `<li class="list-group-item">`
- Line ~36-42: `<b-badge variant="primary">` → `<span class="badge bg-primary">`
- Line ~46-48: Replace `<b-overlay>` button with spinner pattern (see below)
- Line ~52: Replace `<b-overlay>` with custom spinner div
- Line ~53: `<b-button variant="danger">` → `<button class="btn btn-danger">`

**Script changes (around line 78-119):**
```javascript
// REPLACE entire export default block with:
<script setup>
import { ref, onMounted, getCurrentInstance } from 'vue'
import { useRouter } from 'vue-router'
import aframe from "../assets/aframe-master0506.min.js"
import Header from "@/components/Header.vue"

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

const m = ref({
    length: 0,
    width: 0,
    height: 0
})
const sizeLength = ref(0)

// Keep all methods exactly as they are, just convert to const functions
// Example:
const ARControl = () => {
    // ... existing code
}

const exitARControl = () => {
    // ... existing code
}

// And so on for all methods...

onMounted(() => {
    proxy.$$global.adjustHeight()
    ARControl()
    exitARControl()
})
</script>
```

### 2. Angle.vue - Same pattern as Measurement.vue:

**Template changes:**
- Similar Bootstrap-Vue → Bootstrap 5 conversions
- Replace all `b-` components with native Bootstrap 5

**Script changes:**
- Same Composition API migration pattern as Measurement.vue
- Convert export default to script setup
- Use ref() for reactive state
- Convert methods to const functions

## Bootstrap 5 Component Replacements

### List Groups
```vue
<!-- Before -->
<b-list-group>
  <b-list-group-item>
    <strong>Title</strong>
  </b-list-group-item>
  <b-list-group-item>
    length<b-badge variant="primary" pill>{{value}}</b-badge>
  </b-list-group-item>
</b-list-group>

<!-- After -->
<ul class="list-group">
  <li class="list-group-item">
    <strong>Title</strong>
  </li>
  <li class="list-group-item d-flex justify-content-between align-items-center">
    length<span class="badge bg-primary rounded-pill">{{value}}</span>
  </li>
</ul>
```

### Buttons with Loading State
```vue
<!-- Before -->
<b-overlay :show="loading">
  <b-button variant="secondary" @click="save()">Save</b-button>
</b-overlay>

<!-- After -->
<div class="position-relative d-inline-block">
  <button :disabled="loading" class="btn btn-secondary" @click="save()">Save</button>
  <div v-if="loading" class="spinner-border spinner-border-sm position-absolute top-50 start-50 translate-middle" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>
```

### Spinners/Overlays
```vue
<!-- Before -->
<b-overlay :show="!hasPlain" spinner-small spinner-variant="light"></b-overlay>

<!-- After -->
<div v-if="!hasPlain" class="spinner-border spinner-border-sm text-light" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
```

## Steps to Complete Migration

1. **For each of Measurement.vue and Angle.vue:**
   - Open the file
   - Find all `b-` components in template
   - Replace with Bootstrap 5 equivalents using patterns above
   - Update the script section to use Composition API
   - Keep all A-Frame and WebXR logic exactly the same

2. **Test each component:**
   ```bash
   npm run dev
   ```
   - Navigate to each view
   - Verify AR functionality works
   - Check that UI renders correctly

3. **Common issues to watch for:**
   - Make sure to import `ref`, `onMounted`, `getCurrentInstance` from 'vue'
   - Import `useRouter` from 'vue-router'
   - Access global properties via `proxy.$$global` and `proxy.$$history`
   - Convert `this.varName` to `varName.value` for reactive refs

## Alternative: Use the Provided Templates

If manual editing is too tedious, I can provide complete rewritten versions of Measurement.vue and Angle.vue. Let me know and I'll create those next.
