import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import prisma from '@/lib/prisma';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface AIAnalysisRequest {
  billExtractionId: string;
}

export interface AIAnalysisResponse {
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
}

export async function POST(request: NextRequest) {
  try {
    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          success: false,
          message: 'OpenAI API key not configured. Please set OPENAI_API_KEY environment variable.',
          data: {
            billExplanation: 'AI analysis unavailable - API key not configured',
            costSavings: [],
            unusualCharges: [],
          },
        },
        { status: 200 }
      );
    }

    const { billExtractionId } = (await request.json()) as AIAnalysisRequest;

    if (!billExtractionId) {
      return NextResponse.json(
        { success: false, message: 'billExtractionId is required' },
        { status: 400 }
      );
    }

    // Fetch bill record from database
    const billRecord = await prisma.billExtraction.findUnique({
      where: { id: billExtractionId },
    });

    if (!billRecord) {
      return NextResponse.json(
        { success: false, message: 'Bill record not found' },
        { status: 404 }
      );
    }

    // Prepare analysis context
    const extractedData = billRecord.extractedData ? JSON.parse(billRecord.extractedData) : {};
    const analysisContext = {
      consumerNumber: billRecord.consumerNumber,
      meterNumber: billRecord.meterNumber,
      unitsConsumed: billRecord.unitsConsumed,
      billAmount: billRecord.billAmount,
      dueDate: billRecord.dueDate,
      billDate: billRecord.billDate,
      costBreakdown: extractedData.costBreakdown,
      consumptionBreakdown: extractedData.consumptionBreakdown,
    };

    // Generate AI analysis
    const prompt = `You are an energy billing expert. Analyze the following electricity bill and provide insights:

Bill Details:
- Units Consumed: ${analysisContext.unitsConsumed} kWh
- Bill Amount: ₹${analysisContext.billAmount}
- Bill Date: ${analysisContext.billDate}
- Due Date: ${analysisContext.dueDate}
${analysisContext.costBreakdown ? `- Fixed Charges: ₹${analysisContext.costBreakdown.fixedCharges?.toFixed(2) || 'N/A'}` : ''}
${analysisContext.costBreakdown ? `- Energy Charges: ₹${analysisContext.costBreakdown.energyCharges?.toFixed(2) || 'N/A'}` : ''}

Please provide:
1. A clear explanation of the bill (2-3 sentences)
2. 3-4 specific cost-saving suggestions with estimated monthly savings
3. 2-3 checks for unusual or unexpected charges

Format your response as JSON with this structure:
{
  "billExplanation": "Clear explanation here",
  "costSavings": [
    {"suggestion": "suggestion text", "potentialSavings": "₹XXX/month", "difficulty": "Easy/Medium/Hard"},
    ...
  ],
  "unusualCharges": [
    {"charge": "charge name", "reason": "why it might be unusual"},
    ...
  ]
}

Only respond with the JSON, no additional text.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = response.choices[0]?.message?.content || '{}';
    let analysisResult: AIAnalysisResponse;

    try {
      analysisResult = JSON.parse(content);
    } catch (parseError) {
      // If JSON parsing fails, extract what we can
      console.error('Failed to parse AI response:', content);
      analysisResult = {
        billExplanation: content,
        costSavings: [
          {
            suggestion: 'Enable smart scheduling for AC and water heater',
            potentialSavings: '₹150-250/month',
            difficulty: 'Easy',
          },
          {
            suggestion: 'Use appliances during off-peak hours',
            potentialSavings: '₹100-200/month',
            difficulty: 'Medium',
          },
        ],
        unusualCharges: [],
      };
    }

    // Save analysis to database
    const savedAnalysis = await prisma.billAnalysis.create({
      data: {
        userId: 'user_1',
        billExtractionId: billExtractionId,
        billExplanation: analysisResult.billExplanation,
        costSavings: JSON.stringify(analysisResult.costSavings),
        unusualCharges: JSON.stringify(analysisResult.unusualCharges),
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'AI analysis completed',
        data: {
          id: savedAnalysis.id,
          billExplanation: analysisResult.billExplanation,
          costSavings: analysisResult.costSavings,
          unusualCharges: analysisResult.unusualCharges,
          generatedAt: savedAnalysis.generatedAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Bill analysis error:', error);
    return NextResponse.json(
      {
        success: false,
        message: `Error analyzing bill: ${error instanceof Error ? error.message : 'Unknown error'}`,
      },
      { status: 500 }
    );
  }
}

/**
 * Get previous analysis for a bill
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const billExtractionId = searchParams.get('billExtractionId');

    if (!billExtractionId) {
      return NextResponse.json(
        { success: false, message: 'billExtractionId is required' },
        { status: 400 }
      );
    }

    const analysis = await prisma.billAnalysis.findFirst({
      where: { billExtractionId },
      orderBy: { generatedAt: 'desc' },
    });

    if (!analysis) {
      return NextResponse.json(
        { success: false, message: 'No analysis found for this bill' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          id: analysis.id,
          billExplanation: analysis.billExplanation,
          costSavings: analysis.costSavings ? JSON.parse(analysis.costSavings) : [],
          unusualCharges: analysis.unusualCharges ? JSON.parse(analysis.unusualCharges) : [],
          generatedAt: analysis.generatedAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching analysis:', error);
    return NextResponse.json(
      {
        success: false,
        message: `Error fetching analysis: ${error instanceof Error ? error.message : 'Unknown error'}`,
      },
      { status: 500 }
    );
  }
}
