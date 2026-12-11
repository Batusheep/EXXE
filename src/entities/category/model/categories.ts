import { image01, image02, image03, image04, image05 } from '@/shared/assets'

export const categories = [
  { number: '01', name: 'Уход за лицом', image: image01, link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-sredstva-dlya-litsa.html' },
  { number: '02', name: 'Уход за волосами', image: image02, link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-ukhod-za-volosami.html' },
  { number: '03', name: 'Уход за телом', image: image03, link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-sredstva-dlya-tela.html' },
  { number: '04', name: 'Сыворотки', image: image04, link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-sredstva-dlya-litsa.html' },
]
export const mobileCategories = [
  { name: 'Уход за телом', image: categories[2].image, link: categories[2].link },
  { name: 'Уход за волосами', image: categories[1].image, link: categories[1].link },
  { name: 'EXXE MEN', image: image05, link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-men-kosmetika-dlya-muzhchin.html' },
  { name: 'Уход за лицом', image: categories[0].image, link: categories[0].link },
]
