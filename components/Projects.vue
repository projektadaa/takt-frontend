<template>
    <h1 class="text-center mb-10">{{ $t('projects.title') }}</h1>
    <v-row style="max-height:80vh; overflow: auto;">
        <v-col id="projects" cols="4" v-for="(projects_id, index)  in projects" :key="projects_id.projects_id" >
            <v-card class="rounded-xl project-card" width="100%" @click="selectedIndex=index; showProjectDetail=true" >
                <v-card-title class="project-title">
                    <v-img class="mx-auto rounded-xl mt-2 mb-4" width="100%"  cover height="250px"
                        :src="`https://armn.takt.city/assets/${projects_id.image}`" />                                
                    <h4 class="text-truncate-2">{{ projects_id.title }}</h4>
                </v-card-title>
                <v-card-text>
                    <p class="text-truncate">Where? {{ projects_id.location }}</p>
                    <p class="text-right">
                        <v-btn color="#E3E3E3" class="px-2" variant="flat" >
                            {{ $t('projects.showMore') }}
                            <v-icon  size="x-large">mdi-chevron-down</v-icon>
                        </v-btn>
                    </p>
                </v-card-text>
            </v-card>
        </v-col>
    </v-row>
    <v-dialog v-model="showProjectDetail" max-width="60vw" >
        <v-card class="rounded-lg dialog-card">
            <v-card-title class="dialog-header">
                <v-btn variant="text" class="pl-0" @click="showProjectDetail = false">
                    <v-icon>mdi-chevron-left</v-icon> {{ $t('projects.exit') }}
                </v-btn>
            </v-card-title>
            <v-card-text class="pt-0 dialog-content">
                <div class="dialog-fixed-content">
                    <v-img max-height="250px" class="rounded-lg" cover :src="`https://armn.takt.city/assets/${projectSelected.image}`" />                                
                    <v-row>
                        <v-col cols="7" class="d-flex flex-column">
                            <h3 class="w-100 mt-2">{{ projectSelected.title }}</h3>
                            <h5>{{ projectSelected.location }}</h5>
                        </v-col>
                        <v-col cols="5">
                            <AudioPlayer :audio="projectSelected.audio"></AudioPlayer>
                        </v-col>
                    </v-row>
                </div>
                <div class="dialog-scroll-content">
                    <p class="mt-5">{{ projectSelected.description }}</p>
                </div>
            </v-card-text>
        </v-card>
    </v-dialog>
</template>
<style scoped>
p { 
    color:#688C9C
}
.v-list-item--active { 
    background-color: white !important;
}

.project-card {
    height: 450px;
    display: flex;
    flex-direction: column;
}

.project-card .v-card-title {
    flex: 0 0 auto;
    padding: 16px;
}

.project-card .v-card-text {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.text-truncate {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.text-truncate-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.2;
    min-height: 2.4em;
    word-wrap: break-word;
    white-space: normal;
}

@media (max-width: 600px) {
    .text-truncate-2 {
        -webkit-line-clamp: 3;
        min-height: 3.6em;
    }
}

.dialog-card {
    display: flex;
    flex-direction: column;
    max-height: 90vh;
}

.dialog-header {
    flex: 0 0 auto;
}

.dialog-content {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    padding: 0;
    overflow: hidden;
}

.dialog-fixed-content {
    flex: 0 0 auto;
    padding: 16px;
}

.dialog-scroll-content {
    flex: 1 1 auto;
    overflow-y: auto;
    padding: 0 16px 16px 16px;
}
</style>
<script setup>
import { usePanelStore } from '~/stores/location';
    // Get the store instance
const panelStore = usePanelStore()
const showProjectDetail = ref(false)
const selectedIndex = ref(0)
const { projects } = panelStore
const projectSelected = computed(() => {
    console.log({projects, selectedIndex})
    return projects[selectedIndex.value]
})

const playAudio = (idAsset) => {
    console.log("load "+idAsset)
    // console.log(audioFile)
    if (audioFile.value.playing) {
        document.getElementById("audioPlayer").pause()
        audioFile.value.currentTime = 0
        audioFile.value.duration = 0
        audioFile.value.playing=false
        audioFile.value.id = null
    }
    audioFile.value.loading=true
    setTimeout(() => { 
        audioFile.value.id = idAsset
    },300)
}
const audioLoaded = () => { 
    audioFile.value.loading=false

    audioFile.value.playing=true
    document.getElementById("audioPlayer").play()
}

const timeUpdate = () => { 
    let player = document.getElementById("audioPlayer")
    audioFile.value.currentTime = parseInt(player.currentTime);
    audioFile.value.duration = parseInt(player.duration);
}
 const completeAudio = () => { 
    audioFile.value.currentTime = 0
    audioFile.value.duration = 0
    audioFile.value.playing=false
    audioFile.value.id = null
 }

 const pauseAudio = () => { 
    document.getElementById("audioPlayer").pause()
    audioFile.value.playing=false

 }
 const startAudio = () => { 
    document.getElementById("audioPlayer").play()
    audioFile.value.playing=true

 }

onMounted(() => { })
</script>