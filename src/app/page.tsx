import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { TestTube, Waves, ChevronRight, Wind } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
          Assistant Piscine
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Calculez la quantité exacte de produits pour une eau saine et
          équilibrée.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <TestTube className="h-8 w-8 text-primary" />
              </div>
              <div>
                <CardTitle className="font-headline">Dosage du pH</CardTitle>
                <CardDescription>Ajustez le pH de votre piscine.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground mb-4">
              Ramenez le pH de l’eau à une valeur optimale pour assurer le
              confort des baigneurs et l’efficacité des désinfectants.
            </p>
          </CardContent>
          <CardContent>
            <Button asChild className="w-full" variant="outline">
              <Link href="/ph">
                Calculer le pH
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Waves className="h-8 w-8 text-primary" />
              </div>
              <div>
                <CardTitle className="font-headline">Chlore Choc</CardTitle>
                <CardDescription>Effectuez un traitement choc.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground mb-4">
              Calculez la dose de chlore choc nécessaire pour désinfecter
              rapidement l'eau et éliminer les impuretés.
            </p>
          </CardContent>
          <CardContent>
            <Button asChild className="w-full" variant="outline">
              <Link href="/chlore">
                Calculer le chlore
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Wind className="h-8 w-8 text-primary" />
              </div>
              <div>
                <CardTitle className="font-headline">Oxygène Actif</CardTitle>
                <CardDescription>Traitement puissant anti-algues.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground mb-4">
              Utilisez l'oxygène actif pour un traitement choc puissant, idéal
              pour rattraper une eau verte ou trouble.
            </p>
          </CardContent>
          <CardContent>
            <Button asChild className="w-full" variant="outline">
              <Link href="/oxygene">
                Calculer l'oxygène actif
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
