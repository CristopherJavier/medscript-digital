import React, { useState, useRef } from 'react';
import { FileText, Download } from 'lucide-react';
import { PrescriptionData, INITIAL_DATA } from './types';
import { cn } from './lib/utils';
import { PrescriptionForm } from './components/PrescriptionForm';
import { LivePreview } from './components/LivePreview';
import { usePDFGenerator } from './hooks/usePDFGenerator';
import { Logo } from './components/Logo';

export default function App() {
  const [data, setData] = useState<PrescriptionData>(INITIAL_DATA);
  const previewRef = useRef<HTMLDivElement>(null);
  const { isGenerating, downloadPDF } = usePDFGenerator();

  const handleValidSubmit = async (validData: PrescriptionData) => {
    // The form is valid, proceed with PDF generation
    setData(validData);
    // Slight delay to ensure the DOM is updated before capturing
    setTimeout(() => {
      downloadPDF(previewRef, validData);
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Form Area (60%) */}
      <div className="w-full md:w-[60%] p-8 overflow-y-auto max-h-screen border-r border-black/5">
        <header className="mb-8">
          <Logo className="w-[280px] mb-4" />
          <p className="text-text-muted mt-2">Generación rápida y segura de recetas médicas.</p>
        </header>

        <PrescriptionForm 
          onDataChange={setData} 
          onSubmit={handleValidSubmit}
          isGenerating={isGenerating}
        />

        <div className="flex justify-end gap-4 pb-12 mt-8">
          <button
            type="submit"
            form="prescription-form"
            disabled={isGenerating}
            className={cn(
              "flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all active:scale-95",
              isGenerating ? "opacity-70 cursor-not-allowed" : "hover:bg-primary/90"
            )}
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generando PDF...
              </>
            ) : (
              <>
                <Download size={20} /> Descargar Receta (PDF)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preview Area (40%) */}
      <div className="w-full md:w-[40%] bg-secondary/50 p-8 flex flex-col items-center gap-8 overflow-y-auto max-h-screen sticky top-0">
        <LivePreview data={data} previewRef={previewRef} />
      </div>
    </div>
  );
}
