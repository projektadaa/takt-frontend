<template>
  <h1 class="text-center mb-5">{{aboutCampus.title}}</h1>
     <v-container>
      <v-row>
        <v-col
          cols="12"
        >
        <v-item-group selected-class="bg-primary" class="d-flex " v-model="selectedItem" mandatory="">
          <v-item v-slot="{ isSelected, toggle }" v-for="n in days"
            :key="n.title">
            <v-card
              :class="['d-flex justify-center flex-column mx-2 rounded-xl', isSelected ? `selected` : `standBy`]"
              @click="toggle"
              min-width="260px"
              min-height="75vh"
              max-height="75vh"
              elevation="7"
            >
              <v-card-title class="w-100 ">
                <v-img v-if="isSelected" class="mt-2 rounded-lg" :src="`https://armn.takt.city/assets/${n.image}`" height="200px" min-width="100" width="100%" cover>
                  <template v-slot:placeholder>
                      <div class="d-flex align-center justify-center fill-height">
                        <v-progress-circular
                          color="grey-lighten-4"
                          indeterminate
                        ></v-progress-circular>
                      </div>
                    </template>
                </v-img>
                <p :class="isSelected ? `text-h3 text-left mt-2` : `text-h4 text-center`" class="w-100 font-weight-bold">{{ n.title }}</p>
              </v-card-title>
              <v-card-text v-if="isSelected" class="description-scroll">
                <p>{{ n.text }}</p>
              </v-card-text>
            </v-card>
          </v-item>
        </v-item-group>
        </v-col>
      </v-row>
    </v-container>
</template>

<script  setup>
import { usePanelStore } from '~/stores/location';

const store = usePanelStore()
const aboutCampus = computed(() => store.aboutCampus)
const selectedItem = ref(0)


const days = computed(() => { 
  return [ 
  {
    title: aboutCampus.value.yesterday_title, image: aboutCampus.value.yesterday_image,
    text:aboutCampus.value.yesterday_description
    },
      {
    title: aboutCampus.value.today_title, image: aboutCampus.value.today_image,
    text: aboutCampus.value.today_description
    },
    {
    title: aboutCampus.value.tomorrow_title, image: aboutCampus.value.tomorrow_image,
    text: aboutCampus.value.tomorrow_description
    }
  ]
})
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
  max-height: 100%;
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