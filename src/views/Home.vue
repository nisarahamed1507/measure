<template>
	<div class="content d-flex flex-column align-items-center justify-content-between cos-bg-dark">
		<div class="ruler"></div>
		<div class="d-flex flex-column align-items-center p-4 justify-content-center">
			<h1 class="title cos-color-light">Measure</h1>
			<p class="cos-color-light">Measure real-world dimensions with AR</p>

			<div class="position-relative d-inline-block home-button mt-3">
				<button :disabled="loading2" class="btn btn-lg cos-bg-lightblue cos-color-gray border-0 w-100" @click="route2('Measurement')">Start Measuring</button>
				<div v-if="loading2" class="spinner-border spinner-border-sm position-absolute top-50 start-50 translate-middle" role="status">
					<span class="visually-hidden">Loading...</span>
				</div>
			</div>

		</div>
		<div class="ruler reverse"></div>
	</div>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const { proxy } = getCurrentInstance()

const loading2 = ref(false)

onMounted(() => {
	proxy.$$global.adjustHeight()
})

const route2 = (name) => {
	loading2.value = true
	router.push({ name: name })
}
</script>

<style scoped>
.home-button{
	width: 70%;
}

h1{
	font-size: 100px;
}

.title{
	letter-spacing: 2px;
}

.ruler{
    background: url('../assets/img/ruler.png') center center no-repeat;
	height: 25px;
	width: 100%;
}

.reverse{
	transform: rotate(180deg);
}
</style>
