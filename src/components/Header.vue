<template>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container-fluid">
            <router-link to="/" class="navbar-brand text-white">Sizer</router-link>
            <span class="navbar-brand"><small>| {{ navTitle }}</small></span>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item">
                        <router-link to="/modelling" class="nav-link text-center text-white">Modelling</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/measurement" class="nav-link text-center text-white">Measurement</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/angle" class="nav-link text-center text-white">Angle</router-link>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</template>

<script setup>
defineProps({
    navTitle: {
        type: String,
        required: false,
        default: ''
    }
})
</script>