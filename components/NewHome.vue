<template>
    <h1 class="text-h4 mb-15 text-dark text-center " style="font-weight:bold;" >
       {{home.title}}
    </h1>
    <v-card class="mb-4" style="border-radius:19px" @click="router.push(`/p/current-location/about`)">
        <v-card-text class=" py-0">
            <v-row align="center">
                <v-col cols="12" md="9" >
                    <h2 class="text-h5 font-weight-bold mb-4">{{$t('pageTitles.about')}}</h2>
                    <p class="mb-4">
                        {{home.about_us_description}}
                    </p>
                    <p class="text-right mb-3">
                        <v-btn  color="#e3e3e3" variant="flat">      
                            {{$t('takePart.learnMore')}}
                        </v-btn>
                    </p>
                </v-col>
                <v-col cols="12" md="3" class="text-center">
                    <!-- Placeholder for illustration -->
                    <v-img
                        src="~/assets/Mobile Marketing-cuate.png"
                        alt="Person with megaphone"
                        height="250px"
                    />
                </v-col>
            </v-row>
        </v-card-text>
    </v-card>

    <!-- Four Cards Section -->
    <v-row>
        <!-- Proto-Site Card -->
        <v-col cols="12" sm="6" md="4">
        <v-card rounded="xl" class="h-100" @click="router.push(`/p/current-location/proto-site`)" >
            <v-card-text >
            <h3 class="text-h5 font-weight-bold mb-2">{{$t('pageTitles.protoSite')}}</h3>
            <p class="mb-1">
                {{home.proposite_description}}
            </p>
            <div class="text-center mt-6">
                <v-img
                    src="~/assets/Address-cuate-2.png"
                    alt="Proto-Site illustration"
                    class="rounded-lg"
                    height="220px"
                />
            </div>
            <p class="text-right readMore">
                <v-btn  color="#e3e3e3" variant="flat" >
                    {{$t('takePart.learnMore')}}
                </v-btn>
            </p>
            </v-card-text>
        </v-card>
        </v-col>

        <!-- Take Part Card -->
        <v-col cols="12" sm="6" md="4">
        <v-card rounded="xl" class="h-100"  @click="router.push(`/p/current-location/take-part`)">
            <v-card-text>
            <h3 class="text-h5 font-weight-bold mb-2">{{$t('pageTitles.takePart')}}</h3>
            <p class="mb-1">
                {{home.takepart_description}}
            </p>
         
            <div class="text-center mt-6">
                <v-img
                src="~/assets/Team goals-cuate-2.png"
                alt="Take Part illustration"
                height="240px"
                />
            </div>
            <p class="text-right readMore">
                <v-btn color="#e3e3e3" variant="flat" >
                    {{$t('takePart.learnMore')}}
                </v-btn>
            </p>
            </v-card-text>
        </v-card>
        </v-col>

        <!-- Projects Card -->
        <v-col cols="12" sm="6" md="4">
        <v-card rounded="xl"  @click="router.push(`/p/current-location/projects`)">
            <v-card-text>
            <h3 class="text-h5 font-weight-bold mb-2">{{$t('pageTitles.projects')}}</h3>
            <p class="mb-1">
                {{home.projects_description}}
            </p>
 
            <div class="text-center mt-6">
                <v-img
                src="~/assets/Organizing projects-cuate-2.png"
                alt="Projects illustration"
                height="250px"

                />
            </div>
            <p class="text-right readMore">
                <v-btn  color="#e3e3e3" variant="flat" >
                    {{$t('takePart.learnMore')}}
                </v-btn>
            </p>
            </v-card-text>
        </v-card>
        </v-col>

        <!-- Games Card -->
        <!-- <v-col cols="12" sm="6" md="3">
            <v-card rounded="xl" class="h-100">
                <v-card-text>
                <h3 class="text-h5 font-weight-bold mb-2">Games <small>(Coming Soon)</small></h3>
                <p class="mb-1">
                    Level up your knowledge and have
                    fun going green.
                </p>
                <p class="text-right">
                    <v-btn @click="router.push(`/p/current-location/games`)" color="#e3e3e3" variant="flat" >
                        Learn More
                    </v-btn>
                </p>
                <div class="text-center mt-6">
                    <v-img
                    src="~/assets/Questions-cuate-3.png"
                    alt="Games illustration"
                    class="rounded-lg"
                    height="220px"

                    />
                </div>
                </v-card-text>
            </v-card>
        </v-col> -->
    </v-row>
</template>
<style>
.readMore { 
    position:absolute;
    bottom:15px;
    right:15px;
}
</style>
<script setup>
import { usePanelStore } from '~/stores/location';
const router = useRouter()
const store = usePanelStore()
const home = computed(() => store.home)
</script>