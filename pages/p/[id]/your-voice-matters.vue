<template>
  <div>
    <v-row>
      <v-col v-for="item in items" :key="item.id" cols="12" sm="6" md="4">
        <v-card class="voice-card" @click="openDialog(item)">
          <v-img
            :src="item.image"
            height="200"
            cover
          ></v-img>
          <v-card-title class="text-truncate-2">{{ item.title }}</v-card-title>
          <v-card-text class="text-truncate-2">{{ item.description }}</v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="primary" variant="text">
              {{ $t('ShowMore') }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <ProjectDialog
      v-model="dialog"
      :title="selectedItem?.title"
      :subtitle="selectedItem?.subtitle"
      :description="selectedItem?.description"
      :long-description="selectedItem?.longDescription"
      :image="selectedItem?.image"
    />
  </div>
</template>

<script>
import ProjectDialog from '~/components/ProjectDialog.vue'

export default {
  name: 'YourVoiceMatters',
  components: {
    ProjectDialog
  },
  data() {
    return {
      dialog: false,
      selectedItem: null,
      items: [
        // ... existing items data ...
      ]
    }
  },
  methods: {
    openDialog(item) {
      this.selectedItem = item
      this.dialog = true
    }
  }
}
</script>

<style scoped>
.voice-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.2s;
}

.voice-card:hover {
  transform: translateY(-5px);
}

.text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-wrap: break-word;
  white-space: normal;
  min-height: 3em;
  padding: 8px 0;
}

@media (max-width: 600px) {
  .text-truncate-2 {
    -webkit-line-clamp: 3;
    min-height: 4.5em;
  }
}
</style> 