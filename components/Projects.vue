<template>
    <h1 class="text-center mb-10">{{ $t('projects.title') }}</h1>
    <v-row style="max-height:80vh; overflow: auto;">
        <v-col id="projects" cols="4" v-for="project in projects" :key="project.projects_id" >
            <v-card class="rounded-xl project-card" width="100%" @click="openDialog(project)" >
                <v-card-title class="project-title">
                    <v-img class="mx-auto rounded-xl mt-2 mb-4" width="100%"  cover height="250px"
                        :src="`https://armn.takt.city/assets/${project.image}`" />                                
                    <h4 class="text-truncate-2">{{ project.title }}</h4>
                </v-card-title>
                <v-card-text>
                    <p class="text-truncate">Where? {{ project.location }}</p>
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

    <ProjectDialog
      v-model="showProjectDetail"
      :title="projectSelected?.title"
      :subtitle="projectSelected?.location"
      :description="projectSelected?.description"
      :image="projectSelected ? `https://armn.takt.city/assets/${projectSelected.image}` : ''"
    >
      <template #extra-content>
        <AudioPlayer :audio="projectSelected?.audio"></AudioPlayer>
        <QrCode :qrcode="projectSelected?.qrcode"></QrCode>
      </template>
    </ProjectDialog>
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
</style>

<script setup>
import { usePanelStore } from '~/stores/location';
import ProjectDialog from './ProjectDialog.vue'
import QrCode from "./QrCode.vue"
const store = usePanelStore()
const showProjectDetail = ref(false)
const selectedIndex = ref(0)
const projects = computed(() => store.projects)

const projectSelected = computed(() => {
    return projects.value[selectedIndex.value]
})

const openDialog = (project) => {
    console.log(projects.value)
    console.log(project)
    selectedIndex.value = projects.value.findIndex(p => p.projects_id === project.projects_id)
    showProjectDetail.value = true
}

</script>