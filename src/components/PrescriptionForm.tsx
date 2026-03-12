import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Trash2, FileText, User, Stethoscope, ClipboardList, Pill } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PrescriptionData, prescriptionSchema, INITIAL_DATA } from '../types';
import { InputField, TextAreaField } from './FormFields';

interface PrescriptionFormProps {
  onDataChange: (data: PrescriptionData) => void;
  onSubmit: (data: PrescriptionData) => void;
  isGenerating: boolean;
}

export function PrescriptionForm({ onDataChange, onSubmit, isGenerating }: PrescriptionFormProps) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<PrescriptionData>({
    resolver: zodResolver(prescriptionSchema),
    defaultValues: INITIAL_DATA,
    mode: 'onChange'
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "medications"
  });

  // Watch for changes and notify parent component for live preview
  React.useEffect(() => {
    const subscription = watch((value) => {
      onDataChange(value as PrescriptionData);
    });
    return () => subscription.unsubscribe();
  }, [watch, onDataChange]);

  const addMedication = () => {
    append({ id: crypto.randomUUID(), name: '', dosage: '', frequency: '', duration: '' });
  };

  const handleCedulaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length > 11) value = value.slice(0, 11); // Max 11 digits
    
    // Format: 000-0000000-0
    if (value.length > 3 && value.length <= 10) {
      value = `${value.slice(0, 3)}-${value.slice(3)}`;
    } else if (value.length > 10) {
      value = `${value.slice(0, 3)}-${value.slice(3, 10)}-${value.slice(10)}`;
    }
    
    setValue('doctorLicense', value, { shouldValidate: true, shouldDirty: true });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    
    // If the user tries to delete everything, just clear it
    if (value.length === 0) {
       setValue('doctorPhone', '', { shouldValidate: true, shouldDirty: true });
       return;
    }
    
    // If it starts with '+', let them type freely for any international format
    if (value.startsWith('+')) {
       setValue('doctorPhone', value, { shouldValidate: true, shouldDirty: true });
       return;
    }

    let numbers = value.replace(/\D/g, ''); 
    if (numbers.length > 10) numbers = numbers.slice(0, 10);
    
    let formatted = '';
    if (numbers.length > 0) {
      formatted += `(${numbers.slice(0, 3)}`;
    }
    if (numbers.length >= 4) {
      formatted += `) ${numbers.slice(3, 6)}`;
    }
    if (numbers.length >= 7) {
      formatted += `-${numbers.slice(6)}`;
    }
    
    setValue('doctorPhone', formatted, { shouldValidate: true, shouldDirty: true });
  };


  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setValue('signatureImage', reader.result as string, { shouldValidate: true, shouldDirty: true });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <form id="prescription-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Doctor Info Section */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-black/5">
        <div className="flex items-center gap-2 mb-4 text-primary font-medium">
          <Stethoscope size={20} />
          <h2>Información del Médico</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Nombre Completo" {...register('doctorName')} error={errors.doctorName?.message} />
          <InputField label="Especialidad" {...register('doctorSpecialty')} error={errors.doctorSpecialty?.message} />
          <InputField 
            label="Cédula Profesional" 
            {...register('doctorLicense')} 
            onChange={handleCedulaChange}
            error={errors.doctorLicense?.message} 
            placeholder="000-0000000-0"
          />
          <InputField 
            label="Teléfono" 
            {...register('doctorPhone')} 
            onChange={handlePhoneChange}
            error={errors.doctorPhone?.message} 
            placeholder="+1 (000) 000-0000"
          />
          <div className="md:col-span-2">
            <InputField label="Dirección del Consultorio" {...register('doctorAddress')} error={errors.doctorAddress?.message} />
          </div>
          <div className="md:col-span-2">
            <div className="flex flex-col gap-1.5 mt-2">
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1">
                Firma Digital (Opcional)
              </label>
              <input 
                type="file" 
                accept="image/png, image/jpeg" 
                onChange={handleSignatureUpload}
                className="w-full text-sm text-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all focus:outline-none"
              />
              <p className="text-[10px] text-text-muted mt-1">Sube una imagen (JPG/PNG) para insertarla en la firma de la receta.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Info Section */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-black/5">
        <div className="flex items-center gap-2 mb-4 text-primary font-medium">
          <User size={20} />
          <h2>Información del Paciente</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <InputField label="Nombre del Paciente" {...register('patientName')} error={errors.patientName?.message} />
          </div>
          <InputField label="Edad" {...register('patientAge')} error={errors.patientAge?.message} />
          <InputField label="Presión Arterial" placeholder="Ej. 120/80" {...register('bloodPressure')} error={errors.bloodPressure?.message} />
          <div className="md:col-span-2">
             <InputField label="Fecha" type="date" {...register('date')} error={errors.date?.message} />
          </div>
        </div>
      </section>

      {/* Lab Results Section */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-black/5">
        <div className="flex items-center gap-2 mb-4 text-primary font-medium">
          <ClipboardList size={20} />
          <h2>Resultados de Analítica</h2>
        </div>
        <TextAreaField
          label="Resultados de Laboratorio"
          placeholder="Ingrese resultados relevantes de laboratorio..."
          {...register('labResults')}
          error={errors.labResults?.message}
        />
      </section>

      {/* Diagnosis Section */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-black/5">
        <div className="flex items-center gap-2 mb-4 text-primary font-medium">
          <ClipboardList size={20} />
          <h2>Diagnóstico</h2>
        </div>
        <TextAreaField
          label="Diagnóstico"
          placeholder="Escriba el diagnóstico aquí..."
          {...register('diagnosis')}
          error={errors.diagnosis?.message}
        />
      </section>

      {/* Medications Section */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-black/5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-primary font-medium">
            <Pill size={20} />
            <h2>Medicamentos y Tratamiento</h2>
          </div>
          <button
            type="button"
            onClick={addMedication}
            className="flex items-center gap-2 text-sm font-medium text-accent hover:bg-accent/10 px-3 py-1.5 rounded-lg transition-colors"
          >
            <Plus size={16} /> Agregar
          </button>
        </div>
        
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {fields.map((field, index) => (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-4 bg-secondary/30 rounded-xl border border-black/5 relative group"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField
                    label="Medicamento"
                    placeholder="Ej. Paracetamol 500mg"
                    {...register(`medications.${index}.name` as const)}
                    error={errors.medications?.[index]?.name?.message}
                  />
                  <InputField
                    label="Dosis"
                    placeholder="Ej. 1 tableta"
                    {...register(`medications.${index}.dosage` as const)}
                    error={errors.medications?.[index]?.dosage?.message}
                  />
                  <InputField
                    label="Frecuencia"
                    placeholder="Ej. Cada 8 horas"
                    {...register(`medications.${index}.frequency` as const)}
                    error={errors.medications?.[index]?.frequency?.message}
                  />
                  <InputField
                    label="Duración"
                    placeholder="Ej. 5 días"
                    {...register(`medications.${index}.duration` as const)}
                    error={errors.medications?.[index]?.duration?.message}
                  />
                </div>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="absolute -top-2 -right-2 p-1.5 bg-white text-error border border-error/20 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {errors.medications?.root?.message && (
          <p className="text-sm text-error mt-2">{errors.medications.root.message}</p>
        )}
      </section>

      {/* Notes Section */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-black/5">
        <div className="flex items-center gap-2 mb-4 text-primary font-medium">
          <FileText size={20} />
          <h2>Notas Adicionales</h2>
        </div>
        <TextAreaField
          label="Notas"
          placeholder="Indicaciones adicionales, dieta, etc."
          {...register('notes')}
          error={errors.notes?.message}
        />
      </section>
    </form>
  );
}
