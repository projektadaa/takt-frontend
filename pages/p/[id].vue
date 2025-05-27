<template>
  <v-app  class="page-background">
   <!-- Background wrapper -->
      <!-- Top Navigation -->
        <v-app-bar flat>
            <v-toolbar-title >
              <v-btn @click="router.go(-1)" style="font-size:25px;" color="#264D5F"  class="font-weight-bold" size="xl" v-if="active !== `home` && !route.path.includes('thank-you')"><v-icon class="mr-1">mdi-chevron-left</v-icon>{{ $t('Back') }}</v-btn>
            </v-toolbar-title>
            <v-btn class="mr-10" @click="router.push('/')">
                <v-img src="~/assets/logo.png" container width="100px"/>
            </v-btn>
        </v-app-bar>
  
      <!-- Main Content -->
        <v-main>
            <v-container fluid class="px-15">
              <NuxtPage></NuxtPage>
            </v-container>
            <v-navigation-drawer 
                location="right" 
                permanent 
                color="transparent"
                :width="200"
                class="text-center mt-15"
                style="border:0px"
            >
                <v-list nav density="compact">
                    <v-list-item :class="active == `p-id` ?  `active`: ``">
                    <v-btn variant="plain" :ripple="false" @click="router.push(`/p/current-location`)">
                        {{ $t('Home') }}
                    </v-btn>
                    </v-list-item>
                    
                    <v-list-item :class="active.indexOf(`p-id-about`) > -1 ? `active`: ``">
                    <v-btn variant="plain" :ripple="false" @click="router.push(`/p/current-location/about`)">
                        {{ $t('About') }}
                    </v-btn>
                    </v-list-item>
                    
                    <v-list-item :class="active.indexOf(`p-id-proto-site`) > -1  ?  `active`: ``">
                    <v-btn variant="plain" :ripple="false" @click="router.push(`/p/current-location/proto-site`)">
                        {{ $t('ProtoSite') }}
                    </v-btn>
                    </v-list-item>
                    
                    <v-list-item :class="active.indexOf(`p-id-take-part`) > -1 || active.indexOf(`p-id-survey`) > -1 || active.indexOf(`p-id-participate`) > -1 ?  `active`: ``">
                    <v-btn variant="plain" :ripple="false" @click="router.push(`/p/current-location/take-part`)">
                        {{ $t('TakePart') }}
                    </v-btn>
                    </v-list-item>
                    
                    <v-list-item :class="active.indexOf(`p-id-projects`) > -1  ?  `active`: ``">
                    <v-btn variant="plain" :ripple="false" @click="router.push(`/p/current-location/projects`)">
                        {{ $t('Projects') }}
                    </v-btn>
                    </v-list-item>
                </v-list>
                <v-spacer></v-spacer>
            </v-navigation-drawer>
            <v-list class="text-center mx-auto mt-15" style="background-color: transparent !important; width:50px; border-radius: 150px; padding:0; position:fixed; bottom: 20px; right: 70px; z-index: 9999" >
                    <v-list-item class="pa-0 ma-0" v-if="locale==`en` || showLanguages" >
                        <v-img 
                            class="mx-auto"
                            src="~/assets/lang/eng.png"
                            alt="English"
                            width="60px"
                            height="60px"
                            @click="showLanguages ? changeLanguage(`en`) : showLanguages=true"
                            style="cursor:pointer"
                        />
                    </v-list-item>
                    <v-list-item class="pa-0 ma-0" v-if="locale==`de` || showLanguages" >
                        <v-img
                            class="mx-auto"
                            src="~/assets/lang/deu.png"
                            alt="Deu"
                            style="cursor:pointer"
                            width="60px"
                            height="60px"
                            @click="showLanguages ? changeLanguage(`de`) : showLanguages=true"
                            />
                    </v-list-item>
                </v-list>
          </v-main>
    </v-app>
</template>

<script>
import { usePanelStore } from '~/stores/location'
import { useI18n } from 'vue-i18n'

export default {
  name: 'ClimateActionPage',
  
  setup() { 
    const route = useRoute()
    const router = useRouter()
    const { setLocale, locale } = useI18n()
    const active = computed(() =>  route.name)
    const panelStore = usePanelStore()
    const showLanguages = ref(false)
    const { loading, panel, loadLocation } = panelStore

    return { route, router, setLocale, locale, active, loading, panel, loadLocation, showLanguages}
  },
  mounted() {
    this.loadLocation()
  },
  methods: {
    changeLanguage(lang) { 
      this.setLocale(lang)
      this.showLanguages=false
    }
  }
}
</script>
<style>

/* Background styling - matching the exact amber tone from the image */
.page-background {
  min-height: 100vh;
  background-color:#FFC36D;
  background-size: cover;
  background-attachment: fixed;
}

/* Remove texture - the actual design is clean without texture */
.page-background::before {
  display: none;
}

/* Ensure content is above background */
.v-app-bar, .v-main {
  background: transparent !important;
}

/* Fix the navigation button styling */
.nav-button {
  color: #264D5F !important;
  font-weight: 600 !important;
  padding: 0 24px !important;
}

.home-button {
  background-color: rgba(255, 255, 255, 0.8) !important;
}

.text-dark {
  color: #264D5F !important;
}

.fixed-nav {
  position: fixed;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  z-index: 999;
}

.illustration-box {
  background-color: #F9EFD7;
  border-radius: 16px;
}

/* Ensure consistent card heights */
.v-card {
  display: flex;
  flex-direction: column;
}

.v-card-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  font-size: 1.1875rem; /* 1rem + 3px */
}

.v-card-text p {
  font-size: 1.1875rem; /* 1rem + 3px */
}

.v-card-text .v-btn {
  margin-top: auto;
}

/* Custom buttons and text colors */

/* Remove old amber color styling */

/* Add transitions for smooth interactions */
.v-btn, .v-card {
  transition: all 0.3s ease;
}

.v-card:hover {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;
}

/* Right navigation styling */
.v-list-item .v-btn {
  margin: 25px 0px;
  color:#140d07;
  font-size: 27px; /* 25px + 2px */
  border:0px;
  font-family: 'Roboto', sans-serif;
}

.active { 
    background:white !important;
    border-top-left-radius: 250px !important;
    border-bottom-left-radius: 250px !important;
    font-weight: bold !important;
    font-family: 'Roboto', sans-serif;
    right:-7px
}

.v-btn { 
  text-transform: none !important;
  font-family: 'Roboto', sans-serif;
}

.active .v-btn__content { 
  font-weight: bold;
  color:#140D07 !important;
  font-family: 'Roboto', sans-serif;
}

/* Ensure text in cards is dark and readable */
.v-card-text {
  color: #2C2C2C !important;
}

/* Increase font size for app bar title */
.v-toolbar-title {
  font-size: 27px; /* 25px + 2px */
}


/* Firefox (uncomment to work in Firefox, although other properties will not work!)  */
/** {
  scrollbar-width: thin;
  scrollbar-color: #264D5F #EDEDED;
}*/



/* ::-webkit-scrollbar {
  width: 24px !important;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.4);
  border-radius: 12px;
  margin: 4px;
}

::-webkit-scrollbar-thumb {
  background: #264D5F;
  border-radius: 12px;
  border: 4px solid rgba(255, 255, 255, 0.4);
  min-height: 40px;
}

::-webkit-scrollbar-thumb:hover {
  background: #1d3a48;
  border: 4px solid rgba(255, 255, 255, 0.5);
}


* {
  scrollbar-width: auto;
  scrollbar-color: #264D5F rgba(255, 255, 255, 0.4);
} */
</style>
