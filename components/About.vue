<template>
    <h1 class="text-center mb-10">Know More About <b>Us</b></h1>
    <v-row style="max-height:80vh; overflow-y: auto;">
        <v-col  cols="12" lg="10" offset-lg="1" >
        <v-card  class="rounded-xl pa-2">
            <v-card-title>
                <h3>Our Purpose!</h3>
            </v-card-title>
            <v-card-text>
                <v-row>
                    <v-col cols="10">
                        <p class>
                            The ADAA research explores how agile infrastructure can support democratic and green transitions in response to climate change and technological shifts. Through an interdisciplinary approach, the project examines policy, perception, and participation, with a practical case study in collaboration with TAkt, a student project from the ENHANCE Alliance. It also focuses on addressing diverse user needs by assessing sensory experiences and promoting participatory formats for expert and public engagement.
                        </p>
                    </v-col>
                    <v-col cols="2">
                        <v-img src="https://placehold.co/300x140" width="300px" class="rounded-lg" />
                    </v-col>
                    <v-col cols="12" class="text-right">
                        <p class="text-right w-100">
                            <v-btn  color="#E3E3E3"variant="flat" >
                                Show More
                                <v-icon>mdi-chevron-down</v-icon>
                            </v-btn>
                        </p>
                    </v-col>
                </v-row>
               
            </v-card-text>
        </v-card>
        </v-col>
        <v-col  cols="12" lg="5" offset-lg="1"   >
        <v-card class="rounded-xl pa-2">
            <v-card-title>
                <h3>About ADAA & Takt</h3>
            </v-card-title>
            <v-card-subtitle>ADAA (Agile and Democratic Affordances in Aachen)!</v-card-subtitle>
            <v-card-text>
                <p>
                    The ADAA research focuses on the role of agility in infrastructure development for democratic and green transitions, particularly in response to the pressing challenges of climate change and technological advancement. By examining policy, perception, and participation, the project integrates these aspects to explore how infrastructure in urban settings can adapt swiftly to meet new demands. Through interdisciplinary collaboration, ADAA aims to create actionable solutions that foster more responsive, sustainable cities while contributing to the broader academic and practical discourse on climate-neutral built environments.
                    This project bolsters the integrative and interdisciplinary aims of and beyond the RWTH Profile Area “Built & Lived Environment” (BLE).
                </p>
            </v-card-text>
            <v-card-title>
                <h3>Takt</h3>
            </v-card-title>
            <v-card-text>
                <p>
                    TAkt is an award-winning student project from the 2023 ENHANCE Alliance and 2023 Smart City Ideenwettbewerb Aachen, serving as a practical case study in the ADAA research. The project focuses on increasing public participation in urban spaces through this Public Interactive Display (PID). TAkt aims to make various participatory initiatives more accessible by informing citizens about platforms for engagement and making it easier to provide feedback on topics relevant to the PID's location, in this case the Proto-Site.
                </p>
                <div class="mt-5 rounded-lg pa-2" style="background-color: #E3E3E3;" >
                    <div class="d-flex align-center">
                        <p class=" w-80" >
                            <span class="mt-2 text-h5 w-100">Read more about our work</span><br>

                            Learn more about the work we have done so far, workshops we have conducted with experts and youth to evaluate and co-create the PID, where we are now and what we plan to do in the upcoming months. 
                        </p>
                        <v-img width="115px" src="~/assets/qr_for_ar.jpeg" />
                    </div>
                </div>
            </v-card-text>
        </v-card>
        <!-- <v-card  class="rounded-xl pa-2 mt-6">
            <v-card-title>
               <h3>The Team</h3> 
            </v-card-title>
            <v-card-text class="d-flex flex-row" style="overflow-x: auto;">
                <v-card style="background-color:#E3E3E3" eleveation="0" min-width="200px" height="200px" class="mr-3 text-center" v-for="t in team">
                    <v-card-title>
                        Our Blod!
                    </v-card-title>
                    <v-card-text >
                        Lorem Ipsum Dolor
                        <v-img width="80px" class="mx-auto" src="~/assets/team.png" />
                    </v-card-text>
                </v-card>
            </v-card-text>
        </v-card> -->
        </v-col>
        <v-col cols="4" class="d-flex flex-column justify-center">
            <v-img min-width="100%" max-height="500px" class="mx-auto" contain src="~/assets/Team goals-pana.png"></v-img>

            <v-card width="550px" class="text-center mt-n4 mx-auto rounded-xl">
                <v-card-title><h2 class="mt-5">Contact Us!</h2></v-card-title>
                <v-card-text>
                    <v-row>
                        <v-col cols="12">
                            <h4 class="text-center w-100 my-10" style="font-size:25px; color:#688C9C">We`re always happy to stay in touch</h4>
                        </v-col>
                        <v-col cols="6" class="d-flex flex-column text-left">
                            <h5>Email Address</h5>
                            <v-divider>
                            </v-divider>
                            <p>email@email.com</p>
                            <p>Assistance hours: <br>
                                Monday - Friday 6 am to 8 pm EST</p>
                        </v-col>
                        <v-col cols="6" class="d-flex flex-column text-left">
                            <h5>Number</h5>
                            <v-divider>
                            </v-divider>
                            <p>+49 99 9999 999</p>
                            <p>Assistance hours: <br>
                                Monday - Friday 6 am to 8 pm EST</p>
                        </v-col>
                    </v-row>

                </v-card-text>
            </v-card>
        </v-col>
    </v-row>
</template>
<style scoped>

</style>
<script setup>
  const team = [ 
    {title: "Our Blog!", desc:"Lorem Ipsum!", img:""},
    {title: "Our Blog!", desc:"Lorem Ipsum!", img:""},
    {title: "Our Blog!", desc:"Lorem Ipsum!", img:""}
  ]
</script>  