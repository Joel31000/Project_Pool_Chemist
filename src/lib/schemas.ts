import { z } from 'zod';

const positiveNumberSchema = z.coerce
  .number({
    required_error: 'Ce champ est requis.',
    invalid_type_error: 'Veuillez entrer un nombre.',
  })
  .positive({ message: 'La valeur doit être positive.' });

export const phSchema = z.object({
  volume: positiveNumberSchema,
  ph: z.coerce
    .number({
      required_error: 'Le pH actuel est requis.',
      invalid_type_error: 'Veuillez entrer un nombre.',
    })
    .min(0, 'Le pH doit être compris entre 0 et 14.')
    .max(14, 'Le pH doit être compris entre 0 et 14.'),
});

export const chloreSchema = z.object({
  volume: positiveNumberSchema,
});

export const oxygeneSchema = z.object({
  volume: positiveNumberSchema,
});
