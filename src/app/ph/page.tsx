'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { phSchema } from '@/lib/schemas';
import { calculatePh } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, CheckCircle2, FlaskConical } from 'lucide-react';
import Link from 'next/link';

type PhFormData = z.infer<typeof phSchema>;
type PhResult = {
  product: 'PH-' | 'PH+';
  dose: number;
  message?: string;
};

export default function PhPage() {
  const [result, setResult] = useState<PhResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<PhFormData>({
    resolver: zodResolver(phSchema),
    defaultValues: {
      volume: undefined,
      ph: undefined,
    },
  });

  async function onSubmit(data: PhFormData) {
    setIsSubmitting(true);
    setError(null);
    setResult(null);

    const response = await calculatePh(data);

    if (response.success) {
      setResult(response.data);
    } else {
      setError(response.error || 'Une erreur est survenue.');
    }
    setIsSubmitting(false);
  }

  return (
    <div className="container mx-auto max-w-2xl py-12 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <FlaskConical className="h-6 w-6" />
            Calcul du dosage de pH
          </CardTitle>
          <CardDescription>
            Entrez les informations de votre piscine pour calculer la dose de pH+
            ou pH- nécessaire.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="volume"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Volume de la piscine (m³)</FormLabel>
                    <FormControl>
                      <Input type="number" step="any" placeholder="ex: 50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="ph"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>pH actuel de l'eau</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="ex: 7.8"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Calcul en cours...' : 'Calculer le dosage'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {result && (
        <Alert className="mt-8 bg-card/50">
          <CheckCircle2 className="h-4 w-4" />
          <AlertTitle className="font-headline">Résultat du calcul</AlertTitle>
          <AlertDescription>
            {result.dose > 0 ? (
              <>
                <p className="text-2xl font-bold text-foreground my-2">
                  Ajouter {result.dose} g de {result.product}
                </p>
                <p className="text-muted-foreground">
                  Pour ramener le pH de votre piscine à la valeur idéale de 7.0.
                </p>
                 <p className="text-xs mt-4">
                  <strong>Dosage de référence :</strong> 100g de {result.product} pour 10m³ modifie le pH de {result.product === 'PH-' ? '-' : '+'}0,1.
                </p>
                <p className="text-xs mt-4">
                  <strong>Conseil :</strong> Dissolvez le produit dans un seau
                  d'eau avant de le répartir uniformément dans la piscine.
                  Attendez quelques heures avant de vous baigner.
                </p>
              </>
            ) : (
              <p className="font-semibold text-foreground">
                {result.message || 'Le pH est déjà optimal.'}
              </p>
            )}
          </AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert variant="destructive" className="mt-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle className='font-headline'>Erreur</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="text-center mt-8">
        <Button variant="link" asChild>
          <Link href="/">Retour au Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
