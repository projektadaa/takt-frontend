<template>
    <h1 class="text-center mb-10">Projects in which <b>YOU</b> can participate</h1>
    <v-row style="max-height:80vh; overflow: auto;">
        <v-col id="projects" cols="4" v-for="(projects_id, index)  in projects" :key="projects_id.projects_id" >
            <v-card class="rounded-xl" width="100%">
                <v-card-title>
                    <v-img class="mx-auto rounded-xl mb-4" width="100%"  cover height="250px"
                        :src="`https://armn.takt.city/assets/${projects_id.image}`" />                                
                    <h4 >{{ projects_id.title }}</h4>
                </v-card-title>
                <v-card-text>
                    <p style="min-height:40px">Where? {{ projects_id.location }}</p>
                    <!-- <p >{{ projects_id.location_description }}</p> -->
                    <!-- <h4>{{ projects_id.subtitle }}</h4> -->
                    <!-- <p> {{ projects_id.description }} </p> -->
                    <p class="text-right">
                        <v-btn @click="selectedIndex=index; showProjectDetail=true" color="#E3E3E3" class="px-2" variant="flat" >
                            Show More
                            <v-icon  size="x-large">mdi-chevron-down</v-icon>
                        </v-btn>
                    </p>
                    <!-- <v-img width="80px" class="mx-auto" :src="`https://armn.takt.city/assets/${projects_id.qrcode}`" /> -->
                </v-card-text>
            </v-card>
        </v-col>
    </v-row>
    <v-dialog v-model="showProjectDetail" max-width="60vw" >
        <v-card >
            <v-card-title><v-btn variant="text" class="pl-0" @click="showProjectDetail = false"><v-icon>mdi-chevron-left</v-icon> Exit</v-btn></v-card-title>
            <v-card-text>
                <v-img max-height="250px" cover :src="`https://armn.takt.city/assets/${projectSelected.image}`" />                                
                <v-row>
                    <v-col cols="7" class="d-flex flex-column">
                        <h3 class="w-100">{{ projectSelected.title }}</h3>
                        <h5>{{ projectSelected.location }}</h5>

                    </v-col>
                    <v-col cols="5">
                        <audio  id="audioPlayer" controls @ended="completeAudio" @canplay="audioLoaded" @timeupdate="timeUpdate">
                            <source :src="`https://armn.takt.city/assets/${projectSelected.audio}`" type="audio/mpeg">
                            Your browser does not support the audio element.
                        </audio>
                    </v-col>
                </v-row>
                <p class="mt-5"> {{ projectSelected.description }}</p>
            </v-card-text>
            <v-card-actions class="text-right">
                <v-btn @click="showProjectDetail=false" color="#E3E3E3" class="px-2" variant="flat" >
                    Show Less
                    <v-icon  size="x-large">mdi-chevron-up</v-icon>
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>
<style scoped>
p { 
    color:#688C9C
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