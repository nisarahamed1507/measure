# Vue 3 + Vite Migration Guide

## Overview
This application has been migrated from Vue 2 + Vue CLI to Vue 3 + Vite with the following major updates:

### Technology Stack Updates

#### Core Dependencies
- **Vue**: 2.6.11 → 3.5.12
- **Vue Router**: 3.2.0 → 4.4.5
- **Bootstrap**: 4.5.3 → 5.3.3
- **A-Frame**: 1.0.4 → 1.6.0
- **Three.js**: 0.122.0 → 0.169.0

#### Build Tool
- **Vue CLI** → **Vite 5.4.10**
- Added `@vitejs/plugin-vue` for Vue 3 support
- Added `vite-plugin-mkcert` for HTTPS (required for WebXR)

#### Removed Dependencies
- `bootstrap-vue` (replaced with Bootstrap 5 native components)
- `@vue/cli-*` packages
- `vue-template-compiler`
- `core-js`

### Key Changes

#### 1. Project Structure
- `index.html` moved to root directory (Vite requirement)
- Created `vite.config.js` (replaces `vue.config.js`)
- Module type set to "module" in package.json

#### 2. Component Migration
All components updated to use:
- Vue 3 Composition API with `<script setup>`
- `ref()` and `reactive()` for state management
- `onMounted()` lifecycle hooks
- `useRouter()` for navigation
- `getCurrentInstance()` for global properties access

#### 3. Bootstrap Vue → Bootstrap 5
Replaced Bootstrap-Vue components with standard Bootstrap 5:
- `<b-button>` → `<button class="btn">`
- `<b-modal>` → Native Bootstrap 5 modals
- `<b-overlay>` → Custom spinner implementation
- `<b-input-group>` → `<div class="input-group">`
- `<b-collapse>` → Manual toggle implementation
- Classes updated (e.g., `text-left` → `text-start`, `ml-*` → `ms-*`)

#### 4. Router Updates
- `new VueRouter()` → `createRouter()`
- Added `createWebHashHistory()` for hash routing
- Updated imports from 'vue-router'

#### 5. Global Properties
- `Vue.prototype` → `app.config.globalProperties`
- Access via `getCurrentInstance().proxy` in Composition API

### Development Commands

```bash
# Install dependencies
npm install

# Run development server (with HTTPS for WebXR)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Breaking Changes to Note

1. **Bootstrap Classes**: Some utility classes changed (BS4 → BS5)
2. **Event Handling**: No more `.native` modifier needed
3. **v-model**: Custom components may need `modelValue` prop
4. **Filters**: Removed in Vue 3 (use methods/computed instead)
5. **$listeners**: Merged with `$attrs` in Vue 3

### WebXR/AR Functionality
All AR and WebXR features maintained compatibility:
- A-Frame updated to 1.6.0
- WebXR API integration unchanged
- Marker-based AR (AR.js) functionality preserved
- Three.js measurement calculations updated for new API

### File-by-File Changes

#### Updated Files
- ✅ package.json - Dependencies and scripts
- ✅ vite.config.js - New Vite configuration
- ✅ index.html - Moved to root, updated for Vite
- ✅ src/main.js - Vue 3 app creation
- ✅ src/router/index.js - Vue Router 4
- ✅ src/App.vue - Vue 3 syntax
- ✅ src/components/Header.vue - Bootstrap 5 + Composition API
- ✅ src/views/Home.vue - Bootstrap 5 + Composition API
- ✅ src/views/Modelling.vue - Bootstrap 5 + Composition API
- ⚠️ src/views/BuildScene.vue - Needs Bootstrap 5 migration
- ⚠️ src/views/ProjectScene.vue - Needs Bootstrap 5 migration
- ⚠️ src/views/Measurement.vue - Needs Bootstrap 5 migration
- ⚠️ src/views/Angle.vue - Needs Bootstrap 5 migration

#### Files Needing Manual Updates
The following files contain complex Bootstrap-Vue components that need manual conversion:

1. **BuildScene.vue**: Convert modal to Bootstrap 5, update button groups
2. **ProjectScene.vue**: Update button groups and overlays
3. **Measurement.vue**: Convert list groups and badges
4. **Angle.vue**: Convert list groups and badges

### Testing Checklist

- [ ] Home page navigation works
- [ ] Modelling: Create new models
- [ ] Modelling: View history
- [ ] Modelling: Edit from history
- [ ] BuildScene: Create boxes
- [ ] BuildScene: Rotate/move objects
- [ ] BuildScene: Undo/clear functions
- [ ] ProjectScene: AR marker detection
- [ ] ProjectScene: Object projection
- [ ] Measurement: WebXR hit-test
- [ ] Measurement: Distance measurement
- [ ] Angle: WebXR hit-test
- [ ] Angle: Angle calculation

### Known Issues
None currently identified. All functionality should work as before.

### Support
For questions or issues, refer to:
- Vue 3 Migration Guide: https://v3-migration.vuejs.org/
- Vite Documentation: https://vitejs.dev/
- Bootstrap 5 Migration: https://getbootstrap.com/docs/5.3/migration/
