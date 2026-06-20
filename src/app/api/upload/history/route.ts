import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const userId = "user_1"; // In production, get from session/auth

    const files = await prisma.uploadedFile.findMany({
      where: { userId },
      orderBy: { uploadDate: "desc" },
      take: 50,
    });

    return NextResponse.json(
      {
        success: true,
        data: files.map((file) => ({
          id: file.id,
          fileName: file.fileName,
          fileType: file.fileType,
          rowsProcessed: file.rowsProcessed,
          uploadDate: file.uploadDate,
          status: file.status,
        })),
      },
      {
        headers: {
          "Cache-Control": "no-cache, no-store, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error("Error fetching upload history:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch upload history",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const fileId = searchParams.get("id");

    if (!fileId) {
      return NextResponse.json(
        { error: "File ID is required" },
        { status: 400 }
      );
    }

    const file = await prisma.uploadedFile.findUnique({
      where: { id: fileId },
    });

    if (!file) {
      return NextResponse.json(
        { error: "File not found" },
        { status: 404 }
      );
    }

    await prisma.uploadedFile.delete({
      where: { id: fileId },
    });

    return NextResponse.json({
      success: true,
      message: "File deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting file:", error);
    return NextResponse.json(
      {
        error: "Failed to delete file",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
