<template>  
    <h1 class="text-center  mb-10">{{ $t('yourVoiceMatters') }}</h1>
    <v-row style="max-height:80vh; overflow: auto;">
        <v-col id="projects" cols="4" v-for="(participate_id, index)  in participate" :key="participate_id.id" >
            <v-card class="rounded-xl" width="100%" @click="selectedIndex=index; showProjectDetail=true" >    
                <v-card-title>
                    <v-img class="mx-auto rounded-xl mb-4" width="100%"  cover height="250px"
                        :src="`https://armn.takt.city/assets/${participate_id.image}`" />                                
                    <h4 >{{ participate_id.title }}</h4>
                </v-card-title>
                <v-card-text>
                    <p style="min-height:40px">Where? {{ participate_id.location }}</p>
                    <p class="text-right">
                        <v-btn color="#E3E3E3" class="px-2" variant="flat" >
                            Show More
                            <v-icon  size="x-large">mdi-chevron-down</v-icon>
                        </v-btn>
                    </p>
                </v-card-text>
            </v-card>
        </v-col>
    </v-row>
</template>
<style scoped>
.project { 
    border-radius: 45px;
    width:700px;
    height:700px;
    background-color:white;
}
.question {
    background-color: #374151;
    padding:15px 10px ;
    position:relative;
    margin-bottom:25px;
}
.question::before{ 
    content: '';
    position: absolute;
    z-index: 999;
    border-left: 1.3px solid #374151;
    width: 18px;
    height: 18px;
    transform: rotateY(0deg) rotate(-45deg);
    right: 30px;
    background-color: #374151;
    border-bottom: 1.3px solid #374151;
    bottom: -9px;
}


.question span {
    color: white;
    font-size: 12px;
}

.question p {
    background-color: white;
    padding: 5px;
}
</style>
<script setup>
import { usePanelStore } from '~/stores/location';
// Get the store instance
const panelStore = usePanelStore()
const selectedIndex = ref(0)
const { participate } = panelStore

</script>