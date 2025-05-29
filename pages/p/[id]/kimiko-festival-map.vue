<template>
    <h1 class="text-center mb-15">{{kimikoFestival.title}}</h1>
    <v-row>
        <v-col cols="10" offset-lg="1">
            <v-card width="100%" class="rounded-xl py-1" style="background:#F8F5F6 !important">
                <v-card-title>
                    {{kimikoFestival.card_title}}
                </v-card-title>
                <v-card-subtitle>
                    {{kimikoFestival.card_subtitle}}
                </v-card-subtitle>
                <v-card-text>
                    <v-row>
                        <v-col cols="7" style="background-color:white;" class="rounded-xl">
                            <v-img contain  class="my-10" height="540px" src="~/assets/kimiko-map.png">
                                <v-expansion-panels class="w-25" v-for="l in kimikoLocations" style="position:absolute;" :style="{left: getLeft(l.position)+ 'px', top: getTop(l.position)+ 'px'}">
                                    <v-expansion-panel style="background: transparent;" elevation="0"  >
                                        <v-expansion-panel-title :collapse-icon="``" :expand-icon="``">
                                            <v-icon size="x-large" :color="l.color">mdi-map-marker</v-icon>
                                            {{l.title}} 
                                        </v-expansion-panel-title>
                                        <v-expansion-panel-text style="background: white;">
                                            <p>{{l.description}}
                                                
                                            </p>
                                        </v-expansion-panel-text>
                                    </v-expansion-panel>    
                                </v-expansion-panels>
                            </v-img>
                        </v-col>
                        <v-col cols="5" class="d-flex flex-column">
                            <!-- <h3 class="w-100">Title</h3><br> -->
                            <p>{{kimikoFestival.card_descripiton}}</p>
                        </v-col>
                    </v-row>
                </v-card-text>
            </v-card>
        </v-col>
    </v-row>
</template>
<script setup>
import { usePanelStore } from '~/stores/location';
const store = usePanelStore()
const kimikoFestival = computed(() => store.kimikoFestival)
const kimikoLocations = computed(() => store.kimikoLocations)
const getLeft = (pos) => { 
    return parseInt(pos.split(",")[0])
}
const getTop = (pos) => { 
    return parseInt(pos.split(",")[1])
}
</script>