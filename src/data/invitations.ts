import { PHOTO_LIBRARY } from './images'
import type { Invitation } from '@/types/invitation'

/**
 * Five finished invitations, one per design. They are the showcase, the
 * example section, and the routes behind every "preview" button — so what a
 * visitor sees on the landing page is the real renderer, not a screenshot.
 */
export const DEMO_INVITATIONS: readonly Invitation[] = [
  {
    slug: 'ahmed-and-sara',
    templateId: 'andalus',
    primaryLanguage: 'en',
    couple: {
      partnerA: { en: 'Ahmed', ar: 'أحمد' },
      partnerB: { en: 'Sara', ar: 'سارة' },
    },
    hosts: {
      en: 'Together with their families',
      ar: 'بمشاركة عائلتيهما',
    },
    message: {
      en: 'are delighted to invite you to celebrate their wedding',
      ar: 'يسعدهما دعوتكم لمشاركتهما فرحة زفافهما',
    },
    story: {
      en: 'We met in a queue for coffee near Tahrir, both late for the same lecture. Ahmed offered to explain what we had missed. Nine years later, he is still explaining, and Sara is still pretending to listen.',
      ar: 'التقينا في طابور قهوة قرب التحرير، وكلانا متأخر عن المحاضرة نفسها. عرض أحمد أن يشرح ما فاتنا. بعد تسع سنوات، ما زال يشرح، وما زالت سارة تتظاهر بالإصغاء.',
    },
    date: '2026-09-25T18:30:00',
    venue: {
      name: { en: 'The Grand Hall', ar: 'القاعة الكبرى' },
      address: {
        en: '12 Al Gezira Street, Zamalek',
        ar: '١٢ شارع الجزيرة، الزمالك',
      },
      city: { en: 'Cairo', ar: 'القاهرة' },
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Zamalek+Cairo',
    },
    dressCode: {
      en: 'Formal — long dresses and dark suits',
      ar: 'رسمي — فساتين طويلة وبدل داكنة',
    },
    cover: PHOTO_LIBRARY.goldenBouquet,
    gallery: [
      PHOTO_LIBRARY.rings,
      PHOTO_LIBRARY.palms,
      PHOTO_LIBRARY.aisle,
      PHOTO_LIBRARY.centrepiece,
      PHOTO_LIBRARY.toast,
      PHOTO_LIBRARY.heldHands,
    ],
    schedule: [
      {
        id: 'zaffa',
        time: '18:30',
        title: { en: 'Zaffa', ar: 'الزفّة' },
        detail: {
          en: 'Meet us at the gate — the drums start on time.',
          ar: 'قابلونا عند البوابة — الطبول تبدأ في موعدها.',
        },
      },
      {
        id: 'ceremony',
        time: '19:15',
        title: { en: 'Ceremony', ar: 'عقد القران' },
        detail: {
          en: 'In the garden courtyard.',
          ar: 'في فناء الحديقة.',
        },
      },
      {
        id: 'dinner',
        time: '20:30',
        title: { en: 'Dinner', ar: 'العشاء' },
        detail: {
          en: 'Seated, in the main hall.',
          ar: 'على الموائد، في القاعة الرئيسية.',
        },
      },
      {
        id: 'dancing',
        time: '22:00',
        title: { en: 'Dancing', ar: 'الرقص' },
        detail: {
          en: 'Until the band gives up.',
          ar: 'حتى تستسلم الفرقة.',
        },
      },
      {
        id: 'farewell',
        time: '00:30',
        title: { en: 'Farewell', ar: 'الوداع' },
      },
    ],
    rsvp: {
      enabled: true,
      deadline: '2026-09-01',
      allowPlusOnes: true,
      maxGuests: 4,
      askMealPreference: true,
      contactPhone: '+20 100 442 8817',
    },
  },

  {
    slug: 'omar-and-layla',
    templateId: 'minimal',
    primaryLanguage: 'en',
    couple: {
      partnerA: { en: 'Omar', ar: 'عمر' },
      partnerB: { en: 'Layla', ar: 'ليلى' },
    },
    hosts: { en: 'With their families', ar: 'مع عائلتيهما' },
    message: {
      en: 'invite you to a quiet afternoon and a long evening',
      ar: 'يدعوانكم إلى ظهيرة هادئة ومساء طويل',
    },
    date: '2026-04-18T16:00:00',
    venue: {
      name: { en: 'The Orangery', ar: 'بيت البرتقال' },
      address: { en: '4 Sarayat Lane, Maadi', ar: '٤ حارة السرايات، المعادي' },
      city: { en: 'Cairo', ar: 'القاهرة' },
    },
    cover: PHOTO_LIBRARY.desertRoad,
    gallery: [
      PHOTO_LIBRARY.ringsOnRoses,
      PHOTO_LIBRARY.longTable,
      PHOTO_LIBRARY.sign,
      PHOTO_LIBRARY.twoChairs,
    ],
    schedule: [
      {
        id: 'arrival',
        time: '16:00',
        title: { en: 'Arrival', ar: 'الوصول' },
      },
      {
        id: 'vows',
        time: '17:00',
        title: { en: 'Vows', ar: 'العهود' },
      },
      {
        id: 'supper',
        time: '19:00',
        title: { en: 'Supper', ar: 'العشاء' },
      },
    ],
    rsvp: {
      enabled: true,
      deadline: '2026-03-20',
      allowPlusOnes: false,
      maxGuests: 2,
      askMealPreference: false,
    },
  },

  {
    slug: 'youssef-and-nour',
    templateId: 'romantic',
    primaryLanguage: 'ar',
    couple: {
      partnerA: { en: 'Youssef', ar: 'يوسف' },
      partnerB: { en: 'Nour', ar: 'نور' },
    },
    hosts: {
      en: 'Together with their families',
      ar: 'بمشاركة عائلتيهما',
    },
    message: {
      en: 'would love you to be there when they say yes',
      ar: 'يتمنّيان وجودكم في اللحظة التي يقولان فيها نعم',
    },
    story: {
      en: 'Nour was photographing the sea at Stanley Bridge. Youssef walked into the frame, apologised, and then stayed.',
      ar: 'كانت نور تصوّر البحر عند كوبري ستانلي. دخل يوسف الكادر، واعتذر، ثم بقي.',
    },
    date: '2026-06-12T19:00:00',
    venue: {
      name: { en: 'Villa Palmyra', ar: 'فيلا تدمر' },
      address: { en: '31 Corniche Road, Stanley', ar: '٣١ طريق الكورنيش، ستانلي' },
      city: { en: 'Alexandria', ar: 'الإسكندرية' },
    },
    dressCode: { en: 'Garden formal', ar: 'رسمي خفيف' },
    cover: PHOTO_LIBRARY.veilField,
    gallery: [
      PHOTO_LIBRARY.autumnLake,
      PHOTO_LIBRARY.bouquetClose,
      PHOTO_LIBRARY.centrepiece,
      PHOTO_LIBRARY.petals,
    ],
    schedule: [
      {
        id: 'reception',
        time: '19:00',
        title: { en: 'Reception', ar: 'الاستقبال' },
      },
      {
        id: 'ceremony',
        time: '20:00',
        title: { en: 'Ceremony', ar: 'العقد' },
      },
      {
        id: 'dinner',
        time: '21:30',
        title: { en: 'Dinner and dancing', ar: 'العشاء والرقص' },
      },
    ],
    rsvp: {
      enabled: true,
      deadline: '2026-05-15',
      allowPlusOnes: true,
      maxGuests: 3,
      askMealPreference: true,
    },
  },

  {
    slug: 'karim-and-dana',
    templateId: 'modern',
    primaryLanguage: 'en',
    couple: {
      partnerA: { en: 'Karim', ar: 'كريم' },
      partnerB: { en: 'Dana', ar: 'دانا' },
    },
    hosts: { en: 'Karim and Dana', ar: 'كريم ودانا' },
    message: {
      en: 'are getting married, and would like you there',
      ar: 'سيتزوّجان، ويريدانكم هناك',
    },
    date: '2026-11-07T17:30:00',
    venue: {
      name: { en: 'Sky Terrace', ar: 'الشرفة العليا' },
      address: { en: 'Level 44, Marina Gate', ar: 'الطابق ٤٤، بوابة المارينا' },
      city: { en: 'Dubai', ar: 'دبي' },
    },
    dressCode: { en: 'Black tie', ar: 'ربطة عنق سوداء' },
    cover: PHOTO_LIBRARY.camper,
    gallery: [
      PHOTO_LIBRARY.toast,
      PHOTO_LIBRARY.chandeliers,
      PHOTO_LIBRARY.heldHands,
      PHOTO_LIBRARY.marquee,
    ],
    schedule: [
      {
        id: 'sunset',
        time: '17:30',
        title: { en: 'Sunset drinks', ar: 'مشروبات الغروب' },
      },
      {
        id: 'ceremony',
        time: '18:45',
        title: { en: 'Ceremony', ar: 'العقد' },
      },
      {
        id: 'dinner',
        time: '20:00',
        title: { en: 'Dinner', ar: 'العشاء' },
      },
      {
        id: 'after',
        time: '23:00',
        title: { en: 'Afterparty', ar: 'السهرة' },
      },
    ],
    rsvp: {
      enabled: true,
      deadline: '2026-10-10',
      allowPlusOnes: true,
      maxGuests: 2,
      askMealPreference: true,
    },
  },

  {
    slug: 'hassan-and-mariam',
    templateId: 'luxe',
    primaryLanguage: 'ar',
    couple: {
      partnerA: { en: 'Hassan', ar: 'حسن' },
      partnerB: { en: 'Mariam', ar: 'مريم' },
    },
    hosts: {
      en: 'The families of Al Rashid and Al Sayed',
      ar: 'عائلتا الراشد والسيّد',
    },
    message: {
      en: 'request the honour of your company at the marriage of their children',
      ar: 'يتشرّفان بدعوتكم لحضور زفاف ولديهما',
    },
    date: '2027-02-19T20:00:00',
    venue: {
      name: { en: 'Al Qasr Ballroom', ar: 'قاعة القصر' },
      address: { en: 'Al Hamra District, Corniche', ar: 'حي الحمراء، الكورنيش' },
      city: { en: 'Jeddah', ar: 'جدة' },
    },
    dressCode: { en: 'Formal', ar: 'رسمي' },
    cover: PHOTO_LIBRARY.petals,
    gallery: [
      PHOTO_LIBRARY.chandeliers,
      PHOTO_LIBRARY.aisle,
      PHOTO_LIBRARY.ringsOnRoses,
      PHOTO_LIBRARY.balloons,
    ],
    schedule: [
      {
        id: 'reception',
        time: '20:00',
        title: { en: 'Reception', ar: 'الاستقبال' },
      },
      {
        id: 'entrance',
        time: '21:30',
        title: { en: 'Entrance', ar: 'الدخلة' },
      },
      {
        id: 'dinner',
        time: '23:00',
        title: { en: 'Dinner', ar: 'العشاء' },
      },
    ],
    rsvp: {
      enabled: true,
      deadline: '2027-01-25',
      allowPlusOnes: false,
      maxGuests: 6,
      askMealPreference: false,
      contactPhone: '+966 55 220 9014',
    },
  },
]

/** The invitation the whole marketing site is built around. */
export const FEATURED_SLUG = 'ahmed-and-sara'

export function findDemoInvitation(slug: string): Invitation | undefined {
  return DEMO_INVITATIONS.find((invitation) => invitation.slug === slug)
}

export function featuredInvitation(): Invitation {
  const invitation = findDemoInvitation(FEATURED_SLUG)
  if (!invitation) throw new Error('The featured invitation is missing.')
  return invitation
}
