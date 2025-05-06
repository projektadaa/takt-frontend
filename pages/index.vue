
<template>
  <v-container fluid 
    class="climate-screen" 
    :style="{backgroundColor:  ``, backgroundImage: `url('${currentBackground}')`  }"
    @mousemove="resetIdleTimer"
    @keydown="resetIdleTimer"
    @click="resetIdleTimer"
  >
    <div class="climate-content">
      <div class="headline-container">
        <h1 class="headline-primary">
          Aachen's Going <span class="highlight">Climate Neutral.</span>
        </h1>
        <h2 class="headline-secondary">
          Discover How <span class="highlight">You</span> Can Help!
        </h2>
      </div>
      
      <v-btn
        class="start-button px-15"
        color="#1d4e5f"
        size="x-large"
        rounded
        dark
        elevation="3"
        @click="startAction"
      >
        Start
      </v-btn>
    </div>
    
    <div class="weather-widget">
      <div class="date-time">
        <p>{{ formattedDate }}</p>
        <p class="time">{{ currentTime }}</p>
      </div>
      <div class="temperature" v-if="!weatherLoading">
        <p class="temp-value">{{ Math.round(temperature * 10) / 10 }}<span class="temp-unit">°C</span></p>
        <p class="weather-condition">{{ weatherCondition }}</p>
      </div>
      <div class="temperature" v-else>
        <v-progress-circular
          indeterminate
          color="#1d4e5f"
          size="24"
        ></v-progress-circular>
      </div>
    </div>
  </v-container>
</template>

<script>
import bkgKimiko from '~/assets/bkg-kimiko.png'
import bkgCampus from '~/assets/bkg-campus.png'
import bkgFinal from '~/assets/bkg-final.png'

export default {
  name: 'Index',
  data() {
    return {
      // Background images array
      backgrounds: [ bkgKimiko, bkgCampus, bkgFinal],
      currentBackgroundIndex: 0,
      idleTimeout: null,
      idleThreshold: 10000, // 10 seconds of inactivity before changing background
      temperature: 0,
      weatherCondition: '',
      weatherLoading: true,
      date: new Date('2025-04-01'),
      currentTime: '13:00',
      apiKey:"4ca07ffbd102b2334edb2aea0d647971",
      city: 'Aachen',
      country: 'DE',
      date: new Date(),
      currentTime: '',
      weatherRefreshInterval: null
    }
  },
  computed: {
    currentBackground() {
      return this.backgrounds[this.currentBackgroundIndex];
    },
    formattedDate() {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const day = days[this.date.getDay()];
      const dateNum = this.date.getDate().toString().padStart(2, '0');
      const month = (this.date.getMonth() + 1).toString().padStart(2, '0');
      const year = this.date.getFullYear();
      
      return `${day}, ${dateNum}.${month}.${year}`;
    }
  },
  methods: {
    startAction() {
      // Handle the start button action
      this.$router.push("/p/current-location")
      // Add your navigation or action code here
    },
    resetIdleTimer() {
      // Clear existing timeout
      clearTimeout(this.idleTimeout);
      
      // Set new timeout
      this.idleTimeout = setTimeout(this.changeBackground, this.idleThreshold);
    },
    changeBackground() {
      // Move to the next background
      this.currentBackgroundIndex = (this.currentBackgroundIndex + 1) % this.backgrounds.length;
      
      // Continue the cycle
      this.resetIdleTimer();
    },
    updateTime() {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      this.currentTime = `${hours}:${minutes}`;
    },
    async fetchWeather() {
      this.weatherLoading = true;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${this.city},${this.country}&units=metric&APPID=${this.apiKey}`;
      
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();
        this.temperature = data.main.temp;
        this.weatherCondition = data.weather[0].description;
        this.weatherLoading = false;
      } catch (error) {
        console.error('Error fetching weather data:', error);
        this.weatherCondition = 'Weather data unavailable';
        this.temperature = '--';
        this.weatherLoading = false;
      }
    },
    startWeatherRefresh() {
      // Update weather initially
      this.fetchWeather();
      
      // Then update every 30 minutes (weather doesn't change that frequently)
      this.weatherRefreshInterval = setInterval(this.fetchWeather, 60 * 60 * 1000);
    }
  },
  mounted() {
    // Start the idle timer when component is mounted
    this.resetIdleTimer();
    
    // Update time every minute
    setInterval(this.updateTime, 60000);
    this.updateTime(); // Initial update

    this.startWeatherRefresh();

  },
  beforeDestroy() {
    // Clean up timeout when component is destroyed
    clearTimeout(this.idleTimeout);
  }
}
</script>

<style scoped>
.climate-screen {
  min-width: 100vw;
  height: 100vh;
  background-size: cover;
  background-position: center;
  position: relative;
  transition: background-image 1.5s ease-in-out;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 5% 8%;
  color: #1d4e5f;
  overflow: hidden;

}

.climate-content {
  z-index: 2;
}

.headline-container {
  margin-bottom: 2rem;
}

.headline-primary {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 0.5rem;
}

.headline-secondary {
  font-size: 2.5rem;
  font-weight: 500;
  line-height: 1.2;
}

.highlight {
  color: #1d4e5f;
  font-weight: 700;
}

.start-button {
  font-size: 1.5rem;
  text-transform: none;
  letter-spacing: 0.5px;
}

.weather-widget {
  position: absolute;
  top: 5%;
  right: 5%;
  background-color: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  color: #1d4e5f;
}

.date-time {
  text-align: right;
  margin-bottom: 0.5rem;
}

.time {
  font-size: 2rem;
  font-weight: 700;
}

.temperature {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.temp-value {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
  margin: 0;
}

.temp-unit {
  font-size: 1.5rem;
  vertical-align: top;
}

.weather-condition {
  font-size: 0.9rem;
  margin: 0;
}

/* For optimized performance on different screen sizes */
@media (max-width: 768px) {
  .headline-primary {
    font-size: 2.5rem;
  }
  
  .headline-secondary {
    font-size: 2rem;
  }
  
  .start-button {
    font-size: 1.2rem;
  }
  
  .weather-widget {
    padding: 0.75rem;
  }
  
  .time {
    font-size: 1.5rem;
  }
  
  .temp-value {
    font-size: 2.5rem;
  }
}
</style>
