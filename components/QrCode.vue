<template>
  <v-menu  location="top right">
    <template v-slot:activator="{ props }">
      <v-btn color="#264D5F" height="45px" class="mt-2" v-bind="props" variant="text" style="border-radius:15px !important;">
          <v-img src="@/assets/icon-qrcode.png" width="27px" height="27px" />
      </v-btn>
    </template>
    <v-list density="compact" style="border-radius:19px" class="mb-2">
      <v-list-item>
        <v-img :src="`https://armn.takt.city/assets/${props.qrcode}`" width="250px" height="250px">
          <template v-slot:placeholder>
            <div class="d-flex align-center justify-center fill-height">
              <v-progress-circular
                color="grey-lighten-4"
                indeterminate
              ></v-progress-circular>
            </div>
          </template>
        </v-img>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script lang="ts" setup>
const props = defineProps(['qrcode'])
</script>

