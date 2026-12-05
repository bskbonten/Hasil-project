// Info pribadi dan tautan. Kosongkan string agar tombol terkait otomatis disembunyikan.
export const site = {
  name: 'Muhammad Fahrimaulana',
  brand: 'Fahri.M',
  location: 'Wonosobo, Indonesia',
  email: 'fm2323191@gmail.com',
  whatsapp: '6283871195995', // format wa.me: kode negara, tanpa 0 di depan
  github: 'https://github.com/bskbonten',
  instagram: 'https://www.instagram.com/falix_ctrl/',
  linkedin: 'https://www.linkedin.com/in/fahri-m/',
}
export const waUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Fahri, I saw your project showcase.')}` : ''
export const mailUrl = site.email ? `mailto:${site.email}` : ''
