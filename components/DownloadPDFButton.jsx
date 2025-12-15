'use client';

import { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function DownloadPDFButton() {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    const target = document.getElementById("resume-page");
    if (!target || isLoading) return;

    setIsLoading(true);
    try {
      const canvas = await html2canvas(target, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
      });

      const buildPdf = (quality) => {
        const imgData = canvas.toDataURL("image/jpeg", quality);
        const pdf = new jsPDF("p", "mm", "a4");
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const imgHeight = canvas.height * (pageWidth / canvas.width);

        let position = 0;
        pdf.addImage(imgData, "JPEG", 0, position, pageWidth, imgHeight, "", "FAST");
        while (imgHeight - position > pageHeight) {
          position += pageHeight;
          pdf.addPage();
          pdf.addImage(imgData, "JPEG", 0, -position, pageWidth, imgHeight, "", "FAST");
        }

        return { pdf, blob: pdf.output("blob") };
      };

      let quality = 0.72;
      let attempt = buildPdf(quality);
      const limit = 2 * 1024 * 1024;

      if (attempt.blob.size > limit) {
        quality = 0.6;
        attempt = buildPdf(quality);
      }

      attempt.pdf.save("alejandro-de-la-mora.pdf");
    } catch (error) {
      console.error("PDF generation failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button className="download-btn" onClick={handleDownload} disabled={isLoading}>
      {isLoading ? "Preparing PDF..." : "Download PDF"}
    </button>
  );
}
