/**
 * Facts about the business used in page metadata and structured data.
 * Every value comes from src/config/contact.js or the company portfolio;
 * nothing here is estimated. Keep this the one place a fact is edited.
 */
import { CONTACT } from '../config/contact.js'

export const SITE = {
    url: 'https://ikshvakusolutions.com',
    name: 'Ikshvaku Solutions',
    description:
        'Enterprise AI and custom software engineering: AI automation, data engineering, ERP, CRM, web applications, Shopify and cloud, led end to end by a senior architect.',
    logo: 'https://ikshvakusolutions.com/logo.png',
    image: 'https://ikshvakusolutions.com/og-image.png',
    founded: '2019',
    email: CONTACT.email,
    telephone: '+919307116283',
    address: {
        streetAddress: 'D-214, Gopal Bdg, Opp Corporation Bank, Vasai West',
        addressLocality: 'Vasai West',
        addressRegion: 'Maharashtra',
        postalCode: '401202',
        addressCountry: 'IN',
    },
    // As published on the contact page: Monday to Saturday, 9 AM to 7 PM IST
    openingHours: 'Mo-Sa 09:00-19:00',
    // The areas the business has named as the places it serves. They appear on the
    // contact page and in the structured data; there is deliberately no page per area.
    areas: ['Vasai', 'Virar', 'Nalasopara', 'Palghar', 'Mumbai'],
    areaServed: ['Vasai', 'Virar', 'Nalasopara', 'Palghar', 'Mumbai', 'Maharashtra', 'India'],
}
