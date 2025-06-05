<template>
    <h1 class="text-center mb-10">{{ aboutUs.title }}</h1>
    <v-row style="max-height:80vh; overflow-y: auto;">
        <v-col  cols="12" lg="10" offset-lg="1" >
        <v-card  class="rounded-xl pa-2">
            <v-card-title>
                <h3>{{ aboutUs.our_purpose_title }}</h3>
            </v-card-title>
            <v-card-text>
                <v-row>
                    <v-col cols="10">
                        <p class>
                          {{ aboutUs.our_purpose_description }}
                        </p>
                    </v-col>
                    <v-col cols="2">
                        <v-img :src="`https://armn.takt.city/assets/${aboutUs.our_purpose_image}`" width="300px" class="rounded-lg" />
                    </v-col>
                    <!-- <v-col cols="12" class="text-right">
                        <p class="text-right w-100">
                            <v-btn  color="#E3E3E3"variant="flat" >
                                {{ $t('about.showMore') }}
                                <v-icon>mdi-chevron-down</v-icon>
                            </v-btn>
                        </p>
                    </v-col> -->
                </v-row>
               
            </v-card-text>
        </v-card>
        </v-col>
        <v-col  cols="12" lg="5" offset-lg="1"   >
        <v-card class="rounded-xl pa-2">
            <v-card-title>
                <h3>{{ aboutUs.about_adaa_title }}</h3>
            </v-card-title>
            <!-- <v-card-subtitle>{{ $t('about.adaaSubtitle') }}</v-card-subtitle> -->
            <v-card-text>
                <p>
                   {{ aboutUs.about_adaa_description }}
                </p>
            </v-card-text>
            <v-card-title>
                <h3>{{ $t('about.takt') }}</h3>
            </v-card-title>
            <v-card-text>
                <p>
                    {{ aboutUs.takt_description }}
                </p>
                <div class="mt-5 rounded-lg pa-2" style="background-color: #E3E3E3;" >
                    <div class="d-flex align-center">
                        <p class=" w-80" >
                            <span class="mt-2 text-h5 w-100">{{ aboutUs.read_more_title }}</span><br>
                            {{ aboutUs.read_more_description }}
                        </p>
                        <v-img  width="115px" min-height="115px" :src="`https://armn.takt.city/assets/${aboutUs.read_more_qrcode}`" />
                    </div>
                </div>
            </v-card-text>
        </v-card>
        <!-- <v-card  class="rounded-xl pa-2 mt-6">
            <v-card-title>
               <h3>The Team</h3> 
            </v-card-title>
            <v-card-text class="d-flex flex-row" style="overflow-x: auto;">
                <v-card style="background-color:#E3E3E3" eleveation="0" min-width="200px" height="200px" class="mr-3 text-center" v-for="t in team">
                    <v-card-title>
                        Our Blod!
                    </v-card-title>
                    <v-card-text >
                        Lorem Ipsum Dolor
                        <v-img width="80px" class="mx-auto" src="~/assets/team.png" />
                    </v-card-text>
                </v-card>
            </v-card-text>
        </v-card> -->
        </v-col>
        <v-col cols="4" class="d-flex flex-column justify-center">
            <v-img min-width="100%" max-height="500px" class="mx-auto" contain src="~/assets/Team goals-pana.png"></v-img>

            <v-card width="550px" class="text-center mt-n4 mx-auto rounded-xl">
                <v-card-title><h2 class="mt-5">{{ $t('about.contactUs') }}</h2></v-card-title>
                <v-card-text>
                    <v-row>
                        <v-col cols="12">
                            <h4 class="text-center w-100 my-10" style="font-size:25px; color:#688C9C">{{ $t('about.contactSubtitle') }}</h4>
                        </v-col>
                        <v-col cols="6" class="d-flex flex-column text-left">
                            <h5>{{ $t('about.emailAddress') }}</h5>
                            <v-divider>
                            </v-divider>
                            <p>adaa@pt.rwth-aachen.de</p>
                            <!-- <p>{{ $t('about.assistanceHours') }}</p> -->
                        </v-col>
                        <!-- <v-col cols="6" class="d-flex flex-column text-left">
                            <h5>{{ $t('about.phoneNumber') }}</h5>
                            <v-divider>
                            </v-divider>
                            <p>+49 99 9999 999</p>
                            <p>{{ $t('about.assistanceHours') }}</p>
                        </v-col> -->
                    </v-row>

                </v-card-text>
            </v-card>
        </v-col>
    </v-row>
</template>
<style scoped>

</style>
<script setup>
import { usePanelStore } from '~/stores/location';
const store = usePanelStore()
const aboutUs = computed(() => store.aboutUs)

</script>  