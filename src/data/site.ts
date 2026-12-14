import logo from '../assets/images/brand/salt-and-sand-logo.png';
import brandMark from '../assets/images/brand/salt-and-sand-mark.png';
import footerWatermark from '../assets/images/brand/footer-watermark.png';

import homeHero from '../assets/images/home/hero.png';
import homeWordmarkDesktop from '../assets/images/home/home-wordmark-desktop.png';
import homeWordmarkMobile from '../assets/images/home/home-wordmark-mobile.png';
import propertyCare from '../assets/images/home/property-care.png';
import premiumCare from '../assets/images/home/premium-care.png';
import propertyManagement from '../assets/images/home/property-management.png';
import galleryOne from '../assets/images/home/gallery-01.png';
import galleryTwo from '../assets/images/home/gallery-02.png';
import galleryThree from '../assets/images/home/gallery-03.png';

import aboutHero from '../assets/images/about/hero.png';
import noosaResidences from '../assets/images/about/noosa-residences.png';
import coastalHome from '../assets/images/about/coastal-home.png';
import beachTerrace from '../assets/images/about/beach-terrace.png';
import propertyView from '../assets/images/shared/property-view.png';

import servicesHero from '../assets/images/services/hero.png';
import consideredCare from '../assets/images/services/considered-care.png';

import testimonialsHero from '../assets/images/testimonials/hero.png';
import oliviaReviewMobile from '../assets/images/testimonials/olivia-review-mobile.png';

export const media = {
	logo,
	brandMark,
	footerWatermark,
	home: {
		hero: homeHero,
		wordmarkDesktop: homeWordmarkDesktop,
		wordmarkMobile: homeWordmarkMobile,
		propertyCare,
		premiumCare,
		propertyManagement,
		gallery: [galleryOne, galleryTwo, galleryThree],
	},
	about: {
		hero: aboutHero,
		noosaResidences,
		coastalHome,
		beachTerrace,
		propertyView,
	},
	services: {
		hero: servicesHero,
		consideredCare,
	},
	testimonials: {
		hero: testimonialsHero,
		oliviaReviewMobile,
	},
};

export const sitePages = [
	{ label: 'Home', href: '/' },
	{ label: 'Who We Are', href: '/who-we-are' },
	{ label: 'What We Do', href: '/what-we-do' },
	{ label: 'What They Say', href: '/what-they-say' },
	{ label: 'Contact Us', href: '/contact-us' },
] as const;

export const contactInfo = {
	email: 'marion@saltandsand.com.au',
	phone: '0413 605 733',
	phoneHref: '+61413605733',
	hours: 'Mon-Sat : 8:00 AM – 5:00 PM',
};

export const testimonial = {
	heading: ['Trusted Relationships.', 'Exceptional Experiences.'] as const,
	quote:
		'“Choosing Salt & Sand was the best decision I made. Their team is not only skilled but also genuinely cares about their clients’ needs and preferences.”',
	author: 'Olivia W.',
};

export const testimonials = [testimonial, testimonial] as const;

export const services = [
	{
		title: 'Property Caretaking',
		description: 'Continuous, hands-on oversight to protect your residence against coastal weather, salt air, and regular wear while you are away.',
		icon: '/icons/property-caretaking.svg',
	},
	{
		title: 'Housekeeping And Maid Service',
		description: 'Impeccable, detail-driven interior care tailored to your home, ensuring living spaces are maintained to an exceptional standard.',
		icon: 'housekeeping',
	},
	{
		title: 'Grounds And Garden Maintenance',
		description: 'Attentive outdoor upkeep that keeps your gardens, lawns, and external living areas pristine, vibrant, and well presented year-round.',
		icon: '/icons/garden-maintenance.svg',
	},
	{
		title: 'Arrival And Departure Preparation',
		description: 'Seamless transition management so your property is fully prepared, ventilated, and stocked for your return, then quietly secured when you leave.',
		icon: '/icons/arrival-preparation.svg',
	},
] as const;
