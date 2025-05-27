<template>
    <h1 class="text-center mb-5">Kimiko, <b>Campus Melaten</b> And You</h1>

  <v-item-group selected-class="bg-primary" v-model="selectedItem" mandatory="">
    <v-container>
      <v-row>
        <v-col
          cols="12"
        >
          <v-item v-slot="{ isSelected, toggle }" v-for="n in days"
            :key="n.title">
            <v-card
              :class="['d-flex flex-column mx-2 rounded-xl', isSelected ? `selected` : `standBy`]"
              @click="toggle"
              min-width="260px"
            >
              <v-card-title class="w-100">
                <v-img v-if="isSelected" class="mt-2 rounded-lg" :src="n.image" height="200px" min-width="100" cover />
                <p :class="isSelected ?  `text-h3 text-left mt-2` :  `text-h4 text-center`" class="w-100 ">{{ n.title }}</p>
              </v-card-title>
              <v-card-text v-if="isSelected" class="description-scroll">
                <p>{{ n.text }}</p>
              </v-card-text>
            </v-card>
          </v-item>
        </v-col>
      </v-row>
    </v-container>
  </v-item-group>
</template>

<script  setup>
import campusSatelite from '~/assets/campus-satellite.png'
const selectedItem = ref(0)
const days = [ 
  {
    title: "Yesterday", image: campusSatelite,
    text:`The Kimiko Festival began in 2017 as a small, creative cultural event at the Ludwig Forum für Internationale Kunst in Aachen. 
            In its early days, the festival combined music, art, and innovation in an intimate setting, attracting a local crowd
             with a passion for alternative culture and urban creativity. 
             The focus was not just on entertainment, but also on fostering community, experimentation, and sustainable practices. 
             This foundation laid the groundwork for its transformation into today's Kimiko - Isle of Campus,
              a larger festival with a broader reach but still rooted in its original spirit of diversity, openness, 
              and future-oriented thinking. What Campus Melaten site looked like from 2005 to 2017? 
              Primarily academic and research-focused. The area housed various institutes and research centers, with limited public
               or cultural events. The Kimiko Festival, in its initial form, was held at the Ludwig Forum, not yet integrated into 
               the campus.`
    },
      {
    title: "Today", image: campusSatelite,
    text:`The Kimiko Festival began in 2017 as a small, creative cultural event at the Ludwig Forum für Internationale Kunst in Aachen. 
            In its early days, the festival combined music, art, and innovation in an intimate setting, attracting a local crowd
             with a passion for alternative culture and urban creativity. 
             The focus was not just on entertainment, but also on fostering community, experimentation, and sustainable practices. 
             This foundation laid the groundwork for its transformation into today's Kimiko - Isle of Campus,
              a larger festival with a broader reach but still rooted in its original spirit of diversity, openness, 
              and future-oriented thinking. What Campus Melaten site looked like from 2005 to 2017? 
              Primarily academic and research-focused. The area housed various institutes and research centers, with limited public
               or cultural events. The Kimiko Festival, in its initial form, was held at the Ludwig Forum, not yet integrated into 
               the campus.`
    },
    {
    title: "Tomorrow", image: campusSatelite,
    text:`The Kimiko Festival began in 2017 as a small, creative cultural event at the Ludwig Forum für Internationale Kunst in Aachen. 
            In its early days, the festival combined music, art, and innovation in an intimate setting, attracting a local crowd
             with a passion for alternative culture and urban creativity. 
             The focus was not just on entertainment, but also on fostering community, experimentation, and sustainable practices. 
             This foundation laid the groundwork for its transformation into today's Kimiko - Isle of Campus,
              a larger festival with a broader reach but still rooted in its original spirit of diversity, openness, 
              and future-oriented thinking. What Campus Melaten site looked like from 2005 to 2017? 
              Primarily academic and research-focused. The area housed various institutes and research centers, with limited public
               or cultural events. The Kimiko Festival, in its initial form, was held at the Ludwig Forum, not yet integrated into 
               the campus.`
    }
  ]
</script>

<style scoped>
.v-row .v-col {
  display: flex;
  align-items: stretch;
}

.selected { 
  background-color:white;
}

.standBy { 
  background-image: url('~/assets/campus-satellite.png') ;
  background-size:cover;
  background-position: center;
  background-color:#FFFFFF70;
  background-blend-mode:color;
}

.description-scroll {
  overflow-y: auto;
  max-height: 200px;
  padding-right: 8px;
}

.description-scroll::-webkit-scrollbar {
  width: 8px;
}

.description-scroll::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.description-scroll::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.description-scroll::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>