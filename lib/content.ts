import type { Bilingual } from '@/lib/i18n'

export type NavItem = {
  href: string
  label: Bilingual
}

export const navItems: NavItem[] = [
  { href: '/', label: { hi: 'मुख्य पृष्ठ', en: 'Home' } },
  { href: '/about', label: { hi: 'गुरुदेव', en: 'About Gurudev' } },
  { href: '/video', label: { hi: 'वीडियो', en: 'Video' } },
  { href: '/audio', label: { hi: 'ऑडियो', en: 'Audio' } },
  { href: '/podcast', label: { hi: 'पॉडकास्ट', en: 'Podcast' } },
  { href: '/books', label: { hi: 'ग्रंथ', en: 'Books' } },
  { href: '/gallery', label: { hi: 'चित्र दीर्घा', en: 'Gallery' } },
  { href: '/events', label: { hi: 'आयोजन', en: 'Events' } },
  { href: '/donate', label: { hi: 'सहयोग', en: 'Donate' } },
  { href: '/connect', label: { hi: 'संपर्क', en: 'Connect' } },
]

export const site = {
  name: { hi: 'श्रृंगी ऋषि वाणी', en: 'Shringi Rishi Vani' },
  tagline: {
    hi: 'ब्रह्मर्षि कृष्ण दत्त जी महाराज की दिव्य वाणी',
    en: 'The Divine Teachings of Brahmarshi Krishna Dutt Ji Maharaj',
  },
}

export type Discourse = {
  id: string
  title: Bilingual
  description: Bilingual
  duration: string
  date: string
  category: Bilingual
  image: string
}

export const videoPravachans: Discourse[] = [
  {
    id: 'v1',
    title: { hi: 'आत्मा का स्वरूप', en: 'The Nature of the Soul' },
    description: {
      hi: 'आत्मा अजर, अमर और अविनाशी है — इस शाश्वत सत्य पर गुरुदेव का दिव्य प्रवचन।',
      en: "Gurudev's discourse on the eternal truth that the soul is imperishable and immortal.",
    },
    duration: '48:12',
    date: '2023-11-04',
    category: { hi: 'अध्यात्म', en: 'Spirituality' },
    image: '/images/gurudev-discourse.jpg',
  },
  {
    id: 'v2',
    title: { hi: 'ध्यान की साधना', en: 'The Practice of Meditation' },
    description: {
      hi: 'मन को एकाग्र कर अंतर्मुखी होने की सरल विधि का सजीव मार्गदर्शन।',
      en: 'A living guide to turning inward and steadying the mind through meditation.',
    },
    duration: '1:02:35',
    date: '2023-09-18',
    category: { hi: 'साधना', en: 'Sadhana' },
    image: '/images/gurudev-meditation.jpeg',
  },
  {
    id: 'v3',
    title: { hi: 'गुरु की महिमा', en: 'The Glory of the Guru' },
    description: {
      hi: 'गुरु-शिष्य परंपरा और गुरुकृपा के महत्व पर हृदयस्पर्शी वाणी।',
      en: 'A heartfelt discourse on the guru-disciple tradition and the grace of the guru.',
    },
    duration: '39:50',
    date: '2023-07-22',
    category: { hi: 'भक्ति', en: 'Devotion' },
    image: '/images/gurudev-outdoor.jpg',
  },
  {
    id: 'v4',
    title: { hi: 'जीवन में धर्म', en: 'Dharma in Daily Life' },
    description: {
      hi: 'सांसारिक जीवन में रहते हुए धर्म का पालन कैसे करें — व्यावहारिक उपदेश।',
      en: 'Practical teachings on upholding dharma while living amid worldly duties.',
    },
    duration: '55:08',
    date: '2023-05-30',
    category: { hi: 'धर्म', en: 'Dharma' },
    image: '/images/guru-seated.jpeg',
  },
  {
    id: 'v5',
    title: { hi: 'भक्ति और समर्पण', en: 'Devotion and Surrender' },
    description: {
      hi: 'पूर्ण समर्पण से परमात्मा की प्राप्ति के मार्ग का वर्णन।',
      en: 'The path to the Divine through complete surrender and unwavering devotion.',
    },
    duration: '44:19',
    date: '2023-03-11',
    category: { hi: 'भक्ति', en: 'Devotion' },
    image: '/images/gurudev-portrait.jpg',
  },
  {
    id: 'v6',
    title: { hi: 'सत्य की खोज', en: 'The Search for Truth' },
    description: {
      hi: 'जीवन का परम लक्ष्य सत्य की अनुभूति है — इस विषय पर गहन विवेचन।',
      en: 'A profound exploration of realizing Truth as the ultimate aim of life.',
    },
    duration: '51:44',
    date: '2022-12-25',
    category: { hi: 'ज्ञान', en: 'Knowledge' },
    image: '/images/brahmachari-krishndatt.jpeg',
  },
]

export const audioPravachans: Discourse[] = [
  {
    id: 'a1',
    title: { hi: 'प्रातः स्मरण', en: 'Morning Remembrance' },
    description: {
      hi: 'प्रातःकाल की मंगल वेला में सुनने योग्य शांतिदायक वाणी।',
      en: 'A peaceful discourse to listen to in the auspicious early morning.',
    },
    duration: '22:10',
    date: '2023-10-02',
    category: { hi: 'सत्संग', en: 'Satsang' },
    image: '/images/gurudev-meditation.jpeg',
  },
  {
    id: 'a2',
    title: { hi: 'मन की शांति', en: 'Peace of Mind' },
    description: {
      hi: 'अशांत मन को शांत करने के सरल उपाय पर अमृतमयी वाणी।',
      en: 'Nectar-like words on simple ways to calm a restless mind.',
    },
    duration: '34:27',
    date: '2023-08-14',
    category: { hi: 'साधना', en: 'Sadhana' },
    image: '/images/gurudev-outdoor.jpg',
  },
  {
    id: 'a3',
    title: { hi: 'कर्म का सिद्धांत', en: 'The Law of Karma' },
    description: {
      hi: 'कर्म, फल और निष्काम भाव का सूक्ष्म विवेचन।',
      en: 'A subtle exposition on action, its fruits, and desireless service.',
    },
    duration: '41:03',
    date: '2023-06-09',
    category: { hi: 'ज्ञान', en: 'Knowledge' },
    image: '/images/guru-seated.jpeg',
  },
  {
    id: 'a4',
    title: { hi: 'गुरु वंदना', en: 'Salutation to the Guru' },
    description: {
      hi: 'गुरुचरणों में समर्पित भावपूर्ण वंदना एवं उपदेश।',
      en: 'A devotional salutation and teaching offered at the feet of the guru.',
    },
    duration: '18:52',
    date: '2023-04-21',
    category: { hi: 'भक्ति', en: 'Devotion' },
    image: '/images/gurudev-portrait.jpg',
  },
]

export type PodcastEpisode = {
  id: string
  number: number
  title: Bilingual
  description: Bilingual
  duration: string
  date: string
}

export const podcastEpisodes: PodcastEpisode[] = [
  {
    id: 'p1',
    number: 12,
    title: { hi: 'श्रद्धा और विश्वास', en: 'Faith and Trust' },
    description: {
      hi: 'श्रद्धा जीवन का आधार है — इस सप्ताह की चर्चा में गुरुवाणी के अंश।',
      en: 'Faith is the foundation of life — excerpts of the teachings in this week’s episode.',
    },
    duration: '28:40',
    date: '2024-01-07',
  },
  {
    id: 'p2',
    number: 11,
    title: { hi: 'अहंकार का त्याग', en: 'Letting Go of the Ego' },
    description: {
      hi: 'अहंकार ही बंधन का मूल है — इसके त्याग का मार्ग।',
      en: 'The ego is the root of bondage — the path to releasing it.',
    },
    duration: '31:15',
    date: '2023-12-31',
  },
  {
    id: 'p3',
    number: 10,
    title: { hi: 'सेवा का महत्व', en: 'The Value of Selfless Service' },
    description: {
      hi: 'निःस्वार्थ सेवा से हृदय की शुद्धि कैसे होती है।',
      en: 'How selfless service purifies the heart.',
    },
    duration: '26:03',
    date: '2023-12-24',
  },
  {
    id: 'p4',
    number: 9,
    title: { hi: 'भय से मुक्ति', en: 'Freedom from Fear' },
    description: {
      hi: 'आत्मज्ञान से भय का नाश — प्रेरक चर्चा।',
      en: 'The destruction of fear through self-knowledge — an inspiring conversation.',
    },
    duration: '33:48',
    date: '2023-12-17',
  },
]

export type Book = {
  id: string
  title: Bilingual
  description: Bilingual
  price: number
  pages: number
  language: Bilingual
  cover: string
}

export const books: Book[] = [
  {
    id: 'b1',
    title: { hi: 'श्रृंगी ऋषि वाणी – भाग १', en: 'Shringi Rishi Vani – Vol. 1' },
    description: {
      hi: 'गुरुदेव के प्रवचनों का संकलित प्रथम खंड, आत्मज्ञान के मूल सूत्रों सहित।',
      en: "The first collected volume of Gurudev's discourses on the essence of self-knowledge.",
    },
    price: 250,
    pages: 320,
    language: { hi: 'हिन्दी', en: 'Hindi' },
    cover: '/images/gurudev-portrait.jpg',
  },
  {
    id: 'b2',
    title: { hi: 'ध्यान साधना दर्पण', en: 'Mirror of Meditation' },
    description: {
      hi: 'ध्यान की व्यावहारिक विधियों एवं अनुभवों का सरल मार्गदर्शक।',
      en: 'A simple guide to the practical methods and experiences of meditation.',
    },
    price: 180,
    pages: 210,
    language: { hi: 'हिन्दी', en: 'Hindi' },
    cover: '/images/gurudev-meditation.jpeg',
  },
  {
    id: 'b3',
    title: { hi: 'गुरु गीता भाष्य', en: 'Commentary on the Guru Gita' },
    description: {
      hi: 'गुरु गीता के श्लोकों पर गुरुदेव द्वारा प्रदत्त गूढ़ भाष्य।',
      en: 'A profound commentary on the verses of the Guru Gita.',
    },
    price: 320,
    pages: 412,
    language: { hi: 'संस्कृत / हिन्दी', en: 'Sanskrit / Hindi' },
    cover: '/images/brahmachari-krishndatt.jpeg',
  },
  {
    id: 'b4',
    title: { hi: 'जीवन के सूत्र', en: 'Sutras for Living' },
    description: {
      hi: 'दैनिक जीवन में धर्म एवं शांति के लिए संक्षिप्त सूत्रों का संग्रह।',
      en: 'A collection of concise sutras for dharma and peace in daily life.',
    },
    price: 150,
    pages: 168,
    language: { hi: 'हिन्दी', en: 'Hindi' },
    cover: '/images/guru-seated.jpeg',
  },
]

export type EventItem = {
  id: string
  title: Bilingual
  date: string
  time: string
  location: Bilingual
  description: Bilingual
  upcoming: boolean
}

export const events: EventItem[] = [
  {
    id: 'e1',
    title: { hi: 'गुरु पूर्णिमा महोत्सव', en: 'Guru Purnima Mahotsav' },
    date: '2024-07-21',
    time: '6:00 AM – 8:00 PM',
    location: { hi: 'मुख्य आश्रम, हरिद्वार', en: 'Main Ashram, Haridwar' },
    description: {
      hi: 'गुरुदेव के चरणों में समर्पित वार्षिक गुरु पूर्णिमा महोत्सव, भजन एवं प्रसाद सहित।',
      en: 'The annual Guru Purnima celebration with bhajans, discourse, and prasad.',
    },
    upcoming: true,
  },
  {
    id: 'e2',
    title: { hi: 'साप्ताहिक सत्संग', en: 'Weekly Satsang' },
    date: '2024-06-16',
    time: '5:00 PM – 7:00 PM',
    location: { hi: 'सत्संग भवन, दिल्ली', en: 'Satsang Hall, Delhi' },
    description: {
      hi: 'प्रत्येक रविवार आयोजित होने वाला सामूहिक सत्संग एवं ध्यान।',
      en: 'A collective satsang and meditation held every Sunday.',
    },
    upcoming: true,
  },
  {
    id: 'e3',
    title: { hi: 'ध्यान शिविर', en: 'Meditation Retreat' },
    date: '2024-03-10',
    time: '3 Days',
    location: { hi: 'ऋषिकेश', en: 'Rishikesh' },
    description: {
      hi: 'तीन दिवसीय आवासीय ध्यान शिविर, अनुभवी साधकों के मार्गदर्शन में।',
      en: 'A three-day residential meditation retreat guided by senior practitioners.',
    },
    upcoming: false,
  },
]

export const teachings: Bilingual[] = [
  {
    hi: 'हे मानव! तू यत्न कर, तत्पर मन से ध्यान कर, तेरा सौभाग्य अखण्ड हो।',
    en: 'O seeker! Strive on, meditate with an eager heart, and may your fortune be unbroken.',
  },
  {
    hi: 'आत्मा अजर है, अमर है, अविनाशी है — यही परम सत्य है।',
    en: 'The soul is unborn, immortal and imperishable — this is the ultimate truth.',
  },
  {
    hi: 'गुरु की कृपा से ही अंतर का अंधकार मिटता है।',
    en: 'Only by the grace of the guru does the inner darkness dissolve.',
  },
]
