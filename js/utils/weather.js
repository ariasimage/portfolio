const API_KEY = '6af254087d0244ea86e163520261912';
const API_URL = 'https://api.weatherapi.com/v1/current.json';

// Pinta el widget con los datos que devuelve la API
const renderWeather = (container, data) => {
  const city = data.location.name;
  const temp = Math.round(data.current.temp_c);
  const icon = data.current.condition.icon;
  const condition = data.current.condition.text;

  container.innerHTML = `
    <div class="weather__top">
      <img class="weather__icon" src="https:${icon}" alt="${condition}" />
      <span class="weather__temp">${temp}°C</span>
    </div>
    <span class="weather__city">${city}</span>
  `;
};

const getWeather = () => {
  const weatherContainer = document.querySelector('.weather');
  if (!weatherContainer) return;

  // Obtener la ubicación del usuario con callbacks
  navigator.geolocation.getCurrentPosition(
    // Si el usuario da permiso
    async (position) => {
      try {
        const { latitude, longitude } = position.coords;

        // Petición a la API del tiempo
        const response = await fetch(
          `${API_URL}?key=${API_KEY}&q=${latitude},${longitude}&lang=es`,
        );

        if (!response.ok) {
          throw new Error('Error al obtener el tiempo');
        }

        const data = await response.json();
        renderWeather(weatherContainer, data);
      } catch (error) {
        console.error('Error obteniendo el tiempo:', error);
        weatherContainer.innerHTML = '';
      }
    },
    // Si el usuario no da permiso o falla la ubicación
    (error) => {
      console.error('Error de geolocalización:', error);
      weatherContainer.innerHTML = '';
    },
  );
};

export default getWeather;
