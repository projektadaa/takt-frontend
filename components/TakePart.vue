<template>
    <h1 class="text-center"><b>Your</b> Voice Matters</h1>
    <v-row class="fill-min-height" >
      <v-col class=" pt-15" cols="12" lg="5" offset-lg="1" >
        <v-card @click="router.push(`/p/survey`)" height="85%" class="rounded-xl pa-2">
            <v-card-title>
              <h3>
                Engage wih your Opinions!
              </h3>
            </v-card-title>
            <v-card-subtitle>Make Your Voce Count!</v-card-subtitle>
            <v-card-text>
                <p class>Your opinions matter, Participate in our surveys to influence the decisions shaping the future of our community and contribute to meaningful change.</p>
                <v-img width="80%" class="mx-auto" src="~/assets/Customer Survey-cuate.png" ></v-img>
                <p style="position:absolute; bottom:15px; right:15px;">
                  <v-btn color="#E3E3E3"variant="flat" >
                  Learn More
                </v-btn>
                </p>
            </v-card-text>
        </v-card>
      </v-col>
      <v-col class=" pt-15" cols="12" lg="5"  >
        <v-card @click="router.push(`/p/current-location/participate`)"  height="85%" class="rounded-xl pa-2">
            <v-card-title><h3>
              Find out how you can participate!
            </h3></v-card-title>
            <v-card-subtitle>Make Your Voce Count!</v-card-subtitle>
            <v-card-text  >
                <p class="mb-15">Your opinions matter, Participate in our surveys to influence the decisions shaping the future of our community and contribute to meaningful change.
                     
                </p>
             <v-img  src="~/assets/Creative team-cuate.png" ></v-img>
                <p style="position:absolute; bottom:15px; right:15px;">
              <v-btn color="#E3E3E3"variant="flat" >
                Learn More
              </v-btn>
                </p>
            </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </template>
  <style scoped>
  
  </style>
  <script setup>
  const router = useRouter()
  </script>
  
  