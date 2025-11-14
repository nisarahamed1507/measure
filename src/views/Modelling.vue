<template>
    <div class="cos-bg-dark">
		<header><Header :navTitle="'Modelling'"></Header></header>
		<div class="content">
			<div class="d-flex flex-column justify-content-center mt-3">
				<div class="p-4">
					<p class="text-start cos-color-light">Enter the size of the item</p>

					<div class="input-group input-group-lg my-3">
						<span class="input-group-text">width</span>
						<input v-model="width" type="number" class="form-control" id="width" placeholder="width">
						<span class="input-group-text">cm</span>
					</div>

					<div class="input-group input-group-lg my-3">
						<span class="input-group-text">length</span>
						<input v-model="length" type="number" class="form-control" id="length" placeholder="length">
						<span class="input-group-text">cm</span>
					</div>

					<div class="input-group input-group-lg my-3">
						<span class="input-group-text">height</span>
						<input v-model="height" type="number" class="form-control" id="height" placeholder="height">
						<span class="input-group-text">cm</span>
					</div>

					<div class="position-relative d-inline-block w-100 mt-3">
						<button :disabled="loading" class="btn btn-lg border-0 cos-bg-lightblue cos-color-gray w-100" @click="showScene()">Start Modelling</button>
						<div v-if="loading" class="spinner-border spinner-border-sm position-absolute top-50 start-50 translate-middle" role="status">
							<span class="visually-hidden">Loading...</span>
						</div>
					</div>
				</div>
			</div>

			<div class="d-flex flex-column mt-1 px-4">
				<a href="#" @click.prevent="toggleCollapse" class="text-start text-secondary">View modelling history</a>
				<div v-show="showHistory" class="mt-2">
					<div class="card">
						<ul class="list-group list-group-flush">
							<li v-for="(h,i) in history.slice().reverse()" :key="i" class="list-group-item d-flex justify-content-between align-items-center bg-dark">
								<div>
									<span class="badge bg-primary">{{h.type}}</span>
									<span class="ms-3 cos-color-light">{{h.date}}</span>
								</div>
								<div class="btn-group btn-group-sm" role="group">
									<button v-show="h.type=='Modelling'" class="btn btn-secondary" @click="edit(h.data)">Edit</button>
									<button class="btn btn-success cos-bg-success" @click="project(h.data)">Project!</button>
								</div>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
    </div>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance } from 'vue'
import { useRouter } from 'vue-router'
import Header from "@/components/Header.vue"

const router = useRouter()
const { proxy } = getCurrentInstance()

const length = ref(10)
const width = ref(10)
const height = ref(10)
const loading = ref(false)
const history = ref([])
const showHistory = ref(false)

onMounted(() => {
	history.value = proxy.$$history.read()
	proxy.$$global.adjustHeight()
})

const toggleCollapse = () => {
	showHistory.value = !showHistory.value
}

const showScene = () => {
	loading.value = true
	router.push({ 
		name: "BuildScene",
		query: { 
			length: length.value,
			width: width.value,
			height: height.value
		}
	})
}

const project = (data) => {
	router.push({ name: "ProjectScene", query: { data: data }})
}

const edit = (data) => {
	router.push({ name: "BuildScene", query: { history: data }})
}
</script>

<style scoped>
.input-group-text{
	background: #b9cfda !important;
	color: #4e5055;
}

.form-control{
	background: #343a40 !important;
	color: #c5c5c5 !important;
}
</style>
