'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Home, Search, Building2, Users, Phone, Star } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'Elite Properties',
  brandTagline: 'Your Dream Home Awaits',
  ctaText: 'Get Started',
  ctaHref: '#contact',
  navigationItems: [
    { label: 'Featured Properties', href: '#featured-properties', icon: 'Home' },
    { label: 'All Listings', href: '#property-listings', icon: 'Building2' },
    { label: 'Search', href: '#search', icon: 'Search' },
    { label: 'About Us', href: '#about', icon: 'Users' },
    { label: 'Contact', href: '#contact', icon: 'Phone' },
    { label: 'About', href: '#about', icon: 'Users' },
    { label: 'Testimonials', href: '#testimonials', icon: 'Star' },
  ],
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const getIcon = (iconName: string) => {
    const icons = {
      Home: Home,
      Building2: Building2,
      Search: Search,
      Users: Users,
      Phone: Phone,
      Star: Star,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Home;
    return <IconComponent className="h-4 w-4" />;
  };

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section
      id="navigation"
      className="bg-background border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-background/95"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <Building2 className="h-6 w-6" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-foreground">
                <span data-editable="brandName">{config.brandName}</span>
              </h1>
              <p className="text-sm text-muted-foreground">
                <span data-editable="brandTagline">{config.brandTagline}</span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {config.navigationItems.map((item, idx) => (
              <Button
                key={idx}
                variant="ghost"
                onClick={() => handleNavClick(item.href)}
                data-editable-href={`navigationItems[${idx}].href`}
                data-href={item.href}
                className="text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {getIcon(item.icon)}
                <span data-editable={`navigationItems[${idx}].label`} className="ml-2">
                  {item.label}
                </span>
              </Button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              onClick={handleCtaClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card text-card-foreground w-80">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-bold text-card-foreground">
                        <span data-editable="brandName">{config.brandName}</span>
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        <span data-editable="brandTagline">{config.brandTagline}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <nav className="space-y-2">
                  {config.navigationItems.map((item, idx) => (
                    <Button
                      key={idx}
                      variant="ghost"
                      onClick={() => handleNavClick(item.href)}
                      data-editable-href={`navigationItems[${idx}].href`}
                      data-href={item.href}
                      className="w-full justify-start text-card-foreground hover:bg-accent hover:text-accent-foreground"
                    >
                      {getIcon(item.icon)}
                      <span data-editable={`navigationItems[${idx}].label`} className="ml-3">
                        {item.label}
                      </span>
                    </Button>
                  ))}
                </nav>

                <div className="mt-8 pt-8 border-t border-border">
                  <Button
                    onClick={handleCtaClick}
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <span data-editable="ctaText">{config.ctaText}</span>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </section>
  );
}
