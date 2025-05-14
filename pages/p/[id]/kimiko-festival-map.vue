<template>
    <h1 class="text-center mb-15"><b>Kimiko</b>, Campus Melaten And You</h1>
    <v-row>
        <v-col cols="10" offset-lg="1">
            <v-card width="100%" class="rounded-xl py-1" style="background:#F8F5F6 !important">
                <v-card-title>
                    <h3>Kimiko Festival Map</h3>
                </v-card-title>
                <v-card-subtitle>
                    Lorem ipsum
                </v-card-subtitle>
                <v-card-text>
                    <v-row>
                        <v-col cols="9" style="background-color:white;" class="rounded-xl">
                            <v-img contain  class="my-10" height="510px" src="~/assets/kimiko-festival.jpg">
                                <v-expansion-panels class="w-25" >
                                    <v-expansion-panel style="background: transparent; left:210px; top:250px;" elevation="0" :v-slot:default="{ isSelected }" >
                                        <v-expansion-panel-title :collapse-icon="``" :expand-icon="``">
                                            <v-icon size="x-large" color="blue">mdi-map-marker</v-icon>
                                            Location 1 
                                        </v-expansion-panel-title>
                                        <v-expansion-panel-text style="background: white;">
                                            <p>Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum </p>
                                        </v-expansion-panel-text>
                                    </v-expansion-panel>    
                                </v-expansion-panels>
                            </v-img>
                        </v-col>
                        <v-col cols="3" class="d-flex flex-column">
                            <h3 class="w-100">Title</h3><br>
                            <p>Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum </p>
                        </v-col>
                    </v-row>
                </v-card-text>
            </v-card>
        </v-col>
    </v-row>
</template>
<script setup>
</script>