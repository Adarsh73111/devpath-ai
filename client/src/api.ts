import axios from 'axios'

const api = axios.create({ 
  baseURL: 'http://13.201.94.142:3000/api'
})

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const authAPI = {
  signup: (name: string, email: string, password: string) =>
    api.post('/auth/signup', { name, email, password }),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password })
}

export const learnAPI = {
  explain: (topic: string, difficulty: string) =>
    api.post('/learn/topic', { topic, difficulty }),
  quiz: (topic: string) =>
    api.post('/learn/quiz', { topic }),
  suggest: (studiedTopics: string[]) =>
    api.post('/learn/suggest', { studiedTopics }),
  getProgress: () =>
    api.get('/learn/progress')
}

export default api
