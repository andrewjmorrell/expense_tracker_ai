'use client';

import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { useExpenses } from '@/contexts/ExpenseContext';
import { CATEGORY_OPTIONS } from '@/constants/categories';
import { Search, Filter, X, Download } from 'lucide-react';
import "react-datepicker/dist/react-datepicker.css";

export const ExpenseFilters: React.FC = () => {
  const { filters, setFilters, exportExpenses, filteredExpenses } = useExpenses();
  const [isExpanded, setIsExpanded] = useState(false);

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    ...CATEGORY_OPTIONS
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, searchQuery: e.target.value });
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const category = e.target.value === 'all' ? undefined : e.target.value as 'food' | 'transportation' | 'entertainment' | 'shopping' | 'bills' | 'other';
    setFilters({ ...filters, category });
  };

  const handleStartDateChange = (date: Date | null) => {
    setFilters({ ...filters, startDate: date || undefined });
  };

  const handleEndDateChange = (date: Date | null) => {
    setFilters({ ...filters, endDate: date || undefined });
  };

  const clearFilters = () => {
    setFilters({});
  };

  const hasActiveFilters = filters.searchQuery || filters.category || filters.startDate || filters.endDate;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Search expenses..."
            value={filters.searchQuery || ''}
            onChange={handleSearchChange}
            className="pl-10"
          />
        </div>

        {/* Category Filter */}
        <div className="lg:w-48">
          <Select
            options={categoryOptions}
            value={filters.category || 'all'}
            onChange={handleCategoryChange}
          />
        </div>

        {/* Toggle Advanced Filters */}
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="lg:w-auto"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>

        {/* Export Button */}
        <Button
          variant="outline"
          onClick={exportExpenses}
          disabled={filteredExpenses.length === 0}
          className="lg:w-auto"
        >
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Advanced Filters */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <DatePicker
                selected={filters.startDate || null}
                onChange={handleStartDateChange}
                dateFormat="MM/dd/yyyy"
                placeholderText="Select start date"
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                isClearable
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <DatePicker
                selected={filters.endDate || null}
                onChange={handleEndDateChange}
                dateFormat="MM/dd/yyyy"
                placeholderText="Select end date"
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                isClearable
                minDate={filters.startDate}
              />
            </div>

            <div className="flex items-end">
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  className="w-full"
                >
                  <X className="w-4 h-4 mr-2" />
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Results Summary */}
      <div className="mt-3 text-sm text-gray-600">
        {filteredExpenses.length === 0 ? (
          'No expenses found'
        ) : (
          `Showing ${filteredExpenses.length} expense${filteredExpenses.length !== 1 ? 's' : ''}`
        )}
      </div>
    </div>
  );
};