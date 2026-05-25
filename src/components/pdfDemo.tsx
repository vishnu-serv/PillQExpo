import React from "react";
import { View, Button, Alert } from "react-native";
import { generatePDFReport } from "../helpers/pdfHelpers";

export default function PDFDemo() {
  const generatePDF = async () => {
    const fileName = `Sample_Report_${Date.now()}.pdf`;

    const htmlContent = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h1 { color: #333; }
            table { width: 100%; border-collapse: collapse; }
            td, th { border: 1px solid #ddd; padding: 8px; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>
          <h1>Sample PDF Report</h1>
          <table>
            <tr>
              <th>Name</th>
              <th>Status</th>
            </tr>
            <tr>
              <td>Paracetamol</td>
              <td>Taken</td>
            </tr>
            <tr>
              <td>Vitamin C</td>
              <td>Missed</td>
            </tr>
          </table>
        </body>
      </html>
    `;

    try {
      const finalPath = await generatePDFReport(htmlContent, fileName);
      Alert.alert("✅ PDF Saved", `File saved at: ${finalPath}`);
    } catch {
      Alert.alert("❌ Error", "Failed to generate PDF");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Button title="Generate PDF" onPress={generatePDF} />
    </View>
  );
}
