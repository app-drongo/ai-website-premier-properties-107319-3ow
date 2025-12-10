'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Home, DollarSign, Bed, Filter } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_SEARCH = {
  title: 'Find Your Ideal Property',
  subtitle: 'Discover exceptional homes with our advanced search filters',
  searchPlaceholder: 'Enter location, neighborhood, or property ID',
  searchButton: 'Search Properties',
  filterTitle: 'Refine Your Search',
  propertyTypes: ['All Types', 'House', 'Apartment', 'Condo', 'Townhouse', 'Villa'],
  priceRanges: ['Any Price', '$0 - $500K', '$500K - $1M', '$1M - $2M', '$2M - $5M', '$5M+'],
  bedroomOptions: ['Any Bedrooms', '1 Bedroom', '2 Bedrooms', '3 Bedrooms', '4+ Bedrooms'],
  locationSuggestions: ['Downtown', 'Waterfront', 'Suburbs', 'Historic District'],
} as const;

type SearchProps = Partial<typeof DEFAULT_SEARCH>;

export default function Search(props: SearchProps) {
  const config = { ...DEFAULT_SEARCH, ...props };
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');
  const [selectedBedrooms, setSelectedBedrooms] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = () => {
    // Search functionality would be implemented here
    console.log('Searching with:', {
      query: searchQuery,
      type: selectedType,
      price: selectedPrice,
      bedrooms: selectedBedrooms,
    });
  };

  const clearFilters = () => {
    setSelectedType('');
    setSelectedPrice('');
    setSelectedBedrooms('');
    setSearchQuery('');
  };

  return (
    <section id="search" className="bg-background text-foreground py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Main Search Card */}
        <Card className="bg-card text-card-foreground shadow-xl border-border max-w-6xl mx-auto">
          <CardContent className="p-6 sm:p-8">
            {/* Primary Search Bar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  type="text"
                  placeholder={config.searchPlaceholder}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-base bg-background border-border focus:ring-primary"
                  data-editable="searchPlaceholder"
                />
              </div>
              <Button
                onClick={handleSearch}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 font-semibold"
              >
                <Search className="mr-2 h-5 w-5" />
                <span data-editable="searchButton">{config.searchButton}</span>
              </Button>
            </div>

            {/* Quick Location Suggestions */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="text-sm text-muted-foreground mr-2">Popular areas:</span>
              {config.locationSuggestions.map((location, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                  onClick={() => setSearchQuery(location)}
                >
                  <span data-editable={`locationSuggestions[${idx}]`}>{location}</span>
                </Badge>
              ))}
            </div>

            {/* Filter Toggle */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">
                <span data-editable="filterTitle">{config.filterTitle}</span>
              </h3>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="border-border hover:bg-accent hover:text-accent-foreground"
              >
                <Filter className="mr-2 h-4 w-4" />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </Button>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg border border-border">
                {/* Property Type */}
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center">
                    <Home className="mr-2 h-4 w-4 text-primary" />
                    Property Type
                  </label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {config.propertyTypes.map((type, idx) => (
                        <SelectItem key={idx} value={type}>
                          <span data-editable={`propertyTypes[${idx}]`}>{type}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center">
                    <DollarSign className="mr-2 h-4 w-4 text-primary" />
                    Price Range
                  </label>
                  <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue placeholder="Select price" />
                    </SelectTrigger>
                    <SelectContent>
                      {config.priceRanges.map((range, idx) => (
                        <SelectItem key={idx} value={range}>
                          <span data-editable={`priceRanges[${idx}]`}>{range}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Bedrooms */}
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center">
                    <Bed className="mr-2 h-4 w-4 text-primary" />
                    Bedrooms
                  </label>
                  <Select value={selectedBedrooms} onValueChange={setSelectedBedrooms}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue placeholder="Select bedrooms" />
                    </SelectTrigger>
                    <SelectContent>
                      {config.bedroomOptions.map((option, idx) => (
                        <SelectItem key={idx} value={option}>
                          <span data-editable={`bedroomOptions[${idx}]`}>{option}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <Button
                onClick={handleSearch}
                className="bg-primary text-primary-foreground hover:bg-primary/90 flex-1 h-11"
              >
                <Search className="mr-2 h-4 w-4" />
                Search Properties
              </Button>
              <Button
                variant="outline"
                onClick={clearFilters}
                className="border-border hover:bg-accent hover:text-accent-foreground sm:w-auto"
              >
                Clear All Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search Stats */}
        <div className="text-center mt-8">
          <p className="text-muted-foreground">
            Search through over <span className="font-semibold text-primary">10,000+</span> premium
            properties
          </p>
        </div>
      </div>
    </section>
  );
}
