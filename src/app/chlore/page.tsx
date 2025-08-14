'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { chloreSchema } from '@/lib/schemas';
import { calculateChlore } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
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
import { AlertCircle, CheckCircle2, Waves } from 'lucide-react';
import Link from 'next/link';

type ChloreFormData = z.infer<typeof chloreSchema>;
type ChloreResult = {
  dose: number;
};

export default function ChlorePage() {
  const [result, setResult] = useState<ChloreResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ChloreFormData>({
    resolver: zodResolver(chloreSchema),
    defaultValues: {
      volume: undefined,
    },
  });

  async function onSubmit(data: ChloreFormData) {
    setIsSubmitting(true);
    setError(null);
    setResult(null);

    const response = await calculateChlore(data);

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
            <Waves className="h-6 w-6" />
            Calcul du Chlore Choc
          </CardTitle>
          <CardDescription>
            Entrez le volume de votre piscine pour calculer la dose de chlore
            choc recommandée.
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
            <p className="text-2xl font-bold text-foreground my-2">
              Ajouter {result.dose} g de Chlore Choc
            </p>
            <p className="text-muted-foreground">
              Pour un traitement de désinfection efficace.
            </p>
            <p className="text-xs mt-4">
              <strong>Dosage de référence :</strong> 150g pour 10m³.
            </p>
            <p className="text-xs mt-4">
              <strong>Précaution :</strong> Effectuez ce traitement le soir,
              filtration en marche, et sans baigneurs. Vérifiez le taux de
              chlore avant de vous baigner à nouveau.
            </p>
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
