<template>
  <v-menu close>
    <template v-slot:activator="{ props }">
      <v-btn color="#264D5F" v-bind="props" variant="text" style="border-radius:15px !important;">
      <v-icon size="x-large">mdi-volume-high</v-icon>
      </v-btn>
    </template>
    <v-list density="compact">
      <v-list-item class="mx-0">
        <v-btn color="#264D5F"  class="ma-1" variant="text" >
          <v-icon>mdi-play</v-icon>
        </v-btn>
      </v-list-item>
      <v-list-item> 
        <v-btn color="#264D5F" class="ma-1" variant="text">
          <v-icon>mdi-pause</v-icon>
        </v-btn>
      </v-list-item>
      <v-list-item> 
        <v-btn color="#264D5F" class="ma-1" variant="text">
          <v-icon>mdi-volume-low</v-icon>
        </v-btn>
      </v-list-item>
      <v-list-item> 
        <v-btn color="#264D5F" class="ma-1" variant="text">
          <v-icon>mdi-fast-forward</v-icon>
        </v-btn>
      </v-list-item>
    </v-list>
  </v-menu>
  <!-- @ended="completeAudio" @canplay="audioLoaded" @timeupdate="timeUpdate" -->
  <audio id="audioPlayer">
    <source :src="`https://armn.takt.city/assets/${props.audio}`" type="audio/mpeg">
    Your browser does not support the audio element.
  </audio>
</template>

<script lang="ts" setup>
const props = defineProps(['audio'])
</script>

<style></style>