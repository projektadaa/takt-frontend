<template>
  <v-menu :close-on-content-click="false">
    <template v-slot:activator="{ props }">
      <v-btn color="#264D5F" class="mt-2" v-bind="props" variant="text" style="border-radius:15px !important;">
      <v-icon size="40px">mdi-volume-high</v-icon>
      </v-btn>
    </template>
    <v-list density="compact">
      <v-list-item class="mx-0">
        <v-btn color="#264D5F" @click="player?.play()" class="ma-1" variant="text" >
          <v-icon>mdi-play</v-icon>
        </v-btn>
      </v-list-item>
      <v-list-item> 
        <v-btn color="#264D5F" @click="player?.pause()" class="ma-1" variant="text">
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
        <v-menu :close-on-content-click="false" :open-on-focus="false" activator="parent" open-on-hover submenu>
          <v-list width="150px">
            <v-list-item>
               <v-slider
               color="#264D5F" 
                v-model="currentSpeed"
                @end="changeSpeed"
                direction="vertical"
                thumb-label
                :max="2"
                :min=".5"
                :step="0.5"
              ></v-slider>
            </v-list-item>
          </v-list>
        </v-menu>
      </v-list-item>
    </v-list>
  </v-menu>
  <!-- @ended="completeAudio" @canplay="audioLoaded" @timeupdate="timeUpdate" -->
  <audio ref="player" id="audioPlayer">
    <source :src="`https://armn.takt.city/assets/${props.audio}`" type="audio/mpeg">
    Your browser does not support the audio element.
  </audio>
</template>

<script setup>
const props = defineProps(['audio'])
const player = ref(null)
const currentSpeed = ref(1)
const changeSpeed = () => {
  player.value.playbackRate = currentSpeed.value;
}
const setSpeed = (speed) => {
  currentSpeed.value = speed;
  player.value.playbackRate = speed;
}
</script>

<style></style>