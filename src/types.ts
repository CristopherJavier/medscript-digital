import { z } from 'zod';

export const medicationSchema = z.object({
  id: z.string(),
  name: z.string(),
  dosage: z.string(),
  frequency: z.string(),
  duration: z.string()
});

export const prescriptionSchema = z.object({
  doctorName: z.string(),
  doctorSpecialty: z.string(),
  doctorLicense: z.string(),
  doctorAddress: z.string(),
  doctorPhone: z.string(),
  patientName: z.string(),
  patientAge: z.string(),
  bloodPressure: z.string().optional(),
  labResults: z.string().optional(),
  date: z.string(),
  diagnosis: z.string().optional(),
  medications: z.array(medicationSchema),
  notes: z.string().optional(),
  signatureImage: z.string().optional()
});

export type PrescriptionData = z.infer<typeof prescriptionSchema>;
export type Medication = z.infer<typeof medicationSchema>;

export const INITIAL_DATA: PrescriptionData = {
  doctorName: 'Dr. Jane Doe',
  doctorSpecialty: 'Medicina General',
  doctorLicense: '12345678',
  doctorAddress: 'Av. Salud 123, Ciudad Médica',
  doctorPhone: '+1 234 567 890',
  patientName: '',
  patientAge: '',
  bloodPressure: '',
  labResults: '',
  date: new Date().toISOString().split('T')[0],
  diagnosis: '',
  medications: [
    { id: '1', name: '', dosage: '', frequency: '', duration: '' }
  ],
  notes: '',
  signatureImage: ''
};
