<template>
  <v-dialog v-model="dialog" max-width="60vw"  max-height="85vh" class="project-dialog">
    <v-card class="rounded-lg dialog-card">
      <v-card-title class="dialog-header">
        <v-btn variant="text" class="pl-0" @click="dialog = false">
          <v-icon>mdi-chevron-left</v-icon> {{ $t('projects.exit') }}
        </v-btn>
      </v-card-title>
      <v-card-text class="pt-0 dialog-content">
        <div class="dialog-fixed-content">
          <v-img max-height="250px" class="rounded-lg" cover :src="image" />
          <v-row>
            <v-col cols="7" class="d-flex flex-column">
              <h3 class="w-100 mt-2">{{ title }}</h3>
              <h5>{{ subtitle }}</h5>
            </v-col>
            <v-col cols="5" class="text-right">
              <slot name="extra-content"></slot>
            </v-col>
          </v-row>
        </div>
        <div class="dialog-scroll-content">
          <p class="mt-5">{{ description }}</p>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'ProjectDialog',
  props: {
    modelValue: {
      type: Boolean,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    subtitle: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      required: true
    },
    image: {
      type: String,
      required: true
    }
  },
  computed: {
    dialog: {
      get() {
        return this.modelValue
      },
      set(value) {
        this.$emit('update:modelValue', value)
      }
    }
  }
}
</script>

<style scoped>
.project-dialog {
  overflow: hidden;
}

.dialog-card {
  display: flex;
  flex-direction: column;
  max-height: 90vh;
}

.dialog-header {
  flex: 0 0 auto;
}

.dialog-content {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: hidden;
}

.dialog-fixed-content {
  flex: 0 0 auto;
  padding: 16px;
}

.dialog-scroll-content {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 0 16px 16px 16px;
}

/* Custom Scrollbar Styles */
.dialog-scroll-content ::-webkit-scrollbar {
  width: 24px !important;
}

.dialog-scroll-content ::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.4);
  border-radius: 12px;
  margin: 4px;
}

.dialog-scroll-content ::-webkit-scrollbar-thumb {
  background: #264D5F;
  border-radius: 12px;
  border: 4px solid rgba(255, 255, 255, 0.4);
  min-height: 40px;
}

.dialog-scroll-content ::-webkit-scrollbar-thumb:hover {
  background: #1d3a48;
  border: 4px solid rgba(255, 255, 255, 0.5);
}

/* Firefox Scrollbar */
.dialog-scroll-content * {
  scrollbar-width: auto;
  scrollbar-color: #264D5F rgba(255, 255, 255, 0.4);
}
</style> 