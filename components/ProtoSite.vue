<template>
    <h1 class="text-center">{{ protoSite.title }}</h1>
    <v-row class="fill-min-height">
        <v-col class="pt-15" cols="12" lg="5" offset-lg="1" >
        <v-card @click="router.push(`/p/current-location/kimiko-festival-map`)"  height="85%" class="rounded-xl pa-2">
            <v-card-title>
                <h3>{{ protoSite.kimiko_festival_title }}</h3>
            </v-card-title>
            <v-card-subtitle>{{ protoSite.kimiko_festival_subtitle }}</v-card-subtitle>
            <v-card-text>
                <p class>{{ $t('protoSite.kimikoDescription') }}</p>
                <v-img width="80%" class="mx-auto" src="~/assets/Location search-pana11.png" ></v-img>
                <p class="text-right readMore">
                    <v-btn color="#E3E3E3" variant="flat" >
                        {{ $t('protoSite.learnMore') }}
                    </v-btn>
                </p>
            </v-card-text>
        </v-card>
        </v-col>
        <v-col class=" pt-15" cols="12" lg="5"  >
        <v-card @click="router.push(`/p/current-location/about-campus-melaten`)" height="85%" class="rounded-xl pa-2">
            <v-card-title><h3>
                {{ protoSite.about_campus_title }}
            </h3></v-card-title>
            <v-card-subtitle>{{ protoSite.about_campus_subtitle }}</v-card-subtitle>
            <v-card-text>
                <p class>{{ protoSite.about_campus_description }}</p>
                <v-img  width="80%" class="mx-auto" src="~/assets/Address-cuate-2.png" ></v-img>
                <p class="text-right readMore">
                    <v-btn  color="#E3E3E3"variant="flat" >
                    {{ $t('protoSite.learnMore') }}
                </v-btn>
                </p>
            </v-card-text>
        </v-card>
        </v-col>
    </v-row>
</template>
<style scoped>
.readMore { 
    position:absolute;
    bottom:15px;
    right:15px;
}
</style>
<script setup>
import { usePanelStore } from '~/stores/location';
const store = usePanelStore()
const protoSite = computed(() => store.protoSite)
const router = useRouter()
  </script>
  
  