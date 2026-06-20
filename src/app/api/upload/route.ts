import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { prisma } from "@/lib/prisma";
import * as XLSX from "xlsx";
import Papa from "papaparse";

const UPLOAD_DIR = join(process.cwd(), "public", "uploads");
const ALLOWED_TYPES = ["csv", "xlsx", "xls", "json", "pdf"];

interface ParsedData {
  rowsProcessed: number;
  preview: unknown[];
}

async function parseCSV(content: string): Promise<ParsedData> {
  return new Promise((resolve, reject) => {
    Papa.parse(content, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve({
          rowsProcessed: results.data.length,
          preview: results.data.slice(0, 5),
        });
      },
      error: (error) => {
        reject(new Error(`CSV parsing error: ${error.message}`));
      },
    });
  });
}

async function parseExcel(buffer: Buffer): Promise<ParsedData> {
  try {
    const workbook = XLSX.read(buffer, { type: "buffer" });
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(worksheet);

    return {
      rowsProcessed: data.length,
      preview: data.slice(0, 5),
    };
  } catch (error) {
    throw new Error(
      `Excel parsing error: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

async function parseJSON(content: string): Promise<ParsedData> {
  try {
    const data = JSON.parse(content);
    const isArray = Array.isArray(data);
    const items = isArray ? data : [data];

    return {
      rowsProcessed: items.length,
      preview: items.slice(0, 5),
    };
  } catch (error) {
    throw new Error(
      `JSON parsing error: ${error instanceof Error ? error.message : "Invalid JSON"}`
    );
  }
}

async function ensureUploadDir() {
  try {
    await mkdir(UPLOAD_DIR, { recursive: true });
  } catch (error) {
    console.error("Failed to create upload directory:", error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Get file extension
    const fileExt = file.name.split(".").pop()?.toLowerCase() || "";
    if (!ALLOWED_TYPES.includes(fileExt)) {
      return NextResponse.json(
        {
          error: `File type not supported. Allowed types: ${ALLOWED_TYPES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File size exceeds 10MB limit" },
        { status: 400 }
      );
    }

    await ensureUploadDir();

    // Generate unique filename
    const timestamp = Date.now();
    const filename = `${timestamp}-${file.name}`;
    const filepath = join(UPLOAD_DIR, filename);
    const relativePath = `/uploads/${filename}`;

    // Save file to disk
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filepath, buffer);

    // Parse file content
    let parsedData: ParsedData;
    const fileType = fileExt === "xlsx" || fileExt === "xls" ? "excel" : fileExt;

    if (fileExt === "csv") {
      const content = buffer.toString("utf-8");
      parsedData = await parseCSV(content);
    } else if (fileExt === "xlsx" || fileExt === "xls") {
      parsedData = await parseExcel(buffer);
    } else if (fileExt === "json") {
      const content = buffer.toString("utf-8");
      parsedData = await parseJSON(content);
    } else if (fileExt === "pdf") {
      // For PDF, we'll just count it as 1 file processed
      // Full PDF parsing requires additional setup
      parsedData = {
        rowsProcessed: 1,
        preview: [{ type: "PDF Document", pages: "1+" }],
      };
    } else {
      throw new Error("Unsupported file type");
    }

    // Save metadata to database
    const uploadedFile = await prisma.uploadedFile.create({
      data: {
        fileName: file.name,
        fileType: fileType,
        filePath: relativePath,
        status: "completed",
        rowsProcessed: parsedData.rowsProcessed,
        userId: "user_1", // In production, get from session/auth
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "File uploaded successfully",
        file: {
          id: uploadedFile.id,
          fileName: uploadedFile.fileName,
          fileType: uploadedFile.fileType,
          rowsProcessed: uploadedFile.rowsProcessed,
          uploadDate: uploadedFile.uploadDate,
          status: uploadedFile.status,
        },
        preview: parsedData.preview,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to upload file",
      },
      { status: 500 }
    );
  }
}
