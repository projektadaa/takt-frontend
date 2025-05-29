<template>
  <v-menu  location="top">
    <template v-slot:activator="{ props }">
      <v-btn color="#264D5F" height="45px" class="mt-2" v-bind="props" variant="text" style="border-radius:15px !important;">
      <v-icon size="45px">mdi-qrcode</v-icon>
      </v-btn>
    </template>
    <v-list density="compact" style="rounded-xl">
      <v-list-item>
        <v-img :src="`https://armn.takt.city/assets/${props.qrcode}`" width="250px" height="250px" />

      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script lang="ts" setup>
const props = defineProps(['qrcode'])
</script>

