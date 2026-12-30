import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

/**
 * A tiny, dependency-free i18n layer for the public site. The UI ships in Hindi
 * by default (the ashram's primary audience) with an English toggle; the choice
 * is remembered in localStorage. Only the static UI chrome is translated —
 * CMS-authored content is shown exactly as the admin wrote it.
 */
export type Lang = 'hi' | 'en'

const STORAGE_KEY = 'ashram.lang'

type Entry = { en: string; hi: string }

const strings = {
  // Navigation
  'nav.home': { en: 'Home', hi: 'मुख्य पृष्ठ' },
  'nav.books': { en: 'Books', hi: 'पुस्तकें' },
  'nav.videos': { en: 'Videos', hi: 'वीडियो' },
  'nav.events': { en: 'Events', hi: 'कार्यक्रम' },
  'nav.sadgurus': { en: 'Sadgurus', hi: 'सद्‌गुरु' },
  'nav.gallery': { en: 'Gallery', hi: 'गैलरी' },
  'nav.about': { en: 'About', hi: 'परिचय' },
  'nav.contact': { en: 'Contact', hi: 'संपर्क' },

  // Shared / states
  'common.by': { en: 'by {author}', hi: 'लेखक: {author}' },
  'common.noCover': { en: 'No cover', hi: 'कवर नहीं' },
  'common.page': { en: 'page', hi: 'पृष्ठ' },
  'common.pages': { en: 'pages', hi: 'पृष्ठ' },
  'common.pageAlt': { en: 'Page {n}', hi: 'पृष्ठ {n}' },
  'common.loading': { en: 'Loading…', hi: 'लोड हो रहा है…' },
  'common.error': {
    en: 'Something went wrong. Please try again later.',
    hi: 'कुछ गलत हो गया। कृपया बाद में पुनः प्रयास करें।',
  },
  'common.empty': { en: 'Nothing here yet.', hi: 'अभी यहाँ कुछ नहीं है।' },

  // Form fields
  'form.name': { en: 'Name', hi: 'नाम' },
  'form.email': { en: 'Email', hi: 'ईमेल' },
  'form.phone': { en: 'Phone', hi: 'फ़ोन' },
  'form.message': { en: 'Message', hi: 'संदेश' },

  // Language switch
  'lang.label': { en: 'Language', hi: 'भाषा' },

  // Footer
  'footer.newsletter.title': { en: 'Stay in touch', hi: 'संपर्क में रहें' },
  'footer.newsletter.subtitle': {
    en: 'Subscribe for teachings, books, and event updates.',
    hi: 'प्रवचन, पुस्तकें और कार्यक्रमों की जानकारी के लिए सदस्यता लें।',
  },
  'footer.newsletter.success': { en: 'Thank you for subscribing!', hi: 'सदस्यता के लिए धन्यवाद!' },
  'footer.newsletter.subscribe': { en: 'Subscribe', hi: 'सदस्यता लें' },
  'footer.newsletter.error': {
    en: 'Subscription failed. Please try again.',
    hi: 'सदस्यता विफल रही। कृपया पुनः प्रयास करें।',
  },
  'footer.contact': { en: 'Contact', hi: 'संपर्क' },
  'footer.sendMessage': { en: 'Send us a message →', hi: 'हमें संदेश भेजें →' },
  'footer.rights': { en: 'All rights reserved.', hi: 'सर्वाधिकार सुरक्षित।' },

  // Home
  'home.welcome': { en: 'Welcome to {title}', hi: '{title} में आपका स्वागत है' },
  'home.tagline.default': {
    en: 'Peace, service, and self-realization. Explore our teachings, books, videos, and events.',
    hi: 'शांति, सेवा और आत्म-साक्षात्कार। हमारे प्रवचन, पुस्तकें, वीडियो और कार्यक्रम देखें।',
  },
  'home.cta.sadgurus': { en: 'Meet our Sadgurus', hi: 'हमारे सद्‌गुरु जानें' },
  'home.cta.events': { en: 'Upcoming events', hi: 'आगामी कार्यक्रम' },
  'home.section.events': { en: 'Upcoming events', hi: 'आगामी कार्यक्रम' },
  'home.section.events.link': { en: 'All events', hi: 'सभी कार्यक्रम' },
  'home.section.books': { en: 'From the library', hi: 'पुस्तकालय से' },
  'home.section.books.link': { en: 'All books', hi: 'सभी पुस्तकें' },
  'home.section.sadgurus': { en: 'Our Sadgurus', hi: 'हमारे सद्‌गुरु' },

  // Sadguru carousel (home)
  'sadguru.carousel': { en: 'Sadgurus', hi: 'सद्‌गुरु' },
  'sadguru.prev': { en: 'Previous', hi: 'पिछला' },
  'sadguru.next': { en: 'Next', hi: 'अगला' },
  'sadguru.goTo': { en: 'Show slide {n}', hi: 'स्लाइड {n} दिखाएँ' },

  // Home banner carousel
  'banner.carousel': { en: 'Highlights', hi: 'मुख्य झलकियाँ' },
  'banner.prev': { en: 'Previous slide', hi: 'पिछली स्लाइड' },
  'banner.next': { en: 'Next slide', hi: 'अगली स्लाइड' },
  'banner.goTo': { en: 'Show slide {n}', hi: 'स्लाइड {n} दिखाएँ' },

  // Books
  'books.title': { en: 'Books', hi: 'पुस्तकें' },
  'books.subtitle': {
    en: 'Browse and download books and scriptures.',
    hi: 'पुस्तकें और ग्रंथ पढ़ें और डाउनलोड करें।',
  },
  'books.empty': { en: 'No books published yet.', hi: 'अभी कोई पुस्तक प्रकाशित नहीं हुई है।' },
  'books.readOnline': { en: 'Read online', hi: 'ऑनलाइन पढ़ें' },
  'book.back': { en: '← Back to books', hi: '← पुस्तकों पर वापस' },
  'book.read': { en: 'Read book', hi: 'पुस्तक पढ़ें' },
  'book.readDownload': { en: 'Read / Download', hi: 'पढ़ें / डाउनलोड करें' },
  'book.readSection': { en: 'Read', hi: 'पढ़ें' },
  'book.notFound': { en: 'This book could not be found.', hi: 'यह पुस्तक नहीं मिल सकी।' },
  'book.pagesError': {
    en: 'The pages for this book could not be loaded.',
    hi: 'इस पुस्तक के पृष्ठ लोड नहीं हो सके।',
  },
  'book.pageProgress': { en: 'Page {current} of {total}', hi: 'पृष्ठ {current} / {total}' },

  // Videos
  'videos.title': { en: 'Videos', hi: 'वीडियो' },
  'videos.subtitle': {
    en: 'Watch satsangs, talks, and guided meditations.',
    hi: 'सत्संग, प्रवचन और निर्देशित ध्यान देखें।',
  },
  'videos.empty': { en: 'No videos published yet.', hi: 'अभी कोई वीडियो प्रकाशित नहीं हुआ है।' },
  'videos.watch': { en: 'Watch', hi: 'देखें' },
  'video.back': { en: '← Back to videos', hi: '← वीडियो पर वापस' },
  'video.watchExternal': { en: 'Watch video ↗', hi: 'वीडियो देखें ↗' },
  'video.notFound': { en: 'This video could not be found.', hi: 'यह वीडियो नहीं मिल सका।' },

  // Events
  'events.title': { en: 'Events & Programs', hi: 'कार्यक्रम' },
  'events.subtitle': {
    en: 'Upcoming retreats, workshops, and satsangs. Register to attend.',
    hi: 'आगामी शिविर, कार्यशालाएँ और सत्संग। भाग लेने के लिए पंजीकरण करें।',
  },
  'events.empty': { en: 'No events scheduled yet.', hi: 'अभी कोई कार्यक्रम निर्धारित नहीं है।' },
  'events.upcoming': { en: 'Upcoming', hi: 'आगामी' },
  'events.past': { en: 'Past events', hi: 'पिछले कार्यक्रम' },
  'event.back': { en: '← Back to events', hi: '← कार्यक्रमों पर वापस' },
  'event.when': { en: 'When: ', hi: 'कब: ' },
  'event.where': { en: 'Where: ', hi: 'कहाँ: ' },
  'event.notFound': { en: 'This event could not be found.', hi: 'यह कार्यक्रम नहीं मिल सका।' },
  'event.pastNotice': { en: 'This event has already taken place.', hi: 'यह कार्यक्रम संपन्न हो चुका है।' },
  'event.registrationClosed': {
    en: 'Registration is not open for this event.',
    hi: 'इस कार्यक्रम के लिए पंजीकरण उपलब्ध नहीं है।',
  },
  'event.rsvp.title': { en: 'Register to attend', hi: 'भाग लेने के लिए पंजीकरण करें' },
  'event.rsvp.success.title': { en: 'Thank you for registering!', hi: 'पंजीकरण के लिए धन्यवाद!' },
  'event.rsvp.success.body': {
    en: 'We have received your RSVP and look forward to seeing you.',
    hi: 'हमें आपका पंजीकरण प्राप्त हो गया है। आपसे मिलने की प्रतीक्षा रहेगी।',
  },
  'event.rsvp.error': {
    en: 'Registration failed. Please try again.',
    hi: 'पंजीकरण विफल रहा। कृपया पुनः प्रयास करें।',
  },
  'event.rsvp.guests': { en: 'Guests', hi: 'अतिथि' },
  'event.rsvp.message': { en: 'Message (optional)', hi: 'संदेश (वैकल्पिक)' },
  'event.rsvp.submitting': { en: 'Submitting…', hi: 'भेजा जा रहा है…' },
  'event.rsvp.submit': { en: 'Register', hi: 'पंजीकरण करें' },

  // Sadgurus (public listing page)
  'sadgurus.title': { en: 'Sadgurus', hi: 'सद्‌गुरु' },
  'sadgurus.subtitle': {
    en: 'The realized masters of our lineage.',
    hi: 'हमारी परंपरा के सिद्ध गुरुजन।',
  },
  'sadgurus.empty': { en: 'No sadgurus published yet.', hi: 'अभी कोई सद्‌गुरु प्रकाशित नहीं हुए हैं।' },

  // Gallery
  'gallery.title': { en: 'Gallery', hi: 'गैलरी' },
  'gallery.subtitle': {
    en: 'Photos from the ashram and its events.',
    hi: 'आश्रम और उसके कार्यक्रमों की तस्वीरें।',
  },
  'gallery.empty': { en: 'No photos published yet.', hi: 'अभी कोई तस्वीर प्रकाशित नहीं हुई है।' },
  'gallery.alt': { en: 'Gallery image', hi: 'गैलरी छवि' },

  // About (default copy; overridden when a CMS "about" page exists)
  'about.title': { en: 'About', hi: 'परिचय' },
  'about.subtitle': {
    en: 'Our lineage, mission, and the path we follow.',
    hi: 'हमारी परंपरा, उद्देश्य और मार्ग।',
  },
  'about.body1': {
    en: 'Our tradition, the grace of the Sadguru, and the path of Satsang.\n\n|| Shri Sadguruve Namah ||\n\nSanatan Dharm Kuti-Varshane (Biuri) is a sacred space dedicated to peace, selfless service (seva), devotion to the Guru, and Naam-Bhajan (remembrance of the Divine Name). Rooted in the humble tradition of the revered saints and Gurus of our path, the Kuti seeks to guide seekers beyond attachment and ego toward true devotion and inner stillness.\n\nWe hold that love for the Guru and remembrance of the Divine Name are the true essence of Sanatan Dharma. Guided by the teachings of our revered Gurus—Shri Shri 108 Shri Swami Namdhani Ji Maharaj "Paramhans" and Shri Shri 1008 Shri Swami Kabir Ji Maharaj Paramhans—our Sadguru regularly shares satsang with seekers, recognizing that satsang alone is the true vessel to cross the ocean of worldly existence.\n\nOur Publications\nKey spiritual texts and collections published by the Kuti to support seekers on the path:\n\t• Sudha-Vani – Teachings on the glory of saints, the purpose of human life, and constant remembrance of the Name.\n\t• Paramarth Gita – A spiritual scripture illuminating higher truth and self-realization.\n\t• Naamdhani Mahima – Reflections on the glory of the Guru and devotion.\n\t• Satsang Sudha-Sagar – A collection of nectar-like discourses from satsang.\n\t• Pativrata Ang Suhag evam Dasandas-Bhajanmala – Verses and hymns centered on steadfast devotion and bhakti.\n\nExplore our Library or join us for an Upcoming Event and satsang. To plan your visit or ask a question, please Contact Us.\n\nAddress: Sanatan Dharm Kuti-Varshane (Biuri), Post: Goin, Thana: Chand, District: Kaimur (Bhabua), Bihar.',
    hi: 'हमारी परंपरा, सद्‌गुरु-कृपा और सत्संग का मार्ग।\n\n।। श्री सद्‌गुरुवे नमः ।।\n\nसनातन धर्म कुटी-वरषाने (बिउरी) शांति, निःस्वार्थ सेवा, गुरु-भक्ति और नाम-भजन को समर्पित एक पावन स्थान है। हमारे पंथ के पूज्य संत-सद्‌गुरुजनों की परंपरा में निहित, इस कुटी का मूल उद्देश्य मानव जीवन को आलस्य, मोह और अहंकार से मुक्त कर, सच्चे मार्ग और भगवत्-प्रेम की ओर अग्रसर करना है।\n\nहम मानते हैं कि गुरु-प्रेम और नाम-भजन ही सनातन धर्म का सच्चा मूल है। इस पावन परंपरा के पूज्य रचयिता श्री श्री 108 श्री स्वामी नामधनी जी महाराज “परमहंस” एवं श्री श्री 1008 श्री स्वामी कबीर जी महाराज परमहंस के उपदेशों के प्रकाश में, हमारे सद्‌गुरु साधकों को नियमित रूप से सत्संग प्रदान करते हैं—क्योंकि जगत् में केवल सत्संग ही भवसागर से पार उतरने की नौका है।\n\nहमारी प्रकाशित पुस्तकें\nसाधकों के मार्गदर्शन हेतु कुटी से प्रकाशित कुछ प्रमुख सनातन धर्मशास्त्र एवं वाणी-संग्रह:\n\t• सुधा-वाणी – संतों की महिमा, मानव जीवन का उद्देश्य और नाम-जप पर प्रेरक संदेश।\n\t• परमार्थगीता – आध्यात्मिक ज्ञान और आत्म-कल्याण का मार्गदर्शक ग्रंथ।\n\t• नामधनी महिमा – गुरु-महिमा और भक्ति-भाव का वर्णन।\n\t• सत्संग सुधा-सागर – सत्संग के अमृत वचनों का संग्रह।\n\t• पतिव्रता अंग सुहाग एवं दासनदास-भजनमाला – भक्ति, समर्पण और भजन-साधना पर आधारित ग्रंथ।\n\nहमारा पुस्तकालय देखें, या किसी आगामी कार्यक्रम एवं सत्संग में हमसे जुड़ें। कुटी आने की योजना बनाने या कोई प्रश्न पूछने के लिए, कृपया संपर्क करें।\n\nपता: सनातन धर्म कुटी-वरषाने (बिउरी), पोस्ट : गोईं, थाना : चाँद, जिला : कैमूर (भभुआ), बिहार।',
  },
  'about.body2.pre': { en: 'Browse our ', hi: 'हमारा ' },
  'about.link.library': { en: 'library', hi: 'पुस्तकालय' },
  'about.body2.mid2': { en: ' or join us at an ', hi: ' देखें, या किसी ' },
  'about.link.event': { en: 'upcoming event', hi: 'आगामी कार्यक्रम' },
  'about.body2.mid3': {
    en: '. To plan a visit or ask a question, please ',
    hi: ' में हमसे जुड़ें। यात्रा की योजना बनाने या कोई प्रश्न पूछने के लिए, कृपया ',
  },
  'about.link.reach': { en: 'reach out', hi: 'संपर्क करें' },
  'about.body2.end': { en: '.', hi: '।' },

  // Contact
  'contact.title': { en: 'Contact', hi: 'संपर्क' },
  'contact.subtitle': {
    en: 'Reach out with questions or to plan a visit.',
    hi: 'प्रश्नों के लिए या यात्रा की योजना बनाने के लिए संपर्क करें।',
  },
  'contact.success.title': { en: 'Message sent', hi: 'संदेश भेज दिया गया' },
  'contact.success.body': {
    en: "Thank you for reaching out. We'll get back to you soon.",
    hi: 'संपर्क करने के लिए धन्यवाद। हम शीघ्र ही आपसे संपर्क करेंगे।',
  },
  'contact.error': {
    en: 'Could not send your message. Please try again.',
    hi: 'आपका संदेश नहीं भेजा जा सका। कृपया पुनः प्रयास करें।',
  },
  'contact.subject': { en: 'Subject (optional)', hi: 'विषय (वैकल्पिक)' },
  'contact.sending': { en: 'Sending…', hi: 'भेजा जा रहा है…' },
  'contact.send': { en: 'Send message', hi: 'संदेश भेजें' },
  'contact.direct.title': { en: 'Reach us directly', hi: 'सीधे संपर्क करें' },
  'contact.label.address': { en: 'Address', hi: 'पता' },

  // 404 / dynamic page
  'page.notFound': { en: 'This page could not be found.', hi: 'यह पृष्ठ नहीं मिल सका।' },
  'notFound.home': { en: 'Return home', hi: 'मुख्य पृष्ठ पर लौटें' },
} satisfies Record<string, Entry>

export type TKey = keyof typeof strings
type Params = Record<string, string | number>

interface I18nContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TKey, params?: Params) => string
  /**
   * Picks the right variant of an admin-authored (CMS) value: the Hindi text
   * when the site is in Hindi and a translation exists, otherwise the English
   * one. Content can therefore be translated gradually without any field
   * rendering blank.
   */
  L: (en?: string | null, hi?: string | null) => string
}

/** Language-agnostic form of {@link I18nContextValue.L}, for use outside React. */
export function localized(lang: Lang, en?: string | null, hi?: string | null): string {
  if (lang === 'hi' && hi != null && hi.trim() !== '') return hi
  return en ?? ''
}

const I18nContext = createContext<I18nContextValue | null>(null)

function readInitialLang(): Lang {
  if (typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'hi') return saved
  }
  return 'hi' // Hindi is the default.
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore storage failures (private mode, etc.) */
    }
  }, [lang])

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      t: (key, params) => {
        let out: string = strings[key][lang]
        if (params) {
          for (const k of Object.keys(params)) {
            out = out.split(`{${k}}`).join(String(params[k]))
          }
        }
        return out
      },
      L: (en, hi) => localized(lang, en, hi),
    }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within an I18nProvider')
  return ctx
}
