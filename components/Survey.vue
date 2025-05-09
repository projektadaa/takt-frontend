<template>
    <v-row class="fill-min-height" >
            <v-col cols="12" class="pa-0">
                <v-carousel
                v-model="model"
                class="pa-4 fill-height d-flex align-center justify-center flex-column"
                :show-arrows="false"
                hide-delimiters
                direction="vertical"
                >
                    <v-carousel-item class="text-center">
                        <h1 class="mt-15">How Can You Help?</h1>
                        <h2>Your Feedback Drives Real Change, Get Involved Today!</h2>
                        <v-btn 
                            class="start-button px-15 mt-10"
                            color="#264D5F"
                            size="x-large"
                            rounded
                            @click="model++"
                            dark>Let`s Start
                        </v-btn>
                    </v-carousel-item>
                    <v-carousel-item> 
                        <v-row>
                            <v-col cols="12" class="px-10" >
                                <h1 class="mt-15 font-weight-bold">Demographics And Accessibility Questionnaire</h1>
                                
                            </v-col>
                            <v-col cols="12" class="d-flex flex-column px-10 ">
                                <v-list style="background:transparent;" >
                                    <v-list-item class="rounded-xl my-5" @click="a == selectedAge? selectedAge=null : selectedAge=a" :value="a" style=" border:1px solid black;"    v-for="a in age">
                                        {{ a }}
                                    </v-list-item>
                                </v-list>

                            </v-col>
                            <v-col class="d-flex justify-space-between pa-10" v-if="selectedAge">
                                <v-btn class="rounded-xl" size="x-large" @click="model == 1 ? --model : model=0" variant="flat" color="white" style="color:#264D5F">
                                    Previous Question
                                </v-btn>
                                <v-btn class="rounded-xl" size="x-large" @click="model++" variant="flat" color="#264D5F" style="color:white">
                                    Next Question
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-carousel-item>
                    <v-carousel-item
                        v-for="(p,i) in questions"
                        :key="p.questions_id"
                    >
                        <v-row >
                            <v-col cols="12" class="px-10" >
                                <h1 class="mt-15 font-weight-bold">{{i+1}}. {{ p.question }}  
                                    <v-btn variant="text" v-if="p.audio !== null" @click="$emit(`playAudio`, p.audio)" class="px-0" size="sm">
                                        <v-icon color="#374151" size="lg">mdi-volume-high </v-icon>
                                    </v-btn>
                                </h1>
                            </v-col>
                            <v-col cols="12" class="d-flex flex-column px-10 ">
                                <v-btn class="rounded-xl d-flex justify-start w-100 my-2" size="x-large" variant="outlined" color="black" @click="choiceAnswer(a.id)" v-for="a in p.answers">
                                    {{ a.answer }}
                                </v-btn>
                            </v-col>
                            <v-col class="d-flex justify-space-between px-10">
                                <v-btn class="rounded-xl" size="x-large" @click="model == 1 ? --model : model=0" variant="flat" color="white" style="color:#264D5F">
                                    Previous Question
                                </v-btn>
                                <v-btn class="rounded-xl" size="x-large" @click="model++" variant="flat" color="#264D5F" style="color:white">
                                    Next Question
                                </v-btn>
                            </v-col>
                            <v-col class="d-flex justify-space-between pa-0">
                                <v-btn class="rounded-xl" size="x-large" @click="model == 1 ? --model : model=0" variant="flat" color="white" style="color:#264D5F">
                                    Previous Question
                                </v-btn>
                                <v-btn class="rounded-xl" size="x-large" @click="model++" variant="flat" color="#264D5F" style="color:white">
                                    Next Question
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-carousel-item>
                </v-carousel>
            </v-col>
       
        </v-row>
</template>
<style scoped>
h1,h2 {
    color:black;
}
.btnAnswer { 
    background-color:#374151;
    color:white !important;
}
.start-button {
  font-size: 1.5rem;
  text-transform: none;
  letter-spacing: 0.5px;
}

.question {
    background-color: #374151;
    padding:15px 10px;
    position:relative;
}
.question::before{ 
    content: '';
    position: absolute;
    z-index: 999;
    border-left: 1.3px solid #374151;
    width: 18px;
    height: 18px;
    transform: rotateY(0deg) rotate(-45deg);
    right: 30px;
    background-color: #374151;
    border-bottom: 1.3px solid #374151;
    bottom: -9px;
}
.question span {
    color: white;
    font-size: 12px;
}

.question p {
    background-color: white;
    padding: 5px;
}
</style>
<script setup>
import { usePanelStore } from '~/stores/location';

const model = ref(0)
const startAt = ref(0)
const age = ['Under 18', '18 - 34', '35 - 54', 'above 55', 'prefer not to say']
const selectedAge = ref(null)
    // Get the store instance
const panelStore = usePanelStore()

const { questions } = panelStore

const choiceAnswer = (answer) => { 
    registerVote(answer)
    // rotateAachen(90)
    console.log()
    if (model.value == (props.questions.length-1)) model.value = 0
    else model.value++
} 

const registerVote = async (answer) => { 
    await $fetch(
        'https://armn.takt.city/items/votes',
        {
            method: 'POST',
            body: { answer: answer},

            headers: new Headers({'Authorization':  "Bearer j04rZ3-gVM-SyJlK-iAE1MH5HDbovh1u"})
        })
        // console.log(data)
}

const rotateAachen = (deg) => {
    const max = deg +startAt.value
    timer.value = setInterval(() => { 
        startAt.value++
        circularAachen.value.style.transform = `rotate(${startAt.value}deg)`
        if (startAt.value == max) clearInterval(timer.value)
    },1)
}


</script>