import React, { useMemo } from 'react';
import { Medication, PrescriptionData } from '../types';

interface LivePreviewProps {
  data: PrescriptionData;
  previewRef: React.RefObject<HTMLDivElement | null>;
}

// Estructura de bloque para la generacion dinamica (Sólo elementos dinámicos)
type ContentBlock =
  | { type: 'lab_results'; content: string }
  | { type: 'diagnosis'; content: string }
  | { type: 'medication_header' }
  | { type: 'medication_item'; med: Medication; index: number }
  | { type: 'notes'; content: string };

export function LivePreview({ data, previewRef }: LivePreviewProps) {
  
  // Constante de peso máximo de la página A4 (calculado minuciosamente)
  const MAX_PAGE_WEIGHT = 130; 
  // Peso que siempre ocupan la cabecera, paciente y el pie de página
  const FIXED_WEIGHT = 55;
  
  const pages = useMemo(() => {
    const calculatedPages: ContentBlock[][] = [];
    let currentPage: ContentBlock[] = [];
    
    const HEADER_WEIGHT = 55;
    const FOOTER_WEIGHT = 35;
    let currentWeight = HEADER_WEIGHT; // Page 1 starts with header weight

    const startNewPage = () => {
      calculatedPages.push(currentPage);
      currentPage = [];
      currentWeight = 0; // Page 2+ have NO header
    };

    const addBlock = (block: ContentBlock, weight: number) => {
      // If we don't have space on the current page, and it's not empty, start a new page
      if (currentWeight + weight > MAX_PAGE_WEIGHT && currentPage.length > 0) {
        startNewPage();
      }
      currentPage.push(block);
      currentWeight += weight;
    };

    const calculateTextWeight = (text: string) => {
      if (!text) return 0;
      const lines = text.split('\n');
      let totalLines = 0;
      lines.forEach(line => {
        // ~85 characters per visual line fit in the container
        totalLines += Math.max(1, Math.ceil(line.length / 85));
      });
      return totalLines * 4; 
    };

    // 1. Lab Results
    if (data.labResults) {
      addBlock({ type: 'lab_results', content: data.labResults }, 10 + calculateTextWeight(data.labResults));
    }

    // 2. Diagnosis
    if (data.diagnosis) {
      addBlock({ type: 'diagnosis', content: data.diagnosis }, 10 + calculateTextWeight(data.diagnosis));
    }

    // 3. Medications
    if (data.medications && data.medications.length > 0 && data.medications.some(m => m.name.trim() !== '')) {
      addBlock({ type: 'medication_header' }, 8);
      
      data.medications.forEach((med, index) => {
        if (!med.name.trim()) return; 
        addBlock({ type: 'medication_item', med, index }, 12);
      });
    }

    // 4. Notes
    if (data.notes) {
      addBlock({ type: 'notes', content: data.notes }, 10 + calculateTextWeight(data.notes));
    }

    // Check if the FINAL page has enough room for the Signature & Footer
    if (currentWeight + FOOTER_WEIGHT > MAX_PAGE_WEIGHT && currentPage.length > 0) {
      startNewPage();
    }

    calculatedPages.push(currentPage);

    return calculatedPages;
  }, [data]);


  return (
    <div className="w-full max-w-[500px] flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-text-muted">Vista Previa en Tiempo Real</h3>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-[10px] font-medium text-success uppercase">Live Render</span>
        </div>
      </div>
      
      <div ref={previewRef} className="flex flex-col gap-8">
        {pages.map((pageContent, pageIndex) => (
          <div 
            key={pageIndex}
            className="prescription-page bg-white shadow-2xl rounded-sm aspect-[1/1.414] w-full p-12 flex flex-col text-[12px] leading-relaxed text-text-main relative overflow-hidden"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {pageIndex === 0 && (
              <>
                {/* Cabecera Estática SOLO en Página 1 */}
                <div className="border-b-2 border-primary pb-4 mb-6 shrink-0">
                  <h1 
                    className="text-3xl text-primary text-center mb-2"
                    style={{ fontFamily: '"Edwardian Script ITC", "Great Vibes", cursive' }}
                  >
                    {data.doctorName || 'Nombre del Médico'}
                  </h1>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="font-bold text-text-main uppercase text-[10px]">{data.doctorSpecialty || 'Especialidad'}</p>
                      <p className="text-text-muted text-[9px] whitespace-nowrap">Cédula: {data.doctorLicense || 'XXXXXXXX'}</p>
                    </div>
                    <div className="text-right text-[9px] text-text-muted">
                      <p>{data.doctorAddress}</p>
                      <p>Tel: {data.doctorPhone}</p>
                      <p className="font-bold text-primary mt-1">Fecha: {new Date(data.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                    </div>
                  </div>
                </div>

                {/* Info del Paciente SOLO en Página 1 */}
                <div className="bg-[rgba(232,240,247,0.3)] p-3 rounded-md mb-6 grid grid-cols-2 gap-y-1 shrink-0">
                  <p><span className="font-bold text-primary">Paciente:</span> {data.patientName || '____________________'}</p>
                  <p className="text-right"><span className="font-bold text-primary">Edad:</span> {data.patientAge || '____'} años</p>
                  <p className="col-span-2"><span className="font-bold text-primary">P.A.:</span> {data.bloodPressure || '___/___'} mmHg</p>
                </div>
              </>
            )}

            {/* Bloques Dinámicos del Cuerpo */}
            <div className="flex-grow flex flex-col">
              {pageContent.map((block, blockIdx) => {
                switch (block.type) {
                  case 'lab_results':
                    return (
                      <div key={blockIdx} className="mb-4 p-2 border border-[rgba(0,94,184,0.1)] rounded bg-[rgba(0,94,184,0.02)] shrink-0">
                        <h2 className="font-bold text-primary uppercase text-[9px] mb-1">Resultados de Analítica {pageIndex > 0 && '(Cont.)'}</h2>
                        <p className="text-text-muted text-[10px] whitespace-pre-wrap">{block.content}</p>
                      </div>
                    );

                  case 'diagnosis':
                    return (
                      <div key={blockIdx} className="mb-6 shrink-0">
                        <h2 className="font-bold text-primary uppercase text-[9px] mb-1">Diagnóstico {pageIndex > 0 && '(Cont.)'}</h2>
                        <p className="italic text-text-muted whitespace-pre-wrap">{block.content}</p>
                      </div>
                    );

                  case 'medication_header':
                    return (
                      <h2 key={blockIdx} className="font-bold text-primary uppercase text-[10px] mb-3 border-b border-[rgba(0,0,0,0.05)] pb-1 shrink-0 mt-2">
                        Prescripción (Rx) {pages.length > 1 && pageIndex > 0 && `— Continúa`}
                      </h2>
                    );

                  case 'medication_item':
                    return (
                      <div key={blockIdx} className="flex gap-3 mb-4 shrink-0">
                        <span className="font-bold text-primary">{block.index + 1}.</span>
                        <div>
                          <p className="font-bold">{block.med.name || '____________________'}</p>
                          <p className="text-text-muted text-[11px]">
                            {block.med.dosage} {block.med.frequency && `— ${block.med.frequency}`} {block.med.duration && `— Durante ${block.med.duration}`}
                          </p>
                        </div>
                      </div>
                    );

                  case 'notes':
                    return (
                      <div key={blockIdx} className="mt-6 pt-4 border-t border-[rgba(0,0,0,0.05)] shrink-0">
                        <h2 className="font-bold text-primary uppercase text-[10px] mb-1">Indicaciones Adicionales {pageIndex > 0 && '(Cont.)'}</h2>
                        <p className="text-text-muted text-[10px] whitespace-pre-wrap">{block.content}</p>
                      </div>
                    );
                    
                  default:
                    return null;
                }
              })}
            </div>

            {pageIndex === pages.length - 1 && (
              <div className="mt-8 flex flex-col items-center shrink-0">
                {/* Footer / Signature SOLO en la última página */}
                {data.signatureImage && (
                  <img 
                    src={data.signatureImage} 
                    alt="Firma del Médico" 
                    className="h-16 object-contain mb-1" 
                  />
                )}
                <div className="w-48 border-b border-[rgba(0,0,0,0.2)] mb-2"></div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Firma Digital</p>
                
                {pages.length > 1 && (
                  <p className="text-[8px] text-text-muted mt-2">Página {pageIndex + 1} de {pages.length}</p>
                )}
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}
