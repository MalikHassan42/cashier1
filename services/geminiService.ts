import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// 1. Strategic Analyst (Thinking Mode)
export const getStrategicAnalysis = async (salesData: any[], dailyTotal: number): Promise<string> => {
  if (!process.env.API_KEY) return "API Key missing.";

  try {
    const prompt = `
      بصفتك مستشار أعمال استراتيجي وخبير في تحليل بيانات المقاهي والمطاعم.
      إليك بيانات المبيعات لهذا اليوم:
      إجمالي المبيعات: ${dailyTotal} ريال.
      توزيع المبيعات عبر الساعات: ${JSON.stringify(salesData)}.

      قم بتحليل هذه البيانات بعمق. فكر في الأنماط، وساعات الذروة، والفجوات في الأداء.
      أعطني نصيحة عملية واحدة ومحددة جداً لزيادة الدخل أو تحسين الكفاءة غداً.
      اجعل الرد باللغة العربية، احترافي، ومباشر.
    `;

    // Using gemini-3-pro-preview with thinking config
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 16000 }, // High budget for deep analysis
        maxOutputTokens: 20000, // maxOutputTokens must be greater than thinkingBudget
      }
    });

    return response.text || "لم أتمكن من توليد نصيحة حالياً.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "حدث خطأ أثناء الاتصال بالمستشار الذكي.";
  }
};

// 2. Inventory Chatbot
export const getInventoryAdvice = async (query: string, inventory: Product[]): Promise<string> => {
  if (!process.env.API_KEY) return "API Key missing.";
  
  const inventorySummary = inventory.map(p => `${p.name} (متوفر: ${p.stock}, SKU: ${p.sku})`).join('\n');
  
  try {
    const prompt = `
      أنت مساعد ذكي لإدارة المخزون في نظام نقاط بيع.
      إليك قائمة المنتجات الحالية:
      ${inventorySummary}

      سؤال المستخدم: "${query}"

      أجب بناءً على البيانات المتوفرة. إذا كان هناك نقص (أقل من 20 قطعة)، نبه المستخدم.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // Faster model for chat
      contents: prompt,
    });

    return response.text || "لا توجد إجابة.";
  } catch (error) {
    console.error("Inventory Chat Error:", error);
    return "عذراً، حدث خطأ.";
  }
};

// 3. Generate Product Image
export const generateProductImage = async (description: string): Promise<string | null> => {
  if (!process.env.API_KEY) return null;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview', // High quality image model
      contents: {
        parts: [
          { text: description }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: "1K"
        }
      }
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    return null;
  }
};

// 4. Report Analyst (Virtual Accountant)
export const analyzeReportData = async (reportType: string, dataSummary: string): Promise<string> => {
  if (!process.env.API_KEY) return "API Key missing.";

  try {
    const prompt = `
      أنت محاسب قانوني ومحلل مالي خبير.
      لديك التقرير التالي بعنوان: "${reportType}".
      
      البيانات:
      ${dataSummary}

      المطلوب:
      1. قدم ملخصاً تنفيذياً للأرقام.
      2. حدد أي حالات شاذة (مثل عجز في الصندوق، أو مرتجعات عالية، أو تكاليف مرتفعة).
      3. قدم توصية مالية بناءً على هذه الأرقام.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "تعذر تحليل التقرير.";
  } catch (error) {
    console.error("Report Analysis Error:", error);
    return "حدث خطأ أثناء تحليل التقرير.";
  }
};