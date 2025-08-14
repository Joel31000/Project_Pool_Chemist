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
    <div className="container mx-auto max-w-7xl py-12 px-4">
      <div className="text-left mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
          Dashboard
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Calculez la quantité exacte de produits pour une eau saine et
          équilibrée.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Link href="/ph" className="block hover:shadow-lg transition-shadow duration-300 rounded-lg">
          <Card className="bg-card/50 hover:bg-card/100 transition-colors duration-300 flex flex-col h-full">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <TestTube className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="font-headline">Dosage du pH</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">
                Ramenez le pH de l’eau à une valeur optimale pour assurer le
                confort des baigneurs et l’efficacité des désinfectants.
              </p>
            </CardContent>
             <CardContent>
              <Button asChild className="w-full" variant="outline">
                <div className='flex justify-between w-full'>
                  <span>Ajuster le pH</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/chlore" className="block hover:shadow-lg transition-shadow duration-300 rounded-lg">
          <Card className="bg-card/50 hover:bg-card/100 transition-colors duration-300 flex flex-col h-full">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Waves className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="font-headline">Chlore Choc</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">
                Calculez la dose de chlore choc nécessaire pour désinfecter
                rapidement l'eau et éliminer les impuretés.
              </p>
            </CardContent>
             <CardContent>
                <Button asChild className="w-full" variant="outline">
                 <div className='flex justify-between w-full'>
                    <span>Désinfecter</span>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/oxygene" className="block hover:shadow-lg transition-shadow duration-300 rounded-lg">
          <Card className="bg-card/50 hover:bg-card/100 transition-colors duration-300 flex flex-col h-full">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Wind className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="font-headline">Oxygène Actif</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">
                Utilisez l'oxygène actif pour un traitement choc puissant, idéal
                pour rattraper une eau verte ou trouble.
              </p>
            </CardContent>
            <CardContent>
                <Button asChild className="w-full" variant="outline">
                  <div className='flex justify-between w-full'>
                    <span>Traiter les algues</span>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </Button>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
