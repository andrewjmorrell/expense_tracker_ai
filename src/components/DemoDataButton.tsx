'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useExpenses } from '@/contexts/ExpenseContext';
import { generateSampleData } from '@/utils/sampleData';
import { storage } from '@/utils/storage';
import { Database, Trash2 } from 'lucide-react';

export const DemoDataButton: React.FC = () => {
  const { expenses } = useExpenses();
  const [isLoading, setIsLoading] = useState(false);

  const loadDemoData = async () => {
    if (confirm('This will add sample expense data to your application. Continue?')) {
      setIsLoading(true);
      try {
        const sampleData = generateSampleData();
        const existingExpenses = storage.getExpenses();
        const allExpenses = [...existingExpenses, ...sampleData];
        storage.saveExpenses(allExpenses);
        // Force page reload to update the context
        window.location.reload();
      } catch (error) {
        console.error('Failed to load demo data:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const clearAllData = async () => {
    if (confirm('This will permanently delete all your expenses. This action cannot be undone. Are you sure?')) {
      setIsLoading(true);
      try {
        storage.clearAllExpenses();
        // Force page reload to update the context
        window.location.reload();
      } catch (error) {
        console.error('Failed to clear data:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={loadDemoData}
        disabled={isLoading}
        className="text-blue-600 hover:text-blue-700"
      >
        <Database className="w-4 h-4 mr-2" />
        {isLoading ? 'Loading...' : 'Load Demo Data'}
      </Button>
      
      {expenses.length > 0 && (
        <Button
          variant="outline"
          size="sm"
          onClick={clearAllData}
          disabled={isLoading}
          className="text-red-600 hover:text-red-700"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Clear All Data
        </Button>
      )}
    </div>
  );
};