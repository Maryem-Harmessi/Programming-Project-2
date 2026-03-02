import { useState } from 'react';

export function useFilters() {
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    completed: '',
    category: '',
    tags: [],
    search: '',
    overdue: '',
    has_dependencies: '',
  });

  const updateFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      status: '',
      priority: '',
      completed: '',
      category: '',
      tags: [],
      search: '',
      overdue: '',
      has_dependencies: '',
    });
  };

  return {
    filters,
    updateFilter,
    resetFilters,
    setFilters,
  };
}