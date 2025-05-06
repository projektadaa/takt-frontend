<template>
  <v-app  class="page-background">
   <!-- Background wrapper -->
      <!-- Top Navigation -->
        <v-app-bar color="amber-lighten-1" flat>
            <v-toolbar-title >
              <v-btn @click="router.go(-1)" class="font-weight-bold" size="xl" v-if="active !== `home`"><v-icon class="mr-1">mdi-chevron-left</v-icon>Back</v-btn>
            </v-toolbar-title>
            <v-btn class="mr-10" >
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
                        Home
                    </v-btn>
                    </v-list-item>
                    
                    <v-list-item :class="active.indexOf(`p-id-about`) > -1 ? `active`: ``">
                    <v-btn variant="plain" :ripple="false" @click="router.push(`/p/current-location/about`)">
                        About
                    </v-btn>
                    </v-list-item>
                    
                    <v-list-item :class="active.indexOf(`p-id-proto-site`) > -1  ?  `active`: ``">
                    <v-btn variant="plain" :ripple="false" @click="router.push(`/p/current-location/proto-site`)">
                        Proto-Site
                    </v-btn>
                    </v-list-item>
                    
                    <v-list-item :class="active.indexOf(`p-id-take-part`) > -1 || active.indexOf(`p-id-survey`) > -1 || active.indexOf(`p-id-participate`) > -1 ?  `active`: ``">
                    <v-btn variant="plain" :ripple="false" @click="router.push(`/p/current-location/take-part`)">
                        Take Part
                    </v-btn>
                    </v-list-item>
                    
                    <v-list-item :class="active.indexOf(`p-id-projects`) > -1  ?  `active`: ``">
                    <v-btn variant="plain" :ripple="false" @click="router.push(`/p/current-location/projects`)">
                        Projects
                    </v-btn>
                    </v-list-item>
                    
                    <v-list-item :class="active.indexOf(`p-id-games`) > -1 ?  `active`: ``"> 
                    <v-btn variant="plain" :ripple="false" @click="router.push(`/p/current-location/games`)">
                        Games
                    </v-btn>
                    </v-list-item>
                </v-list>
                <v-spacer></v-spacer>
    
                <v-list class="text-center mx-auto mt-15" style="background-color: white !important; width:40px; border-radius: 150px; padding:0" >
                    <v-list-item class="pa-0 ma-0">
                        <v-img 
                            class="mx-auto"
                            src="~/assets/lang/eng.png"
                            alt="English"
                            width="35px"
                            height="35px"
                            @click="setLocale(`en`)"
                        />
                    </v-list-item>
                    <v-list-item class="pa-0 ma-0">
                        <v-img
                            class="mx-auto"
                            src="~/assets/lang/deu.png"
                            alt="Deu"
                            width="35px"
                            height="35px"
                            @click="setLocale(`de`)"

                            />
                    </v-list-item>
                </v-list>
            </v-navigation-drawer>
        </v-main>
    </v-app>
</template>

<script>
// import { usePanelStore } from '~/stores/location'
export default {
  name: 'ClimateActionPage',
  
  setup() { 
    const route = useRoute()
    const router = useRouter()
    const { setLocale, locale } = useI18n()
    const active = computed(() =>  route.name)
    // // Get the store instance
  //  const panelStore = usePanelStore()

  //   // // Access any properties or methods
  //   const { loading, panel, loadLocation } = panelStore
  // ,loading, panel, loadLocation
    return { route, router, setLocale, locale, active}
  },
  mounted() {
    // this.loadLocation()
    console.log(this.route)
  },
  methods: {
      // Add methods here if needed
  }
}
</script>
<style>
/* Background styling - matching the exact amber tone from the image */
.page-background {
  min-height: 100vh;
  background: linear-gradient(254.21deg, #FCB34A -1.16%, #F8F5F6 195.68%);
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
.v-row .v-col {
  display: flex;
  align-items: stretch;
}

.v-card {
  display: flex;
  flex-direction: column;
}

.v-card-text {
  flex: 1;
  display: flex;
  flex-direction: column;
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
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;
}

/* Right navigation styling */
.v-list-item .v-btn {
  margin: 25px 0px;
  color:#140d07;
  font-size:25px;
  border:0px;
}

.active { 
    background:white !important;
    border-top-left-radius: 250px !important;
    border-bottom-left-radius: 250px !important;
    font-weight: bold !important;
    font-family: "Inter";
    right:-7px
}

.v-btn { 
  text-transform: none !important;

}
.active .v-btn__content { 
  font-weight: bold;
  color:#140D07 !important;
}
/* Ensure text in cards is dark and readable */
.v-card-text {
  color: #2C2C2C !important;
}
</style>
