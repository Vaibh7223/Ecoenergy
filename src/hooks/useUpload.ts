"use client";

import { useState, useCallback } from "react";

export interface UploadFile {
  id: string;
  fileName: string;
  fileType: string;
  rowsProcessed: number;
  uploadDate: string;
  status: string;
}

interface UploadProgressEvent {
  loaded: number;
  total: number;
  percentage: number;
}

interface UseUploadReturn {
  files: UploadFile[];
  loading: boolean;
  uploading: boolean;
  progress: UploadProgressEvent | null;
  error: string | null;
  successMessage: string | null;
  uploadFile: (file: File) => Promise<void>;
  deleteFile: (fileId: string) => Promise<void>;
  fetchHistory: () => Promise<void>;
}

export function useUpload(): UseUploadReturn {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<UploadProgressEvent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const fetchHistory = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("/api/upload/history", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch upload history");
      }

      const result = await response.json();
      setFiles(result.data || []);
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred";
      setError(message);
      console.error("Failed to fetch history:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadFile = useCallback(
    async (file: File) => {
      try {
        setUploading(true);
        setError(null);
        setSuccessMessage(null);
        setProgress({ loaded: 0, total: 100, percentage: 0 });

        const formData = new FormData();
        formData.append("file", file);

        // Simulate progress
        const progressInterval = setInterval(() => {
          setProgress((prev) => {
            if (!prev) return null;
            const newPercentage = Math.min(prev.percentage + 15, 90);
            return {
              ...prev,
              percentage: newPercentage,
            };
          });
        }, 200);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        clearInterval(progressInterval);

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Upload failed");
        }

        const result = await response.json();

        setProgress({ loaded: 100, total: 100, percentage: 100 });
        setSuccessMessage(
          `File uploaded successfully! ${result.file.rowsProcessed} rows processed.`
        );

        // Refresh history
        await fetchHistory();

        // Clear progress and message after 3 seconds
        setTimeout(() => {
          setProgress(null);
          setSuccessMessage(null);
        }, 3000);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Upload failed";
        setError(message);
        console.error("Upload error:", err);
      } finally {
        setUploading(false);
      }
    },
    [fetchHistory]
  );

  const deleteFile = useCallback(
    async (fileId: string) => {
      try {
        setError(null);
        const response = await fetch(`/api/upload/history?id=${fileId}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          throw new Error("Failed to delete file");
        }

        // Refresh history
        await fetchHistory();
      } catch (err) {
        const message = err instanceof Error ? err.message : "Delete failed";
        setError(message);
        console.error("Delete error:", err);
      }
    },
    [fetchHistory]
  );

  return {
    files,
    loading,
    uploading,
    progress,
    error,
    successMessage,
    uploadFile,
    deleteFile,
    fetchHistory,
  };
}
