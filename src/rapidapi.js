import axios from 'axios'

const fragranceAPI = axios.create({
  baseURL: 'https://fragrancefinder-api.p.rapidapi.com',
  headers: {
    'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
    'x-rapidapi-host': 'fragrancefinder-api.p.rapidapi.com'
  }
})

export const searchPerfumes = async (query) => {
  const res = await fragranceAPI.get(`/perfumes/search`, {
    params: { query }
  })
  return res.data
}
