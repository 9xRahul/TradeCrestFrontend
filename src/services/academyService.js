import { academyInfo } from '../config/academyInfo';
import { appConfig } from '../config/appConfig';
import {
  academyPillars,
  academyStory,
  campusHighlights,
  courseModulesList,
  demoClassInfo,
  faqItems,
  learningRoadmap,
  liveTradingFloor,
  refundPromise,
  studentReviews,
  whoIsItFor,
} from '../data/academyData';
import { productsCatalog } from '../data/productsData';
import { pastWebinars, upcomingWebinars } from '../data/webinarsData';
import { apiRequest } from './apiClient';

/**
 * Academy Content & Inquiry Service.
 *
 * Abstracts static academy details and prepares an inquiry submission contract
 * for the future Node.js + MongoDB backend (`POST /inquiries`).
 */
const LEAD_STORAGE_KEY = 'tradetorque_enquiry_lead';

export const academyService = {
  getSavedLead() {
    try {
      const raw = window.sessionStorage.getItem(LEAD_STORAGE_KEY);
      return raw ? JSON.parse(raw) : { fullName: '', phone: '' };
    } catch {
      return { fullName: '', phone: '' };
    }
  },

  saveLead({ fullName, phone }) {
    try {
      const current = academyService.getSavedLead();
      window.sessionStorage.setItem(
        LEAD_STORAGE_KEY,
        JSON.stringify({
          fullName: fullName !== undefined ? fullName : current.fullName,
          phone: phone !== undefined ? phone : current.phone,
        })
      );
    } catch {
      // Ignore storage failures in restricted browsing modes.
    }
  },

  getAcademyInfo() {
    return academyInfo;
  },

  getAcademyPillars() {
    return academyPillars;
  },

  getAcademyStory() {
    return academyStory;
  },

  getWhoIsItFor() {
    return whoIsItFor;
  },

  getLearningRoadmap() {
    return learningRoadmap;
  },

  getCourseModulesList() {
    return courseModulesList;
  },

  getRefundPromise() {
    return refundPromise;
  },

  getLiveTradingFloor() {
    return liveTradingFloor;
  },

  getDemoClassInfo() {
    return demoClassInfo;
  },

  getWebinars() {
    return {
      upcoming: upcomingWebinars,
      past: pastWebinars,
    };
  },

  getProducts() {
    return productsCatalog;
  },

  getCampusHighlights() {
    return campusHighlights;
  },

  getFaqItems() {
    return faqItems;
  },

  getStudentReviews() {
    return studentReviews;
  },

  async submitInquiry(payload) {
    if (appConfig.dataSource === 'api') {
      return apiRequest('/inquiries', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    // Local confirmation response while running in static mode.
    return {
      status: 'received',
      message:
        'Thank you for reaching out! Our admissions desk will share upcoming live online batch timings with you shortly, or you can contact us directly by phone or email.',
      submittedAt: new Date().toISOString(),
      payload,
    };
  },
};
