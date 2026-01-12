'use client';

import { useSearchParams, notFound } from 'next/navigation';
import { getRoles, getDepartmentById } from '@/lib/data';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/public-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Suspense } from 'react';

function RolesPageContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');

  if (!query) {
    notFound();
  }

  const allRoles = getRoles();
  const filteredRoles = allRoles.filter(role =>
    role.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <PublicLayout>
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <h1 className="text-3xl font-bold font-headline mb-2">Search Results</h1>
        <p className="text-muted-foreground mb-8">
          Showing results for: <span className="font-semibold text-foreground">"{query}"</span>
        </p>

        {filteredRoles.length > 0 ? (
          <div className="space-y-6">
            {filteredRoles.map(role => {
              const department = getDepartmentById(role.departmentId);
              return (
                <Card key={role.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="font-headline text-xl">{role.name}</CardTitle>
                        {department && (
                           <CardDescription className="flex items-center gap-2 pt-2">
                             <department.icon className="h-4 w-4" />
                             {department.name}
                           </CardDescription>
                        )}
                      </div>
                      <Badge variant="secondary">${role.hourlyRate}/hr</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-2">{role.overview}</p>
                  </CardContent>
                  <CardFooter>
                    <Button asChild>
                      <Link href={`/roles/${role.id}`}>View Details & Apply</Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 border rounded-md">
            <h2 className="text-xl font-semibold">No Roles Found</h2>
            <p className="text-muted-foreground mt-2">
              We couldn't find any roles matching your search.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}


export default function RolesPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <RolesPageContent />
        </Suspense>
    )
}
