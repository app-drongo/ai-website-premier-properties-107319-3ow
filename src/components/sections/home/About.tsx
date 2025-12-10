'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Users, Home, TrendingUp, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  title: 'About Premier Properties',
  subtitle: 'Excellence in Real Estate Since 2008',
  description:
    "Premier Properties has been the trusted name in luxury real estate for over 15 years. Our team of experienced professionals is dedicated to providing exceptional service, whether you're buying your first home or selling a multi-million dollar estate.",
  imageUrl:
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1200&auto=format&fit=crop',
  imageAlt: 'Professional real estate team in modern office',
  ctaText: 'View Our Properties',
  ctaHref: '#properties',
  features: [
    {
      icon: 'Award',
      title: '15+ Years Experience',
      description: 'Proven track record in luxury real estate markets',
    },
    {
      icon: 'Users',
      title: 'Expert Team',
      description: 'Licensed professionals dedicated to your success',
    },
    {
      icon: 'Home',
      title: 'Premium Properties',
      description: 'Curated selection of exceptional homes and estates',
    },
  ],
  stats: [
    {
      number: '500+',
      label: 'Properties Sold',
    },
    {
      number: '$2.5B+',
      label: 'Total Sales Volume',
    },
    {
      number: '98%',
      label: 'Client Satisfaction',
    },
  ],
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Award: Award,
      Users: Users,
      Home: Home,
      TrendingUp: TrendingUp,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Award;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="about" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Content Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                <span data-editable="subtitle">{config.subtitle}</span>
              </Badge>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                <span data-editable="title">{config.title}</span>
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {config.features.map((feature, idx) => (
                <Card
                  key={idx}
                  className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">{getIcon(feature.icon)}</div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-lg">
                          <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                        </h3>
                        <p className="text-muted-foreground">
                          <span data-editable={`features[${idx}].description`}>
                            {feature.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-8 border-t border-border">
              {config.stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary">
                    <span data-editable={`stats[${idx}].number`}>{stat.number}</span>
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 group"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Image Side */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl bg-muted">
              <Image
                src={config.imageUrl}
                alt={config.imageAlt}
                data-editable-src="imageUrl"
                width={600}
                height={700}
                className="object-cover w-full h-[500px] lg:h-[600px]"
                priority
              />

              {/* Overlay Card */}
              <Card className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur-sm border-border">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <TrendingUp className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Market Leaders</h4>
                      <p className="text-muted-foreground">Trusted by clients across the region</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
