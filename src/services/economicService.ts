import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface EconomicIndicator {
  name: string;
  value: string;
  change: string;
  changePercent: string;
  trend: 'up' | 'down' | 'neutral';
  unit: string;
  lastUpdated: string;
  source: string;
}

export interface Correlation {
  assetA: string;
  assetB: string;
  relationship: string;
  impact: string;
  strength: 'strong' | 'moderate' | 'weak';
}

export interface EconomicData {
  markets: EconomicIndicator[];
  commodities: EconomicIndicator[];
  rates: EconomicIndicator[];
  inflation: EconomicIndicator[];
  goldSilverRatio: EconomicIndicator;
  correlations: Correlation[];
  summary: string;
}

export const fetchEconomicData = async (): Promise<EconomicData> => {
  const now = new Date().toUTCString();
  const prompt = `Current Date and Time: ${now}.
  URGENT: Fetch the absolute latest real-time or most recent closing economic data. 
  Pay special attention to Nifty 50 and GIFT Nifty (NSE International Exchange). 
  If it is a weekend (like today, Mar 22, 2026 UTC), ensure you provide the closing price from the most recent trading session (Friday, Mar 20, 2026).
  
  1. Stock Markets: S&P 500, Nasdaq Composite, Dow Jones, FTSE 100, Nikkei 225, Nifty 50, GIFT Nifty.
  2. Commodities: WTI Crude Oil, Brent Crude Oil, Gold, Silver, Copper.
  3. Interest Rates & Bonds: US 10-Year Treasury Yield, US 2-Year Treasury Yield, Fed Funds Rate, ECB Interest Rate.
  4. Inflation: US CPI (Year-over-Year), Eurozone Inflation.
  5. Calculate the Gold/Silver ratio based on current prices.
  6. Market Correlations: Provide 4-5 key current market correlations (e.g., Crude Oil vs Inflation, Bond Yields vs Tech Stocks, Gold vs USD).
  
  For each indicator, provide:
  - name: Full name of the indicator.
  - value: The current numeric value (formatted with commas).
  - change: The absolute change from the previous close.
  - changePercent: The percentage change (e.g., "+1.25%").
  - trend: 'up', 'down', or 'neutral'.
  - unit: The unit (e.g., "USD", "Points", "%").
  - lastUpdated: A string indicating the exact time or date of this data point (e.g., "Mar 20, 3:30 PM IST").
  - source: The source of the data (e.g., "NSE", "Bloomberg", "Yahoo Finance").
  
  For correlations, provide:
  - assetA: The first asset.
  - assetB: The second asset.
  - relationship: A short description of the relationship (e.g., "Inverse Correlation").
  - impact: A 1-sentence explanation of how A impacts B currently.
  - strength: 'strong', 'moderate', or 'weak'.
  
  Also provide a brief 2-3 sentence summary of the current global economic sentiment as of ${now}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            markets: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  value: { type: Type.STRING },
                  change: { type: Type.STRING },
                  changePercent: { type: Type.STRING },
                  trend: { type: Type.STRING, enum: ['up', 'down', 'neutral'] },
                  unit: { type: Type.STRING },
                  lastUpdated: { type: Type.STRING },
                  source: { type: Type.STRING }
                },
                required: ['name', 'value', 'change', 'changePercent', 'trend', 'unit', 'lastUpdated', 'source']
              }
            },
            commodities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  value: { type: Type.STRING },
                  change: { type: Type.STRING },
                  changePercent: { type: Type.STRING },
                  trend: { type: Type.STRING, enum: ['up', 'down', 'neutral'] },
                  unit: { type: Type.STRING },
                  lastUpdated: { type: Type.STRING },
                  source: { type: Type.STRING }
                },
                required: ['name', 'value', 'change', 'changePercent', 'trend', 'unit', 'lastUpdated', 'source']
              }
            },
            rates: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  value: { type: Type.STRING },
                  change: { type: Type.STRING },
                  changePercent: { type: Type.STRING },
                  trend: { type: Type.STRING, enum: ['up', 'down', 'neutral'] },
                  unit: { type: Type.STRING },
                  lastUpdated: { type: Type.STRING },
                  source: { type: Type.STRING }
                },
                required: ['name', 'value', 'change', 'changePercent', 'trend', 'unit', 'lastUpdated', 'source']
              }
            },
            inflation: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  value: { type: Type.STRING },
                  change: { type: Type.STRING },
                  changePercent: { type: Type.STRING },
                  trend: { type: Type.STRING, enum: ['up', 'down', 'neutral'] },
                  unit: { type: Type.STRING },
                  lastUpdated: { type: Type.STRING },
                  source: { type: Type.STRING }
                },
                required: ['name', 'value', 'change', 'changePercent', 'trend', 'unit', 'lastUpdated', 'source']
              }
            },
            goldSilverRatio: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                value: { type: Type.STRING },
                change: { type: Type.STRING },
                changePercent: { type: Type.STRING },
                trend: { type: Type.STRING, enum: ['up', 'down', 'neutral'] },
                unit: { type: Type.STRING },
                lastUpdated: { type: Type.STRING },
                source: { type: Type.STRING }
              },
              required: ['name', 'value', 'change', 'changePercent', 'trend', 'unit', 'lastUpdated', 'source']
            },
            correlations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  assetA: { type: Type.STRING },
                  assetB: { type: Type.STRING },
                  relationship: { type: Type.STRING },
                  impact: { type: Type.STRING },
                  strength: { type: Type.STRING, enum: ['strong', 'moderate', 'weak'] }
                },
                required: ['assetA', 'assetB', 'relationship', 'impact', 'strength']
              }
            },
            summary: { type: Type.STRING }
          },
          required: ['markets', 'commodities', 'rates', 'inflation', 'goldSilverRatio', 'correlations', 'summary']
        }
      }
    });

    return JSON.parse(response.text || "{}") as EconomicData;
  } catch (error) {
    console.error("Error fetching economic data:", error);
    throw error;
  }
};
