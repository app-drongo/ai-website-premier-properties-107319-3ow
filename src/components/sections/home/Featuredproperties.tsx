'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Bed, Bath, Square, Heart, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURED_PROPERTIES = {
  title: 'Featured Properties',
  subtitle: 'Handpicked exceptional homes for discerning buyers',
  ctaText: 'View All Properties',
  ctaHref: '/properties',
  properties: [
    {
      id: '1',
      title: 'Modern Luxury Villa',
      location: 'Beverly Hills, CA',
      price: '$2,850,000',
      bedrooms: 4,
      bathrooms: 3,
      sqft: '3,200',
      imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      imageAlt: 'Modern luxury villa exterior',
      featured: true,
      type: 'Villa',
    },
    {
      id: '2',
      title: 'Downtown Penthouse',
      location: 'Manhattan, NY',
      price: '$4,200,000',
      bedrooms: 3,
      bathrooms: 2,
      sqft: '2,800',
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
      imageAlt: 'Downtown penthouse interior',
      featured: true,
      type: 'Penthouse',
    },
    {
      id: '3',
      title: 'Waterfront Estate',
      location: 'Malibu, CA',
      price: '$6,750,000',
      bedrooms: 5,
      bathrooms: 4,
      sqft: '4,500',
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
      imageAlt: 'Waterfront estate with ocean view',
      featured: true,
      type: 'Estate',
    },
  ],
} as const;

type FeaturedPropertiesProps = Partial<typeof DEFAULT_FEATURED_PROPERTIES>;

export default function Featuredproperties(props: FeaturedPropertiesProps) {
  const config = { ...DEFAULT_FEATURED_PROPERTIES, ...props };
  const navigate = useSmartNavigation();
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (propertyId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(propertyId)) {
        newFavorites.delete(propertyId);
      } else {
        newFavorites.add(propertyId);
      }
      return newFavorites;
    });
  };

  const handlePropertyClick = (propertyId: string) => {
    navigate(`/properties/${propertyId}`);
  };

  const handleViewAll = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="featured-properties" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {config.properties.map((property, idx) => (
            <Card
              key={property.id}
              className="group overflow-hidden bg-card text-card-foreground border-border hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => handlePropertyClick(property.id)}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={property.imageUrl}
                  alt={property.imageAlt}
                  data-editable-src={`properties[${idx}].imageUrl`}
                  width={800}
                  height={600}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    <span data-editable={`properties[${idx}].type`}>{property.type}</span>
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 bg-background/80 hover:bg-background text-foreground"
                  onClick={e => {
                    e.stopPropagation();
                    toggleFavorite(property.id);
                  }}
                >
                  <Heart
                    className={`h-5 w-5 ${favorites.has(property.id) ? 'fill-destructive text-destructive' : ''}`}
                  />
                </Button>
              </div>

              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold mb-2">
                    <span data-editable={`properties[${idx}].title`}>{property.title}</span>
                  </h3>
                  <div className="flex items-center text-muted-foreground mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span data-editable={`properties[${idx}].location`}>{property.location}</span>
                  </div>
                  <div className="text-2xl font-bold text-primary">
                    <span data-editable={`properties[${idx}].price`}>{property.price}</span>
                  </div>
                </div>

                {/* Property Details */}
                <div className="flex items-center justify-between text-sm text-muted-foreground border-t border-border pt-4">
                  <div className="flex items-center">
                    <Bed className="h-4 w-4 mr-1" />
                    <span data-editable={`properties[${idx}].bedrooms`}>{property.bedrooms}</span>
                    <span className="mx-1">bed</span>
                  </div>
                  <div className="flex items-center">
                    <Bath className="h-4 w-4 mr-1" />
                    <span data-editable={`properties[${idx}].bathrooms`}>{property.bathrooms}</span>
                    <span className="mx-1">bath</span>
                  </div>
                  <div className="flex items-center">
                    <Square className="h-4 w-4 mr-1" />
                    <span data-editable={`properties[${idx}].sqft`}>{property.sqft}</span>
                    <span className="mx-1">sqft</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleViewAll}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
