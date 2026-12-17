import { useEffect, useMemo, useState } from 'react';
import { courseService } from '../services/courseService';

/**
 * Custom hook that manages course loading, category filtering, search,
 * and active course detail selection.
 */
export function useCourses(initialCategory = 'All Courses') {
  const [courses, setCourses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadCourses() {
      try {
        setIsLoading(true);
        const data = await courseService.getAllCourses();
        if (isMounted) {
          setCourses(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load courses right now.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadCourses();
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(() => courseService.getCategories(), []);

  const filteredCourses = useMemo(
    () => courseService.filterCourses(courses, { category: selectedCategory, searchQuery }),
    [courses, selectedCategory, searchQuery]
  );

  return {
    courses,
    filteredCourses,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    selectedCourse,
    setSelectedCourse,
    isLoading,
    error,
  };
}
