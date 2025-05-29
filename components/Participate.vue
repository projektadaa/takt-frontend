<template>
  <div>
    <h1 class="text-center mb-10">{{ $t('yourVoiceMatters') }}</h1>
    <v-row style="max-height:80vh; overflow: auto;">
      <v-col id="participate" cols="4" v-for="item in participate" :key="item.id">
        <v-card class="rounded-xl participate-card" width="100%" @click="openDialog(item)">
          <v-card-title class="participate-title">
            <v-img class="mx-auto rounded-xl mt-2 mb-4" width="100%" cover height="250px"
              :src="`https://armn.takt.city/assets/${item.image}`" />
            <h4 class="text-truncate-2">{{ item.title }}</h4>
          </v-card-title>
          <v-card-text>
            <p class="text-truncate">Where? {{ item.location }}</p>
            <p class="text-right">
              <v-btn color="#E3E3E3" class="px-2" variant="flat">
                {{ $t('ShowMore') }}
                <v-icon size="x-large">mdi-chevron-down</v-icon>
              </v-btn>
            </p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <ProjectDialog
      v-model="dialog"
      :title="selectedItem?.title || ''"
      :subtitle="selectedItem?.location || ''"
      :description="selectedItem?.long_description || ''"
      :image="selectedItem?.image ? `https://armn.takt.city/assets/${selectedItem.image}` : ''"
    >
        <template #extra-content>
        <AudioPlayer :audio="selectedItem?.audio"></AudioPlayer>
        <QrCode :qrcode="selectedItem.qrcode"></QrCode>
      </template>
  </ProjectDialog>
  </div>
</template>

<script setup lang="ts">
import ProjectDialog from './ProjectDialog.vue'
import { usePanelStore } from '~/stores/location'

const panelStore = usePanelStore()
const { participate } = panelStore

interface Item {
  id: number
  title: string
  description: string
  image: string
  location: string
}

const dialog = ref(false)
const selectedItem = ref<Item | null>(null)

const openDialog = (item: Item) => {
  selectedItem.value = item
  dialog.value = true
}
</script>

<style scoped>
p {
  color: #688C9C
}

.participate-card {
  height: 450px;
  display: flex;
  flex-direction: column;
}

.participate-card .v-card-title {
  flex: 0 0 auto;
  padding: 16px;
}

.participate-card .v-card-text {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.text-truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.2;
  min-height: 2.4em;
  word-wrap: break-word;
  white-space: normal;
}

@media (max-width: 600px) {
  .text-truncate-2 {
    -webkit-line-clamp: 3;
    min-height: 3.6em;
  }
}
</style>