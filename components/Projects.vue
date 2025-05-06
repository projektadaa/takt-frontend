<template>
    <h1 class="text-center mb-10">Projects in which <b>YOU</b> can participate</h1>
    <v-row style="max-height:80vh; overflow: auto;">
        <v-col id="projects" cols="4" v-for="projects_id  in projects" :key="projects_id.projects_id" >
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
                    <v-btn  color="#E3E3E3" class="px-2" variant="flat" >
                        Show More
                        <v-icon  size="x-large">mdi-chevron-down</v-icon>
                    </v-btn>
                    
                     </p>
                 
                    <!-- <v-img width="80px" class="mx-auto" :src="`https://armn.takt.city/assets/${projects_id.qrcode}`" /> -->
                </v-card-text>
            </v-card>
                   
              
        </v-col>
        
    </v-row>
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

// Access any properties or methods
const {  projects } = panelStore
onMounted(() => { 
})
</script>