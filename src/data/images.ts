import { unsplash } from '@/lib/image'
import type { ImageRef } from '@/types/invitation'

/**
 * Stand-in photography, offered in the builder so a couple can see the shape
 * of their invitation before their own photographs come back from the shoot.
 * Every description is written from the photograph itself.
 */
export const PHOTO_LIBRARY = {
  goldenBouquet: {
    url: unsplash('1519741497674-611481863552'),
    alt: {
      en: 'A couple standing close together in low golden light, the bride holding a bouquet',
      ar: 'عروسان متقاربان في ضوء ذهبي خافت، والعروس تحمل باقة',
    },
  },
  balloons: {
    url: unsplash('1511285560929-80b456fea0bc'),
    alt: {
      en: 'A couple releasing white balloons at an outdoor ceremony as guests watch',
      ar: 'عروسان يطلقان بالونات بيضاء في حفل في الهواء الطلق بينما يتابع الضيوف',
    },
  },
  rings: {
    url: unsplash('1465495976277-4387d4b0b4c6'),
    alt: {
      en: 'Two hands wearing wedding rings resting on a bouquet of peach roses',
      ar: 'يدان تحملان خاتمي الزواج فوق باقة من الورد الخوخي',
    },
  },
  desertRoad: {
    url: unsplash('1478146896981-b80fe463b330'),
    alt: {
      en: 'A woman in a long white floral dress standing on an open road below dry hills',
      ar: 'امرأة بفستان أبيض طويل مزهّر تقف على طريق مفتوح تحت تلال جافة',
    },
  },
  heldHands: {
    url: unsplash('1520854221256-17451cc331bf'),
    alt: {
      en: 'A bride and groom holding hands on a sunlit lawn, their shadows behind them',
      ar: 'عروسان يتشابكان بالأيدي على مرج مشمس، وظلّاهما خلفهما',
    },
  },
  twoChairs: {
    url: unsplash('1522673607200-164d1b6ce486'),
    alt: {
      en: 'Two chairs dressed with flowers, side by side on a lawn beside water',
      ar: 'كرسيان مزيّنان بالورد، جنباً إلى جنب على مرج بجوار الماء',
    },
  },
  autumnLake: {
    url: unsplash('1591604466107-ec97de577aff'),
    alt: {
      en: 'A couple standing together beside a lake in autumn, the bride holding orange flowers',
      ar: 'عروسان يقفان معاً بجانب بحيرة في الخريف، والعروس تحمل زهوراً برتقالية',
    },
  },
  petals: {
    url: unsplash('1583939003579-730e3918a45a'),
    alt: {
      en: 'A couple kissing as petals fall around them, surrounded by friends in blue',
      ar: 'عروسان يتبادلان قبلة وبتلات الورد تتساقط حولهما، ويحيط بهما الأصدقاء بالأزرق',
    },
  },
  palms: {
    url: unsplash('1606216794074-735e91aa2c92'),
    alt: {
      en: 'A couple walking together beneath a tall palm tree at dusk',
      ar: 'عروسان يمشيان معاً تحت نخلة عالية عند الغروب',
    },
  },
  sign: {
    url: unsplash('1507504031003-b417219a0fde'),
    alt: {
      en: 'A wooden sign reading Mr and Mrs, hung among pale spring branches',
      ar: 'لافتة خشبية كُتب عليها العريس والعروس، معلّقة بين أغصان الربيع',
    },
  },
  longTable: {
    url: unsplash('1519225421980-715cb0215aed'),
    alt: {
      en: 'A long banquet table laid with pale blue napkins and jars of wildflowers',
      ar: 'مائدة طويلة مرتّبة بمناديل زرقاء فاتحة وأوانٍ من الزهور البرّية',
    },
  },
  aisle: {
    url: unsplash('1469371670807-013ccf25f16a'),
    alt: {
      en: 'An outdoor aisle lined with gold chairs and tall pink and white floral urns',
      ar: 'ممرّ خارجي تصطفّ على جانبيه كراسٍ ذهبية وأوانٍ عالية من الورد الوردي والأبيض',
    },
  },
  marquee: {
    url: unsplash('1464366400600-7168b8af9bc3'),
    alt: {
      en: 'A reception marquee with blue and white tables set for dinner',
      ar: 'خيمة استقبال بموائد زرقاء وبيضاء مجهّزة للعشاء',
    },
  },
  veilField: {
    url: unsplash('1546032996-6dfacbacbf3f'),
    alt: {
      en: 'A couple embracing beneath a long veil in a wheat field at sunset',
      ar: 'عروسان يتعانقان تحت طرحة طويلة في حقل قمح عند الغروب',
    },
  },
  toast: {
    url: unsplash('1519671482749-fd09be7ccebf'),
    alt: {
      en: 'Friends raising glasses of wine together in a toast',
      ar: 'أصدقاء يرفعون كؤوسهم معاً في نخب',
    },
  },
  centrepiece: {
    url: unsplash('1525772764200-be829a350797'),
    alt: {
      en: 'A table centrepiece of peach roses beside tall lit candles and a place card',
      ar: 'زينة مائدة من الورد الخوخي بجوار شموع طويلة مضاءة وبطاقة اسم',
    },
  },
  camper: {
    url: unsplash('1509610973147-232dfea52a97'),
    alt: {
      en: 'A couple standing beside a white vintage camper van with hills behind them',
      ar: 'عروسان يقفان بجوار عربة بيضاء قديمة والتلال خلفهما',
    },
  },
  ringsOnRoses: {
    url: unsplash('1515934751635-c81c6bc9a2d8'),
    alt: {
      en: 'Two wedding rings resting on soft pink roses',
      ar: 'خاتما زواج موضوعان على ورد وردي ناعم',
    },
  },
  chandeliers: {
    url: unsplash('1502635385003-ee1e6a1a742d'),
    alt: {
      en: 'Candlelit tables and glassware under chandeliers in a white marquee',
      ar: 'موائد مضاءة بالشموع وكؤوس زجاجية تحت الثريات في خيمة بيضاء',
    },
  },
  bouquetClose: {
    url: unsplash('1550005809-91ad75fb315f'),
    alt: {
      en: 'A bride holding a bouquet of peach roses and eucalyptus, the groom beside her',
      ar: 'عروس تحمل باقة من الورد الخوخي والأوكالبتوس، والعريس بجوارها',
    },
  },
} satisfies Record<string, ImageRef>

export type PhotoKey = keyof typeof PHOTO_LIBRARY

export const PHOTO_KEYS = Object.keys(PHOTO_LIBRARY) as PhotoKey[]

export const PHOTO_LIST: readonly ImageRef[] = PHOTO_KEYS.map(
  (key) => PHOTO_LIBRARY[key],
)
