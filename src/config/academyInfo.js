/**
 * Central informational metadata for TradeCrest Trading Academy.
 * Update address, timings, or navigation links in one place.
 */
export const academyInfo = {
  name: 'TradeCrest',
  fullName: 'TradeCrest Trading Academy',
  tagline: 'Structured Market Education. Built on Discipline.',
  description:
    'A structured trading academy offering live online classes focused on market fundamentals, technical analysis, price action, and disciplined risk management.',
  location: {
    city: 'Thodupuzha',
    district: 'Idukki',
    state: 'Kerala',
    pinCode: '685608',
    country: 'India',
    shortAddress: 'Thodupuzha, Kerala 685608',
    fullAddress: 'TradeCrest Academy, Thodupuzha, Idukki District, Kerala 685608, India',
    landmark: 'Thodupuzha, Kerala 685608',
  },
  contact: {
    email: 'admissions@tradecrestacademy.in',
    phone: '+91 4862 000 000',
    whatsapp: '914862000000',
    whatsappDefaultMessage:
      'Hi TradeCrest Academy! I would like to know more about your trading courses and upcoming live online batches.',
    officeHours: 'Monday – Saturday, 9:30 AM – 5:30 PM IST',
    marketLabHours: 'Live Market Desk: 9:15 AM – 3:30 PM (NSE Trading Days)',
  },
  mentorCredential: {
    title: 'NISM Certified Mentor',
    certification: 'NISM Equity Derivatives Series VIII',
    registrationNumber: 'NISM-202500202644',
  },
  navigation: [
    { label: 'Home', path: '/', sectionId: 'top' },
    { label: 'Courses', path: '/#courses', sectionId: 'courses' },
    { label: 'Academy', path: '/#academy', sectionId: 'academy' },
    { label: 'Contact', path: '/#contact', sectionId: 'contact' },
  ],
  disclaimer:
    'TradeCrest Trading Academy provides financial market education and analytical training only. We are not a SEBI-registered investment advisor or portfolio manager, and no course constitutes personalized investment advice.',
};
