<template>
    <h1 class="text-h4 mb-15 text-dark text-center " >
        What Could <strong>I</strong> Do To Help My City Become Climate Neutral?
    </h1>
    <v-card class="mb-4" rounded="xl">
        <v-card-text class=" py-0">
            <v-row align="center">
                <v-col cols="12" md="9">
                    <h2 class="text-h5 font-weight-bold mb-4">About us</h2>
                    <p class="mb-4">
                        Aachen aims to become climate neutral — and we all have a role to play.
                        While sustainability is widely discussed, real action often gets overlooked. This interactive display highlights local
                        climate-neutral projects and invites you to explore how you can make a difference. If we lead the way, others will be
                        inspired to follow — and real change becomes possible.
                    </p>
                    <p class="mb-4">
                        Learn more about this prototype, about ADAA and our purpose.
                    </p>
                    <p class="text-right">
                        <v-btn  color="#e3e3e3" variant="flat" @click="router.push(`/p/current-location/about`)">Learn More</v-btn>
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
        <v-card rounded="xl" class="h-100" >
            <v-card-text >
            <h3 class="text-h5 font-weight-bold mb-2">Proto-Site</h3>
            <p class="mb-1">
                Festival vibes meet future ideas.
                This site is a prototype for change - explore its story
            </p>
            <p class="text-right">
                <v-btn @click="router.push(`/p/current-location/proto-site`)" color="#e3e3e3" variant="flat" >
                    Learn More
                </v-btn>
            </p>
            
            <div class="text-center mt-6">
                <v-img
                    src="~/assets/Address-cuate-2.png"
                alt="Proto-Site illustration"
                class="rounded-lg"
                height="220px"

                />
            </div>
            </v-card-text>
        </v-card>
        </v-col>

        <!-- Take Part Card -->
        <v-col cols="12" sm="6" md="4">
        <v-card rounded="xl" class="h-100">
            <v-card-text>
            <h3 class="text-h5 font-weight-bold mb-2">Take Part</h3>
            <p class="mb-1">
                Get involved in Aachen's journey —
                and tell us about Kimiko!
            </p>
            <p class="text-right">
                <v-btn @click="router.push(`/p/current-location/take-part`)" color="#e3e3e3" variant="flat" >
                    Learn More
                </v-btn>
            </p>
            <div class="text-center mt-6">
                <v-img
                src="~/assets/Team goals-cuate-2.png"
                alt="Take Part illustration"
                height="240px"
                />
            </div>
            </v-card-text>
        </v-card>
        </v-col>

        <!-- Projects Card -->
        <v-col cols="12" sm="6" md="4">
        <v-card rounded="xl" class="h-100">
            <v-card-text>
            <h3 class="text-h5 font-weight-bold mb-2">Projects</h3>
            <p class="mb-1">
                Aachen is acting on climate —
                explore the projects leading
                change.
            </p>
            <p class="text-right">
                <v-btn @click="router.push(`/p/current-location/projects`)" color="#e3e3e3" variant="flat" >
                    Learn More
                </v-btn>
            </p>
            <div class="text-center mt-6">
                <v-img
                src="~/assets/Organizing projects-cuate-2.png"
                alt="Projects illustration"
                height="250px"

                />
            </div>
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
<script setup>
const router = useRouter()
</script>