<template>
    <v-row class="h-100">
        <v-col cols="12" >
            <v-progress-linear :model-value="answers.length" :max="questions.length" height="25" color="#688C9C"></v-progress-linear>
            <v-btn to="/p/current-location/take-part" size="x-large" variant="text" class="text-h4 mt-5" color="#264D5F"><v-icon>mdi-chevron-left</v-icon> Exit the survey</v-btn>
        </v-col>
            <v-col cols="12" class="pa-0">
                <v-carousel
                v-model="model"
                class="pa-4 d-flex align-center justify-center flex-column"
                :show-arrows="false"
                hide-delimiters
                height="750px"
                direction="vertical"
                >
                    <v-carousel-item class="text-center">
                        <v-row>
                            <v-col cols="12">   
                                <h1 style="font-size:48px;" class="mt-5">
                                    {{ $t('survey.howCanYouHelp') }}
                                    <p style=" font-weight: normal;">{{ $t('survey.feedbackDrivesChange') }}</p>
                                </h1>
                            </v-col>
                            <v-col cols="12" class="text-center">
                                <v-btn 
                                    class="start-button "
                                    color="#264D5F"
                                    rounded
                                    @click="model++"
                                    >{{ $t('survey.letsStart') }}
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-carousel-item>
                    <v-carousel-item> 
                        <v-row style="min-width:100%">
                            <v-col cols="12" class="px-10"  >
                                <h1 style="font-size:40px">{{ $t('survey.demographicsQuestionnaire') }}</h1>
                                <p style="font-size:40px">{{ $t('survey.selectYourAge') }}</p>
                            </v-col>
                            <v-col cols="12" class=" px-10 text-right ">
                                <v-list style="background:transparent; text-align: left;" >
                                    <v-list-item class="rounded-xl my-5" @click="a == selectedAge? selectedAge=null : selectedAge=a" :value="a" style=" border:1px solid black; font-size:32px;"    v-for="a in age">
                                        {{ a }}
                                    </v-list-item>
                                </v-list>
                                <v-btn 
                                    class="rounded-xl" 
                                    size="x-large" 
                                    v-if="selectedAge" 
                                    @click="model++" 
                                    variant="flat" 
                                    color="#264D5F" 
                                    style="color:white; text-transform: none;">
                                    {{ $t('survey.next') }}
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-carousel-item>
                    <v-carousel-item> 
                        <v-row>
                            <v-col cols="12" class="px-10" >
                                <h1 style="font-size:40px">{{ $t('survey.demographicsQuestionnaire') }}</h1>
                                <p style="font-size:40px">{{ $t('survey.selectYourGender') }}</p>
                            </v-col>
                            <v-col cols="12" class=" px-10 text-right ">
                                <v-list style="background:transparent; text-align: left;" >
                                    <v-list-item class="rounded-xl my-5" @click="a == selectedGender? selectedGender=null : selectedGender=a" :value="a" style=" border:1px solid black; font-size:32px;" v-for="a in genders">
                                        {{ a }}
                                    </v-list-item>
                                </v-list>
                                  <v-btn class="rounded-xl" size="x-large" v-if="selectedGender" @click="model++" variant="flat" color="#264D5F" style="color:white">
                                    {{ $t('survey.next') }}
                                </v-btn>
                            </v-col>
                            <v-col class="text-right" >
                              
                            </v-col>
                        </v-row>
                    </v-carousel-item>
                    <v-carousel-item
                        v-for="(p,i) in questions"
                        :key="p.questions_id"
                    >
                        <v-row >
                            <v-col cols="12" lg="10" offset-lg="1"  >
                                <h1 class=" font-weight-bold" style="font-size:40px">
                                    <!-- {{i+1}}. -->
                                    {{ p.question }}  
                                    <v-btn variant="text" v-if="p.audio !== null" @click="$emit(`playAudio`, p.audio)" class="px-0" size="sm">
                                        <v-icon color="#374151" size="lg">mdi-volume-high </v-icon>
                                    </v-btn>
                                </h1>
                            </v-col>
                            <v-col cols="12" lg="10" offset-lg="1">
                                <v-list style="background:transparent;" >
                                    <v-list-item class="rounded-xl my-5 px-10"  :value="a.id" style=" border:1px solid black; font-size:32px; font-weight:700"  @click="choiceAnswer(a)" v-for="a in p.answers">
                                         {{ a.answer }}
                                    </v-list-item>
                                  </v-list>
                            </v-col>
                            <v-col  cols="12" lg="2" offset-lg="1">
                                <v-btn class="rounded-xl" size="x-large" @click="model > 0 ? --model : model=0" variant="flat" color="white" style="color:#264D5F">
                                    {{ $t('survey.back') }}
                                </v-btn>
                            </v-col>
                            <v-col cols="12" lg="6" class="d-flex align-center justify-center">
                                {{model-2}}/{{questions.length}}</v-col>
                            <v-col cols="12" lg="2" class="text-right">
                                <v-btn class="rounded-xl" size="x-large" @click="model++" variant="flat" color="#264D5F" style="color:white" v-if="model-2 < questions.length">
                                    {{ $t('survey.skipQuestion') }}
                                </v-btn>
                                <v-btn class="rounded-xl" size="x-large" @click="finishSurvey" variant="flat" color="#264D5F" style="color:white" v-else>
                                    {{ $t('survey.finish') }}
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-carousel-item>
                    <v-carousel-item>
                        <h1 class="text-center mb-5" style="font-size:55px; font-weight: 500;">{{ $t('survey.thankYou') }}</h1>
                        <v-row>
                            <v-col class="align-end text-center d-flex">
                                <v-btn @click="resetSurvey" class="backButton" v-if="model !== questions.length + 3">
                                    {{ $t('survey.back') }}
                                </v-btn>
                            </v-col>
                            <v-col class="align-end text-center d-flex mx-15">
                                <v-img min-height="550px" width="600px" src="~/assets/Customer Survey-rafiki.png" />
                            </v-col>
                            <v-col class="align-end text-center d-flex">
                                <v-btn to="/p/current-location" class="homeButton" color="#264D5F">
                                    {{ $t('survey.home') }}
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-carousel-item>
                </v-carousel>
            </v-col>
       
        </v-row>
</template>
<style scoped>
.v-list-item__overlay {
  background-color: transparent !important;
}

.v-list-item--active{ 
    font-weight:bold;
    background-color: white;
}

 .v-list-item--active > .v-list-item__overlay  { 
    opacity:0

 }
.backButton { 
    width: 250px;
    min-height: 75px;
    border-radius: 100px;
    gap: 8px;
    font-size:24px;
    font-weight:700;
    margin-bottom:-15px;
    color:#264D5F;
}
.homeButton { 
    width: 250px;
    min-height: 75px;
    border-radius: 100px;
    gap: 8px;
    font-size:24px;
    font-weight:700;
    margin-bottom:-15px;
}
h1 { 
  color:#140D07 !important;
}
.btnAnswer { 
    background-color:#374151;
    color:white !important;
    border-radius: 250px;
}
.start-button {
  font-size: 1.5rem;
  text-transform: none;
  width:520px;
  border-radius: 100px;
  min-height:130px;
  letter-spacing: 2px;
  height:auto !important;
  margin-top:180px;
  font-weight:bold;
  font-size:35px;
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
const age = ['Under 18', '18 - 34', '35 - 54', 'above 55', 'prefer not to say']
const genders = ['Female', 'Male', 'non binary / non conforming', 'prefer to self describe', 'prefer not to say']
const selectedAge = ref(null)
const selectedGender = ref(null)
    // Get the store instance
const panelStore = usePanelStore()
// const router = useRouter()
const { questions } = panelStore
const answers = ref([])
const choiceAnswer = (answer) => { 
    answers.value.push({survey_analytics_id: "+", answers_id: { id: answer.id}})
   // registerVote(answer)
    // rotateAachen(90)
    model.value++
    console.log(model.value)
    console.log(questions.length)
    
    if (model.value-3 == questions.length) registerVote()
} 
const resetSurvey = () => { 
    answers.value = []
    model.value = 0
    selectedAge.value = null
    selectedGender.value = null
}
const finishSurvey =  async () => {
    await registerVote()
    // Aqui você pode adicionar lógica para salvar as respostas se necessário
    resetSurvey()
    model.value = questions.length + 3 // Move para a tela de agradecimento
}
const registerVote = async () => { 
    await $fetch(
        'https://armn.takt.city/items/survey_analytics', {
            method: 'POST',
            headers: new Headers({'Authorization':  "Bearer Rd1ri8Zu4JSTlkgjJ7SWSpFPEQ", "Content-Type": "application/json"}),
            body: JSON.stringify( { 
                status: "published",
                age: selectedAge.value,
                gender: selectedGender.value,
                answers: {create:answers.value, delete:[] , update:[]}
            }),
    })
    // router.push("/p/current-location")
    // console.log(data)
}

</script>