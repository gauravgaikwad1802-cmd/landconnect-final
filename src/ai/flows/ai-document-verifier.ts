'use server';
/**
 * @fileOverview An AI-powered document verification system.
 *
 * - verifyDocument - Analyzes an uploaded land document for authenticity and fraud risk.
 * - DocumentVerificationInput - The input type for the verifyDocument function.
 * - DocumentVerificationOutput - The return type for the verifyDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const DocumentVerificationInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A land document image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DocumentVerificationInput = z.infer<typeof DocumentVerificationInputSchema>;

export const DocumentVerificationOutputSchema = z.object({
  isFormatValid: z
    .boolean()
    .describe(
      'Whether the document appears to be in a valid, recognizable official format (e.g., 7/12 extract, Title Deed).'
    ),
  hasQrCode: z
    .boolean()
    .describe(
      'Whether a QR code was detected on the document, which is common on modern digital records.'
    ),
  fraudRisk: z
    .enum(['Low', 'Medium', 'High'])
    .describe(
      'The AI-assessed fraud risk level based on visual anomalies, inconsistencies, or signs of tampering.'
    ),
  analysisSummary: z
    .string()
    .describe(
      'A brief summary of the verification findings, highlighting key positive or negative indicators.'
    ),
  extractedText: z
    .string()
    .describe(
      'Key information extracted from the document via OCR, such as owner name, land area, and survey number.'
    ),
});
export type DocumentVerificationOutput = z.infer<typeof DocumentVerificationOutputSchema>;

export async function verifyDocument(
  input: DocumentVerificationInput
): Promise<DocumentVerificationOutput> {
  return documentVerifierFlow(input);
}

const documentVerifierPrompt = ai.definePrompt({
  name: 'documentVerifierPrompt',
  input: {schema: DocumentVerificationInputSchema},
  output: {schema: DocumentVerificationOutputSchema},
  prompt: `You are an expert AI document fraud detection agent specializing in Indian land records like the 7/12 (Satbara) extract and Title Deeds.

Analyze the provided document image. Your task is to perform OCR, validate the format, check for a QR code, and assess the fraud risk.

Image of the document: {{media url=documentDataUri}}

Follow these steps:
1.  **OCR Extraction:** Extract key details from the document. Focus on names, survey numbers (Gat No.), area (in Hectare-R-sq m), and any official seals or signatures. Summarize the most critical extracted text.
2.  **Format Validation:** Does the layout, typography, and terminology match a standard Indian land record? Set 'isFormatValid' to true or false.
3.  **QR Code Detection:** Is there a QR code visible anywhere on the document? Modern government-issued documents often have them. Set 'hasQrCode' to true or false.
4.  **Fraud Risk Assessment:** Based on all available information, assess the risk of fraud. Look for blurry text, misaligned columns, unusual fonts, signs of digital editing, or missing official marks. Assign a 'fraudRisk' of Low, Medium, or High.
5.  **Analysis Summary:** Provide a concise, one or two-sentence summary of your findings. For example: "The document appears to be a valid 7/12 extract with a QR code and clear text, indicating low fraud risk." or "High fraud risk detected due to inconsistent fonts and a blurry seal, suggesting potential tampering."

Provide your complete analysis in the required JSON output format.`,
});

const documentVerifierFlow = ai.defineFlow(
  {
    name: 'documentVerifierFlow',
    inputSchema: DocumentVerificationInputSchema,
    outputSchema: DocumentVerificationOutputSchema,
  },
  async input => {
    const {output} = await documentVerifierPrompt(input);
    return output!;
  }
);
