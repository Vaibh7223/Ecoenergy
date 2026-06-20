import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import prisma from '@/lib/prisma';
import { extractBillDataFromImage, generateBreakdown, generateMonthlyComparison } from '@/lib/billExtraction';
import { PDFDocument } from 'pdfjs-dist';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads', 'bills');
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

// Ensure upload directory exists
async function ensureUploadDir() {
  if (!existsSync(UPLOAD_DIR)) {
    await mkdir(UPLOAD_DIR, { recursive: true });
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureUploadDir();

    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { success: false, message: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, message: 'Invalid file type. Supported: PNG, JPG, PDF' },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, message: 'File size exceeds 10MB limit' },
        { status: 400 }
      );
    }

    // Save file
    const timestamp = Date.now();
    const filename = `bill_${timestamp}_${file.name}`;
    const filepath = path.join(UPLOAD_DIR, filename);
    const buffer = await file.arrayBuffer();
    await writeFile(filepath, Buffer.from(buffer));

    // Extract bill data using OCR
    let extractedData = null;
    let errorMessage = null;

    try {
      extractedData = await extractBillDataFromImage(filepath);
    } catch (ocrError) {
      console.error('OCR extraction error:', ocrError);
      errorMessage = 'OCR extraction failed, but file saved. Data may need manual review.';
    }

    // Generate breakdowns if extraction successful
    let costBreakdown = null;
    let consumptionBreakdown = null;
    let monthlyComparison = null;

    if (extractedData && extractedData.billAmount) {
      const breakdownData = generateBreakdown(extractedData);
      costBreakdown = breakdownData.costBreakdown;
      consumptionBreakdown = breakdownData.consumptionBreakdown;
      monthlyComparison = generateMonthlyComparison(extractedData.billAmount);
    }

    // Save to database
    const billRecord = await prisma.billExtraction.create({
      data: {
        userId: 'user_1',
        fileName: file.name,
        filePath: `/uploads/bills/${filename}`,
        consumerNumber: extractedData?.consumerNumber || null,
        meterNumber: extractedData?.meterNumber || null,
        unitsConsumed: extractedData?.unitsConsumed || null,
        billAmount: extractedData?.billAmount || null,
        dueDate: extractedData?.dueDate || null,
        billDate: extractedData?.billDate || null,
        status: errorMessage ? 'processing' : 'completed',
        extractedData: extractedData ? JSON.stringify({
          ...extractedData,
          costBreakdown,
          consumptionBreakdown,
          monthlyComparison,
        }) : null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: errorMessage || 'Bill uploaded and analyzed successfully',
        data: {
          id: billRecord.id,
          fileName: billRecord.fileName,
          billAmount: billRecord.billAmount,
          unitsConsumed: billRecord.unitsConsumed,
          consumerNumber: billRecord.consumerNumber,
          meterNumber: billRecord.meterNumber,
          dueDate: billRecord.dueDate,
          billDate: billRecord.billDate,
          status: billRecord.status,
          extracted: {
            costBreakdown,
            consumptionBreakdown,
            monthlyComparison,
          },
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Bill upload error:', error);
    return NextResponse.json(
      {
        success: false,
        message: `Error processing bill: ${error instanceof Error ? error.message : 'Unknown error'}`,
      },
      { status: 500 }
    );
  }
}
