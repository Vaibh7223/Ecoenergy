export interface ExtractedBillData {
  consumerNumber: string | null;
  meterNumber: string | null;
  unitsConsumed: number | null;
  billAmount: number | null;
  dueDate: string | null;
  billDate: string | null;
  rawText: string;
}

/**
 * Parse extracted text to find bill information
 * This function works with text that has already been extracted from images/PDFs
 */
export function parseBillData(text: string): ExtractedBillData {
  const data: ExtractedBillData = {
    consumerNumber: null,
    meterNumber: null,
    unitsConsumed: null,
    billAmount: null,
    dueDate: null,
    billDate: null,
    rawText: text,
  };

  // Convert to uppercase for case-insensitive matching
  const upperText = text.toUpperCase();
  const lines = text.split('\n');

  // Extract Consumer Number (various formats)
  const consumerMatch =
    text.match(/[Cc]onsumer\s*(?:[#:]\s*|[Nn]umber\s*:?\s*)([A-Z0-9\-]+)/i) ||
    text.match(/[Cc]ustomer\s*(?:[#:]\s*|[Cc]ode\s*:?\s*)([A-Z0-9\-]+)/i) ||
    text.match(/([A-Z0-9]{8,12})\s*[Cc]onsumer/i);
  if (consumerMatch) {
    data.consumerNumber = consumerMatch[1].trim();
  }

  // Extract Meter Number
  const meterMatch =
    text.match(/[Mm]eter\s*(?:[#:]\s*|[Nn]umber\s*:?\s*)([A-Z0-9\-]+)/i) ||
    text.match(/[Mm]eterId\s*:?\s*([A-Z0-9\-]+)/i) ||
    text.match(/([A-Z0-9]{10,15})\s*[Mm]eter/i);
  if (meterMatch) {
    data.meterNumber = meterMatch[1].trim();
  }

  // Extract Units Consumed
  const unitsMatch =
    text.match(/[Uu]nits?\s*[Cc]onsumed\s*:?\s*([\d,]+\.?\d*)/i) ||
    text.match(/[Ee]nergy\s*[Cc]onsumed\s*:?\s*([\d,]+\.?\d*)/i) ||
    text.match(/[Tt]otal\s*[Uu]nits\s*:?\s*([\d,]+\.?\d*)/i) ||
    text.match(/^([\d,]+\.?\d*)\s*[Kk][Ww][Hh]/m);
  if (unitsMatch) {
    const unitsStr = unitsMatch[1].replace(/,/g, '');
    data.unitsConsumed = parseFloat(unitsStr);
  }

  // Extract Bill Amount
  const billMatch =
    text.match(/[Bb]ill\s*(?:[Aa]mount|[Dd]ue)\s*:?\s*[₹$]?\s*([\d,]+\.?\d*)/i) ||
    text.match(/[Tt]otal\s*[Aa]mount\s*(?:[Dd]ue)?\s*:?\s*[₹$]?\s*([\d,]+\.?\d*)/i) ||
    text.match(/[Aa]mount\s*[Dd]ue\s*:?\s*[₹$]?\s*([\d,]+\.?\d*)/i) ||
    text.match(/[₹$]\s*([\d,]+\.?\d*)/);
  if (billMatch) {
    const billStr = billMatch[1].replace(/,/g, '');
    data.billAmount = parseFloat(billStr);
  }

  // Extract Due Date
  const datePattern = /(\d{1,2}[-\/]\d{1,2}[-\/]\d{2,4}|\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{2,4})/i;
  const dueMatch = text.match(new RegExp(`[Dd]ue\s*(?:[Dd]ate)?\s*:?\s*${datePattern.source}`, 'i'));
  if (dueMatch) {
    data.dueDate = dueMatch[1].trim();
  } else {
    // Try to find any date that might be the due date
    const anyDateMatch = text.match(datePattern);
    if (anyDateMatch) {
      data.dueDate = anyDateMatch[0].trim();
    }
  }

  // Extract Bill Date
  const billDateMatch = text.match(/[Bb]ill\s*(?:[Dd]ate)?\s*:?\s*(\d{1,2}[-\/]\d{1,2}[-\/]\d{2,4}|\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{2,4})/i);
  if (billDateMatch) {
    data.billDate = billDateMatch[1].trim();
  }

  return data;
}

/**
 * Generate cost and consumption breakdown
 */
export function generateBreakdown(billData: ExtractedBillData) {
  const unitsConsumed = billData.unitsConsumed || 0;
  const billAmount = billData.billAmount || 0;
  const costPerUnit = unitsConsumed > 0 ? billAmount / unitsConsumed : 0;

  return {
    costBreakdown: {
      fixedCharges: billAmount * 0.15, // Assume 15% fixed charges
      energyCharges: billAmount * 0.70, // 70% for energy
      taxesAndOthers: billAmount * 0.15, // 15% taxes
      totalBill: billAmount,
    },
    consumptionBreakdown: {
      peakHours: unitsConsumed * 0.45, // 45% peak hours
      offPeakHours: unitsConsumed * 0.35, // 35% off-peak
      weekendUsage: unitsConsumed * 0.20, // 20% weekend
      totalUnits: unitsConsumed,
    },
    costPerUnit: parseFloat(costPerUnit.toFixed(2)),
    monthlyAverage: parseFloat((billAmount / 30).toFixed(2)),
  };
}

/**
 * Generate monthly comparison data
 */
export function generateMonthlyComparison(currentBillAmount: number) {
  // Generate realistic monthly data based on current bill
  const months = ['June', 'May', 'April', 'March', 'February', 'January'];
  const variation = 0.2; // 20% variation

  return months.map((month, index) => ({
    month,
    amount: currentBillAmount * (1 + (Math.random() - 0.5) * variation),
    units: (currentBillAmount / 8.5) * (1 + (Math.random() - 0.5) * variation), // Assume avg rate of 8.5 per unit
  }));
}
