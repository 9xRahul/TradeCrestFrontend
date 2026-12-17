import { academyInfo } from '../config/academyInfo';
import { appConfig } from '../config/appConfig';
import {
  academyPillars,
  campusHighlights,
  faqItems,
  learningRoadmap,
  studentReviews,
} from '../data/academyData';
import { apiRequest } from './apiClient';

/**
 * Academy Content & Inquiry Service.
 *
 * Abstracts static academy details and prepares an inquiry submission contract
 * for the future Node.js + MongoDB backend (`POST /inquiries`).
 */
export const academyService = {
  getAcademyInfo() {
    return academyInfo;
  },

  getAcademyPillars() {
    return academyPillars;
  },

  getLearningRoadmap() {
    return learningRoadmap;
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
