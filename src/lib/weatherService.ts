// Define a estrutura básica do que você vai receber de volta da API
export interface WeatherResponse {
  coord: { lon: number; lat: number };
  weather: Array<{ id: number; main: string; description: string; icon: string }>;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  name: string;
  sys: { country: string };
  // Existem outros campos, mas estes são os mais usados
}

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY; 
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

/**
 * Busca os dados meteorológicos atuais para uma determinada cidade.
 * @param city O nome da cidade (Ex: "London", "São Paulo").
 * @returns Os dados do clima tipados como WeatherResponse.
 */
export async function getCurrentWeatherByCity(city: string): Promise<WeatherResponse> {
  if (!API_KEY) {
    throw new Error("VITE_OPENWEATHER_API_KEY não está configurada no .env. Sem chave, sem clima!");
  }

  // Monta a URL: 'units=metric' para Celsius, 'lang=pt' para português (descrições)
  const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=pt`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      // Tenta ler a mensagem de erro da API
      const errorData = await response.json().catch(() => ({ message: 'Erro desconhecido' }));
      throw new Error(`Falha ao buscar o clima: ${errorData.message} (Status: ${response.status})`);
    }

    const data: WeatherResponse = await response.json();
    return data;
    
  } catch (error) {
    console.error("Erro na OpenWeather API:", error);
    // Relança o erro para ser tratado pelo componente que chamar a função
    throw error;
  }
}