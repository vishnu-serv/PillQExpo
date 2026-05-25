import * as Print from "expo-print";
import * as FileSystem from "expo-file-system";
import { saveToDownloads } from "./saveHelpers";
import { Platform } from "react-native";
export async function generatePDFReport(htmlContent: string, fileName: string) {
  try {
    // 1. Generate PDF from HTML
    const { uri } = await Print.printToFileAsync({ html: htmlContent });

    // 2. Move PDF to app’s document directory (Reports folder)
    const folderPath = `${FileSystem.documentDirectory}Reports/`;
    const finalPath = `${folderPath}${fileName}`;

    const folderInfo = await FileSystem.getInfoAsync(folderPath);
    if (!folderInfo.exists) {
      await FileSystem.makeDirectoryAsync(folderPath, { intermediates: true });
    }

    await FileSystem.moveAsync({ from: uri, to: finalPath });
    console.log("✅ PDF saved at:", finalPath);

    // 3. Save to Downloads (Android only)
    if (Platform.OS === "android") {
      await saveToDownloads(finalPath, fileName);
    }

    return finalPath;
  } catch (error) {
    console.error("PDF generation error:", error);
    throw error;
  }
}
