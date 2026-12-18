import { appConfig } from '../config/appConfig';
import { COURSE_CATEGORIES, coursesData } from '../data/coursesData';
import { apiRequest } from './apiClient';

/**
 * Course Repository / Service Layer.
 *
 * UI components and hooks always call this service instead of importing data directly.
 * When the Node.js + MongoDB backend goes live, set `VITE_DATA_SOURCE=api` and
 * all course pages will automatically read from `/courses` without changing UI code.
 */
export const courseService = {
  async getAllCourses() {
    if (appConfig.dataSource === 'api') {
      return apiRequest('/courses');
    }
    return coursesData;
  },

  async getCourseBySlug(slug) {
    if (appConfig.dataSource === 'api') {
      return apiRequest(`/courses/${encodeURIComponent(slug)}`);
    }
    return coursesData.find((course) => course.slug === slug) || null;
  },

  getCategories() {
    return COURSE_CATEGORIES;
  },

  filterCourses(courses, { category = 'All Courses', searchQuery = '' } = {}) {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesCategory = category === 'All Courses' || course.category === category;
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;

      const searchableText = [
        course.title,
        course.code,
        course.category,
        course.level,
        course.deliveryMode,
        course.summary,
        course.fee,
        ...(course.batches || []).map((b) => `${b.name} ${b.days} ${b.timing}`),
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  },
};
