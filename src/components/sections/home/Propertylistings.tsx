'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Grid, List, Map, SlidersHorizontal, Bed, Bath, Square, MapPin, Heart } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PROPERTY_LISTINGS = {
  title: 'All Properties',
  subtitle: 'Discover your perfect home from our curated collection',
  viewOptions: ['Grid View', 'List View', 'Map View'],
  sortOptions: ['Price: Low to High', 'Price: High to Low', 'Newest First', 'Square Footage'],
  properties: [
    {
      id: '1',
      title: 'Modern Downtown Penthouse',
      price: '$2,850,000',
      location: 'Downtown District',
      bedrooms: 3,
      bathrooms: 2,
      sqft: '2,400',
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
      imageAlt: 'Modern penthouse interior',
      status: 'For Sale',
      featured: true,
    },
    {
      id: '2',
      title: 'Luxury Waterfront Villa',
      price: '$4,200,000',
      location: 'Waterfront Heights',
      bedrooms: 5,
      bathrooms: 4,
      sqft: '4,800',
      imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      imageAlt: 'Waterfront villa exterior',
      status: 'For Sale',
      featured: false,
    },
    {
      id: '3',
      title: 'Contemporary Family Home',
      price: '$1,650,000',
      location: 'Suburban Gardens',
      bedrooms: 4,
      bathrooms: 3,
      sqft: '3,200',
      imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop',
      imageAlt: 'Contemporary family home',
      status: 'For Sale',
      featured: false,
    },
  ],
} as const;

type PropertyListingsProps = Partial<typeof DEFAULT_PROPERTY_LISTINGS>;

export default function Propertylistings(props: PropertyListingsProps) {
  const config = { ...DEFAULT_PROPERTY_LISTINGS, ...props };
  const navigate = useSmartNavigation();
  const [currentView, setCurrentView] = useState(0);
  const [currentSort, setCurrentSort] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);

  const handleViewChange = (index: number) => {
    setCurrentView(index);
  };

  const handleSortChange = (index: number) => {
    setCurrentSort(index);
  };

  const toggleFavorite = (propertyId: string) => {
    setFavorites(prev =>
      prev.includes(propertyId) ? prev.filter(id => id !== propertyId) : [...prev, propertyId]
    );
  };

  const getViewIcon = (index: number) => {
    const icons = [Grid, List, Map];
    const Icon = icons[index];
    return <Icon className="h-4 w-4" />;
  };

  return (
    <section id="property-listings" className="bg-background text-foreground py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          {/* View Options */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">View:</span>
            <div className="flex bg-muted rounded-lg p-1">
              {config.viewOptions.map((option, index) => (
                <Button
                  key={index}
                  variant={currentView === index ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => handleViewChange(index)}
                  className="h-8 px-3"
                >
                  {getViewIcon(index)}
                  <span className="ml-2 hidden sm:inline" data-editable={`viewOptions[${index}]`}>
                    {option}
                  </span>
                </Button>
              ))}
            </div>
          </div>

          {/* Sort Options */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Sort by:</span>
            <div className="flex gap-1">
              {config.sortOptions.map((option, index) => (
                <Button
                  key={index}
                  variant={currentSort === index ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleSortChange(index)}
                  className="text-xs"
                >
                  <span data-editable={`sortOptions[${index}]`}>{option}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {config.properties.map((property, index) => (
            <Card
              key={property.id}
              className="group overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative">
                <Image
                  src={property.imageUrl}
                  alt={property.imageAlt}
                  width={800}
                  height={600}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-editable-src={`properties[${index}].imageUrl`}
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant="secondary" className="bg-background/90 text-foreground">
                    <span data-editable={`properties[${index}].status`}>{property.status}</span>
                  </Badge>
                  {property.featured && (
                    <Badge className="bg-primary text-primary-foreground">Featured</Badge>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4 bg-background/90 hover:bg-background"
                  onClick={() => toggleFavorite(property.id)}
                >
                  <Heart
                    className={`h-4 w-4 ${favorites.includes(property.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`}
                  />
                </Button>
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    <span data-editable={`properties[${index}].title`}>{property.title}</span>
                  </h3>
                  <span
                    className="text-2xl font-bold text-primary"
                    data-editable={`properties[${index}].price`}
                  >
                    {property.price}
                  </span>
                </div>

                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span data-editable={`properties[${index}].location`}>{property.location}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center">
                      <Bed className="h-4 w-4 mr-1" />
                      <span data-editable={`properties[${index}].bedrooms`}>
                        {property.bedrooms}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Bath className="h-4 w-4 mr-1" />
                      <span data-editable={`properties[${index}].bathrooms`}>
                        {property.bathrooms}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Square className="h-4 w-4 mr-1" />
                      <span data-editable={`properties[${index}].sqft`}>{property.sqft}</span> sqft
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8">
            Load More Properties
          </Button>
        </div>
      </div>
    </section>
  );
}
