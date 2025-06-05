// stores/panelStore.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

export const usePanelStore = defineStore('panel', () => {
  const route = useRoute()
  const { locale } = useI18n()
  
  const loading = ref(false)
  const panel = ref({
    title: "", 
    projects: [], 
    games: [], 
    participate: [],
    questions: [], 
    translations: []
  })
  const pages = ref({ 
    aboutUs: { },
    aboutCampus: {},
    home: {},
    kimikoFestival: {title:""},
    kimikoLocations: [],
    protoSite: {},
    takePart: {}
  })
  const aboutUs = computed(() => { 
    const lang = {
      our_purpose_image: pages.value.aboutUs.our_purpose_image,
      read_more_qrcode: pages.value.aboutUs.read_more_qrcode,
      ...pages.value.aboutUs.translations?.find((el) => el.languages_code === locale.value)
    }

    return lang
  })
  const aboutCampus = computed(() => { 
    const lang = { 
      yesterday_image: pages.value.aboutCampus.yesterday_image,
      today_image: pages.value.aboutCampus.today_image,
      tomorrow_image: pages.value.aboutCampus.tomorrow_image,
      ...pages.value.aboutCampus.translations?.find((el) => el.languages_code === locale.value)
    }
    return lang
  })
  const home = computed(() => { 
    const lang = pages.value.home.translations?.find((el) => el.languages_code === locale.value)
    return lang
  })
  const kimikoFestival = computed(() => { 
    const { locale } = useI18n()
    const lang = pages.value.kimikoFestival.translations?.find((el) => el.languages_code === locale.value)
    return lang
  })
  const protoSite = computed(() => { 
    const lang = pages.value.protoSite.translations?.find((el) => el.languages_code === locale.value)
    return lang
  })
  const takePart = computed(() => { 
    const lang = pages.value.takePart.translations?.find((el) => el.languages_code === locale.value)
    return lang
  })

  const description = computed(() => { 
    window.console.log(locale.value)
  
    const lang = panel.value.translations?.find((el) => el.languages_code === locale.value)
    return lang?.description
  })

  const games = computed(() => { 
    const games = panel.value.games.map((el) => {
      let columns = el.games_id.columns.map(c => { 
        return {...c.translations.find(a => a.languages_code === locale.value)}
      })
      return { 
        ...el.games_id.translations.find(e => e.languages_code === locale.value), 
        columns 
      }
    })
    return games
  })

  const kimikoLocations = computed(() => { 
    const kimikoLocations = pages.value.kimikoLocations.map((el) => {
      return{ color:el.color, position:el.position, ...el.translations.find(e => locale.value.indexOf(e.languages_code) > -1) }
    })
    console.log(kimikoLocations)
    return kimikoLocations
  })

  const projects = computed(() => { 
    const projects = panel.value.projects.map((el) => {
      return { ...el.projects_id.translations.find(e => locale.value.indexOf(e.languages_code) > -1), 
        image: el.projects_id.image, 
        qrcode: el.projects_id.qrcode
      }
    })
    return projects
  })

  const participate = computed(() => { 
    const participate = panel.value.participate.map((el) => {
      return { 
        ...el.participate_id.translations.find(e => e.languages_code === locale.value), 
        image: el.participate_id.image, 
        qrcode: el.participate_id.qrcode
      }
    })
    return participate
  })

  const questions = computed(() => { 
    const questions = panel.value.questions.map((el) => { 
      return { 
        ...el.questions_id.translations.find(e => e.languages_code === locale.value), 
        answers: el.questions_id.answers.map(a => { 
          return {...a.translations.find(t => t.languages_code === locale.value)}
        })
      }
    })
    return questions
  })

  const loadLocation = async () => {
    loading.value = true
    let url = route.params.id ? route.params.id : "current-location"
    let fields = "*,translations.*,"
    fields += "projects.projects_id.*,projects.projects_id.translations.*,"
    fields += "participate.participate_id.*,participate.participate_id.translations.*,"
    fields += "questions.questions_id.*,questions.questions_id.translations.*,questions.questions_id.answers.*,questions.questions_id.answers.translations.*,"
    fields += "games.games_id.*,games.games_id.translations.*,games.games_id.columns.*,games.games_id.columns.translations.*"
    
    try {
      const { data } = await $fetch(
        'https://armn.takt.city/items/locations?fields='+ fields +'&filter[url][_eq]='+ url,
        {
          headers: new Headers({'Authorization': "Bearer j04rZ3-gVM-SyJlK-iAE1MH5HDbovh1u"})
        }
      )
      // loadPages()
      loadAboutUs()
      loadAboutCampus()
      loadProtoSite()
      loadHome()
      loadTakePart()
      loadKimikoLocations()
      loadKimikoFestival()
      if (data[0]) panel.value = data[0]
    } catch (error) {
      console.error('Error loading location data:', error)
    } finally {
      setTimeout(() => { loading.value = false }, 3000)
    }
  }
  const loadAboutCampus = async () => {
    try {
      const { data } = await $fetch(
        'https://armn.takt.city/items/about_campus?fields=*,translations.*',
        {
          headers: new Headers({'Authorization': "Bearer j04rZ3-gVM-SyJlK-iAE1MH5HDbovh1u"})
        })
        console.log(data)
        pages.value.aboutCampus = data
      }
    catch (error) {
      console.error('Error loading location data:', error)
    } 
  }
  const loadAboutUs = async () => {
  try {
    const { data } = await $fetch(
      'https://armn.takt.city/items/about_us?fields=*,translations.*',
      {
        headers: new Headers({'Authorization': "Bearer j04rZ3-gVM-SyJlK-iAE1MH5HDbovh1u"})
      })
    console.log(data)
    pages.value.aboutUs = data
  } catch (error) {
    console.error('Error loading about us data:', error)
  }
}

const loadHome = async () => {
  try {
    const { data } = await $fetch(
      'https://armn.takt.city/items/home?fields=*,translations.*',
      {
        headers: new Headers({'Authorization': "Bearer j04rZ3-gVM-SyJlK-iAE1MH5HDbovh1u"})
      })
    console.log(data)
    pages.value.home = data
  } catch (error) {
    console.error('Error loading home data:', error)
  }
}

const loadKimikoFestival = async () => {
  try {
    const { data } = await $fetch(
      'https://armn.takt.city/items/kimiko_festival?fields=*,translations.*',
      {
        headers: new Headers({'Authorization': "Bearer j04rZ3-gVM-SyJlK-iAE1MH5HDbovh1u"})
      })
    console.log(data)
    pages.value.kimikoFestival = data
  } catch (error) {
    console.error('Error loading kimiko festival data:', error)
  }
}
const loadKimikoLocations = async () => {
  try {
    const { data } = await $fetch(
      'https://armn.takt.city/items/kimiko_locations?filter[status][_eq]=published&fields=*,translations.*',
      {
        headers: new Headers({'Authorization': "Bearer j04rZ3-gVM-SyJlK-iAE1MH5HDbovh1u"})
      })
    pages.value.kimikoLocations = data
    console.log(pages.value.kimikoLocations)

  } catch (error) {
    console.error('Error loading kimiko festival data:', error)
  }
}

const loadProtoSite = async () => {
  try {
    const { data } = await $fetch(
      'https://armn.takt.city/items/proto_site?fields=*,translations.*',
      {
        headers: new Headers({'Authorization': "Bearer j04rZ3-gVM-SyJlK-iAE1MH5HDbovh1u"})
      })
    console.log(data)
    pages.value.protoSite = data
  } catch (error) {
    console.error('Error loading proto site data:', error)
  }
}

const loadTakePart = async () => {
  try {
    const { data } = await $fetch(
      'https://armn.takt.city/items/take_part?fields=*,translations.*',
      {
        headers: new Headers({'Authorization': "Bearer j04rZ3-gVM-SyJlK-iAE1MH5HDbovh1u"})
      })
    console.log(data)
    pages.value.takePart = data
  } catch (error) {
    console.error('Error loading take part data:', error)
  }
}
  return {
    loading,
    panel,
    description,
    games,
    projects,
    participate,
    questions,
    aboutUs,
    aboutCampus,
    home,
    kimikoFestival,
    kimikoLocations,
    protoSite,
    takePart,
    loadLocation
  }
})