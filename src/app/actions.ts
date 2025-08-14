'use server';

import type { z } from 'zod';
import { chloreSchema, phSchema, oxygeneSchema } from '@/lib/schemas';

const PH_OPTIMAL = 7.0;

export async function calculatePh(data: z.infer<typeof phSchema>) {
  const validatedFields = phSchema.safeParse(data);

  if (!validatedFields.success) {
    return { success: false, error: 'Données invalides. Veuillez vérifier les champs.' };
  }

  const { volume, ph } = validatedFields.data;
  const phDifference = ph - PH_OPTIMAL;

  if (Math.abs(phDifference) < 0.05) {
    return {
      success: true,
      data: {
        product: ph > PH_OPTIMAL ? 'PH-' : ('PH+' as 'PH+' | 'PH-'),
        dose: 0,
        message: 'Le pH de votre piscine est déjà optimal.',
      },
    };
  }

  const dose = Math.round((Math.abs(phDifference) / 0.1) * (100 * (volume / 10)));
  const product = phDifference > 0 ? 'PH-' : 'PH+';

  return { success: true, data: { product, dose } };
}

export async function calculateChlore(data: z.infer<typeof chloreSchema>) {
  const validatedFields = chloreSchema.safeParse(data);

  if (!validatedFields.success) {
    return { success: false, error: 'Données invalides. Veuillez vérifier le champ.' };
  }

  const { volume } = validatedFields.data;
  const dose = Math.round(150 * (volume / 10));

  return { success: true, data: { dose } };
}

export async function calculateOxygene(data: z.infer<typeof oxygeneSchema>) {
  const validatedFields = oxygeneSchema.safeParse(data);

  if (!validatedFields.success) {
    return { success: false, error: 'Données invalides. Veuillez vérifier le champ.' };
  }

  const { volume } = validatedFields.data;
  const dose = (volume / 10) * 2;

  return { success: true, data: { dose } };
}
