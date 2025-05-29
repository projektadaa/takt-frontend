<template>
  <v-menu :close-on-content-click="false" location="top" >
    <template v-slot:activator="{ props }">
      <v-btn color="#264D5F" class="mt-2" v-bind="props" variant="text" width="55px" height="55px" style=" border-radius:19px !important;">
           <v-img src="@/assets/icon-volume-high.png" width="27px" height="27px" />
      </v-btn>
    </template>
    <v-list density="compact" style="border-radius:19px; padding:0px">
      <v-list-item class="mx-0 px-0">
        <v-btn color="#264D5F" @click="player?.play()" class="ma-0" width="50px" height="50px" style="border-radius:19px;" variant="text" >
          <v-img src="@/assets/icon-play.png" width="25px" height="25px" />
        </v-btn>
      </v-list-item>
      <v-list-item  class="mx-0 px-0"> 
        <v-btn color="#264D5F" @click="player?.pause()" class="ma-0" width="50px" height="50px" style="border-radius:19px;" variant="text">
          <v-img src="@/assets/icon-pause.png" width="27px" height="27px" />
        </v-btn>
      </v-list-item>
      <v-list-item  class="mx-0 px-0"> 
        <v-menu :close-on-content-click="false"  submenu>
          <template v-slot:activator="{ props }">
            <v-btn color="#264D5F" v-bind="props" class="ma-0" variant="text" width="50px" height="50px" style="border-radius:19px;">
              <v-img src="@/assets/icon-volume.png" width="30px" height="30px" />
            </v-btn>
          </template>
          <v-list style="border-radius:19px" class="ml-2">
            <v-list-item class="py-0">
               <v-slider
                color="#989494" 
                @end="changeVolume"
                v-model="currentVolume"
                hide-details

                direction="vertical"
                :max="1"
                :min="0"
                
                :step="0.1"
              >
               <template v-slot:prepend>
          <v-btn
            color="#101010"
            icon="mdi-minus"
            class="my-0"
            variant="text"
            @click="currentVolume= currentVolume-.1; changeVolume()"
          ></v-btn>
        </template>

        <template v-slot:append>
          <v-btn
            color="#101010"
            icon="mdi-plus"
            @click="currentVolume= currentVolume+.1; changeVolume()"
            class="my-0"
            variant="text"
          ></v-btn>
        </template>
            </v-slider>
            </v-list-item>
          </v-list>
        </v-menu>
      </v-list-item>
      <v-list-item  class="mx-0 px-0"> 
        <v-menu :close-on-content-click="false" submenu>
          <template v-slot:activator="{ props }">
                <v-btn color="#264D5F" v-bind="props"  class="ma-0" variant="text"  width="50px" height="50px" style="border-radius:19px;">
              <v-img src="@/assets/icon-fast-forward.png" width="27px" height="27px" />
            </v-btn>
          </template>
          <v-list width="100px"  style="border-radius:19px">
            <v-list-item class="pt-1">
               <v-slider
                color="#989494" 
                class="mr-8 mt-3"
                v-model="currentSpeed"
                :ticks="speedLabels"
                show-ticks="always"
                @end="changeSpeed"
                hide-details

                direction="vertical"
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
const currentVolume = ref(1)
const speedLabels = ref({
  0: "0.5 x",
  1: "1 x",
  1.5: "1.5 x",
  2: "2 x"
})

const changeVolume = () => {
  if (currentVolume.value > 1) { currentVolume.value = 1}
  if (currentVolume.value <= 0) { currentVolume.value = 0}
  player.value.volume = currentVolume.value;
}
const changeSpeed = () => {
  player.value.playbackRate = currentSpeed.value;
}

</script>

<style></style>