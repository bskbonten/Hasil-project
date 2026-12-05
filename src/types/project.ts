export type Category = 'Business Website' | 'Personal Website' | 'Web Application' | 'Experimental Projects'
export type Status = 'Completed' | 'In Progress' | 'Concept'

export interface Project {
  id: string
  title: string
  category: Category
  description: string
  thumbnail: string        // path di public/images, kosong = pratinjau otomatis
  technologies: string[]
  liveUrl: string          // kosong = tombol disembunyikan
  githubUrl: string        // kosong = tombol disembunyikan
  featured: boolean
  status: Status
  overview: string
  background: string
  goals: string
  features: string[]
  challenges: string
  solutions: string
  screenshots: string[]
}
