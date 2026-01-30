import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { landListings } from '@/lib/data';
import { Icons } from '@/components/icons';
import { Badge } from '@/components/ui/badge';

// Simple header for landing page
const LandingHeader = () => (
  <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
    <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
      <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
        <Icons.logo className="h-6 w-6 text-primary" />
        <span className="font-bold text-primary">LandConnect</span>
      </Link>
      <div className="flex flex-1 items-center justify-end space-x-4">
        <nav className="flex items-center space-x-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </div>
    </div>
  </header>
);

export default function HomePage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'land-1');
  const featuredListings = landListings.slice(0, 3);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <LandingHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] w-full">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt="Lush green farmland"
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Connect with Verified Land. Invest with Intelligence.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
              The trusted marketplace for agricultural, residential, and industrial land. Backed by scientific data and AI-powered insights.
            </p>
            <div className="mt-8 flex gap-4">
              <Button size="lg" asChild>
                <Link href="/marketplace">Explore Lands</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/dashboard/owner">List Your Property</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-12 md:py-24">
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:grid-cols-3">
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="rounded-full bg-primary/10 p-3">
                <Icons.verified className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Verified Listings</h3>
              <p className="text-muted-foreground">
                Browse with confidence. Every listing is cross-verified with government records to prevent fraud.
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 text-center">
               <div className="rounded-full bg-primary/10 p-3">
                <Icons.soil className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Data-Driven Insights</h3>
              <p className="text-muted-foreground">
                Access detailed soil, water, and sustainability reports for each property to make informed decisions.
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="rounded-full bg-primary/10 p-3">
                <Icons.sustainability className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Sustainable Choices</h3>
              <p className="text-muted-foreground">
                Filter by sustainability scores and climate impact ratings to invest in a greener future.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Listings */}
        <section className="bg-muted/50 py-12 md:py-24">
          <div className="container">
            <h2 className="mb-8 text-center text-3xl font-bold">
              Discover Premium Properties
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredListings.map((listing) => (
                <Card key={listing.id} className="overflow-hidden shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-2">
                  <CardHeader className="p-0">
                     <Link href={`/marketplace/${listing.id}`}>
                        <Image
                          src={listing.images[0].url}
                          alt={listing.title}
                          width={400}
                          height={250}
                          className="object-cover aspect-[16/10]"
                          data-ai-hint={listing.images[0].hint}
                        />
                    </Link>
                  </CardHeader>
                  <CardContent className="p-4">
                     <div className="flex items-center gap-2 mb-2">
                        {listing.isVerified ? (
                        <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                            <Icons.verified className="mr-1 h-3 w-3" />
                            Verified
                        </Badge>
                        ) : (
                        <Badge variant="secondary">
                            <Icons.unverified className="mr-1 h-3 w-3" />
                            Unverified
                        </Badge>
                        )}
                        <Badge variant="outline">{listing.purpose}</Badge>
                    </div>
                    <h3 className="font-semibold text-lg">{listing.title}</h3>
                    <p className="text-sm text-muted-foreground">{listing.location}</p>
                    <p className="font-semibold text-xl mt-2">
                      ₹{listing.price.toLocaleString('en-IN')}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Button asChild size="lg">
                <Link href="/marketplace">View All Listings</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t">
            <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
                <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
                    <Icons.logo className="h-6 w-6 text-primary" />
                    <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        © {new Date().getFullYear()} LandConnect. All rights reserved.
                    </p>
                </div>
                <nav className="flex gap-4">
                    <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms</Link>
                    <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
                </nav>
            </div>
        </footer>
      </main>
    </div>
  );
}
