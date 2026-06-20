'use client';

import { useState, useCallback } from 'react';

export interface ExtractedBillData {
  id: string;
  fileName: string;
  billAmount: number | null;
  unitsConsumed: number | null;
  consumerNumber: string | null;
  meterNumber: string | null;
  dueDate: string | null;
  billDate: string | null;
  status: string;
  extracted?: {
    costBreakdown?: {
      fixedCharges: number;
      energyCharges: number;
      taxesAndOthers: number;
      totalBill: number;
    };
    consumptionBreakdown?: {
      peakHours: number;
      offPeakHours: number;
      weekendUsage: number;
      totalUnits: number;
    };
    monthlyComparison?: Array<{
      month: string;
      amount: number;
      units: number;
    }>;
  };
}

export interface AIAnalysisData {
  id: string;
  billExplanation: string;
  costSavings: Array<{
    suggestion: string;
    potentialSavings: string;
    difficulty: string;
  }>;
  unusualCharges: Array<{
    charge: string;
    reason: string;
  }>;
  generatedAt: string;
}

export interface BillAnalyzerState {
  billData: ExtractedBillData | null;
  analysisData: AIAnalysisData | null;
  loading: boolean;
  analyzing: boolean;
  error: string | null;
  success: string | null;
  uploadProgress: number;
}

export function useBillAnalyzer() {
  const [state, setState] = useState<BillAnalyzerState>({
    billData: null,
    analysisData: null,
    loading: false,
    analyzing: false,
    error: null,
    success: null,
    uploadProgress: 0,
  });

  /**
   * Upload and extract bill data
   */
  const uploadBill = useCallback(async (file: File) => {
    setState((prev) => ({
      ...prev,
      loading: true,
      error: null,
      success: null,
      uploadProgress: 0,
    }));

    try {
      const formData = new FormData();
      formData.append('file', file);

      // Simulate progress
      const progressInterval = setInterval(() => {
        setState((prev) => ({
          ...prev,
          uploadProgress: Math.min(prev.uploadProgress + 10, 90),
        }));
      }, 100);

      const response = await fetch('/api/bill-analyzer', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Upload failed');
      }

      const result = await response.json();

      if (result.success) {
        setState((prev) => ({
          ...prev,
          billData: result.data,
          loading: false,
          uploadProgress: 100,
          success: 'Bill uploaded and analyzed successfully',
        }));

        // Auto-clear success after 5 seconds
        setTimeout(() => {
          setState((prev) => ({
            ...prev,
            success: null,
          }));
        }, 5000);

        return result.data;
      } else {
        throw new Error(result.message);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Upload failed';
      setState((prev) => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
      throw err;
    }
  }, []);

  /**
   * Generate AI analysis for extracted bill
   */
  const analyzeWithAI = useCallback(async (billExtractionId: string) => {
    if (!billExtractionId) {
      setState((prev) => ({
        ...prev,
        error: 'No bill data to analyze',
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      analyzing: true,
      error: null,
    }));

    try {
      const response = await fetch('/api/bill-analyzer/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          billExtractionId,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Analysis failed');
      }

      const result = await response.json();

      if (result.success) {
        setState((prev) => ({
          ...prev,
          analysisData: result.data,
          analyzing: false,
        }));
        return result.data;
      } else {
        throw new Error(result.message);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Analysis failed';
      setState((prev) => ({
        ...prev,
        analyzing: false,
        error: errorMessage,
      }));
      throw err;
    }
  }, []);

  /**
   * Clear all data
   */
  const reset = useCallback(() => {
    setState({
      billData: null,
      analysisData: null,
      loading: false,
      analyzing: false,
      error: null,
      success: null,
      uploadProgress: 0,
    });
  }, []);

  /**
   * Clear error message
   */
  const clearError = useCallback(() => {
    setState((prev) => ({
      ...prev,
      error: null,
    }));
  }, []);

  return {
    ...state,
    uploadBill,
    analyzeWithAI,
    reset,
    clearError,
  };
}
