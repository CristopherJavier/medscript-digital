import { useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { PrescriptionData } from '../types';

export function usePDFGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);

  const downloadPDF = async (previewRef: React.RefObject<HTMLDivElement | null>, data: PrescriptionData) => {
    if (!previewRef.current || isGenerating) return;
    
    try {
      setIsGenerating(true);
      const pages = previewRef.current.querySelectorAll('.prescription-page');
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i] as HTMLElement;
        const canvas = await html2canvas(page, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff',
          windowWidth: page.scrollWidth,
          windowHeight: page.scrollHeight
        });
        
        const imgData = canvas.toDataURL('image/png');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      }
      
      pdf.save(`Receta_${data.patientName || 'Paciente'}_${data.date}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Hubo un error al generar el PDF. Por favor, intenta de nuevo.');
    } finally {
      setIsGenerating(false);
    }
  };

  return { isGenerating, downloadPDF };
}
