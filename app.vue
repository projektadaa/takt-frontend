<script setup></script>
<template>
  <v-app style="background: linear-gradient(254.21deg, #FCB34A -1.16%, #F8F5F6 195.68%)">
    <NuxtPage></NuxtPage>
  </v-app>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');

h1, h2, h3, h4 {
  color:#264D5F;
}
.v-list-item__overlay {
  background-color: transparent !important;
}
html { 
  overflow: hidden;
  font-family: 'Inter';
}



/* Firefox (uncomment to work in Firefox, although other properties will not work!)  */
/** {
  scrollbar-width: thin;
  scrollbar-color: #264D5F #EDEDED;
}*/

/* Chrome, Edge and Safari */
*::-webkit-scrollbar {
  height: 19px !important;
  width: 29px !important;
}
*::-webkit-scrollbar-track {
  border-radius: 5px;
  background-color: #EDEDED;
}

*::-webkit-scrollbar-track:hover {
  background-color: #EDEDED;
}

*::-webkit-scrollbar-track:active {
  background-color: #EDEDED;
}

*::-webkit-scrollbar-thumb {
  border-radius: 15px;
  background-color: #264D5F;
}

*::-webkit-scrollbar-thumb:hover {
  background-color: #264D5F;
}

*::-webkit-scrollbar-thumb:active {
  background-color: #264D5F;
}

/* 
  * {
  --sb-track-color: #F8F5F650;
  --sb-thumb-color: #B1BCC0;
  --sb-size: 24px !important;
}

::-webkit-scrollbar {
  width: 24px !important; 
} */

/* *::-webkit-scrollbar {
  width: var(--sb-size);
  height:calc(var(--sb-size) - 0px)
}

*::-webkit-scrollbar-track {
  background: var(--sb-track-color);
  border-radius: 24px;
  border-left: 3px solid transparent;
  border-right: 3px solid transparent;
  background-clip: padding-box;
}

*::-webkit-scrollbar-thumb {
  background: var(--sb-thumb-color);
  border-radius: 24px;
  
} */

@supports not selector(::-webkit-scrollbar) {
  * {
    scrollbar-color: var(--sb-thumb-color)
                     var(--sb-track-color);
  }
}

  .fill-min-height {
    min-height: calc(100vh - 64px);
}

.yellowTakt {
    color: #fcb34a
}
</style>