'use client';

import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Home, Users, Award } from 'lucide-react';

const DEFAULT_STATS = {
  title: 'Proven Track Record',
  subtitle: 'Excellence in Real Estate Since 2010',
  description:
    'Our commitment to exceptional service and market expertise has made us the trusted choice for property buyers and sellers.',
  statistics: [
    {
      id: '1',
      value: '2,500+',
      label: 'Properties Sold',
      description: 'Successfully closed transactions',
      icon: 'Home',
    },
    {
      id: '2',
      value: '98%',
      label: 'Client Satisfaction',
      description: 'Happy customers who recommend us',
      icon: 'Award',
    },
    {
      id: '3',
      value: '$850M+',
      label: 'Total Sales Volume',
      description: 'In property transactions completed',
      icon: 'TrendingUp',
    },
    {
      id: '4',
      value: '15',
      label: 'Years Experience',
      description: 'Serving the local community',
      icon: 'Users',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };

  const getIcon = (iconName: string) => {
    const iconProps = { className: 'h-8 w-8 text-primary' };
    switch (iconName) {
      case 'Home':
        return <Home {...iconProps} />;
      case 'Award':
        return <Award {...iconProps} />;
      case 'TrendingUp':
        return <TrendingUp {...iconProps} />;
      case 'Users':
        return <Users {...iconProps} />;
      default:
        return <Home {...iconProps} />;
    }
  };

  return (
    <section id="stats" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-6">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {config.statistics.map((stat, idx) => (
            <Card
              key={stat.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center">
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">{getIcon(stat.icon)}</div>
                </div>

                {/* Value */}
                <div className="mb-2">
                  <span
                    className="text-3xl sm:text-4xl font-bold text-primary"
                    data-editable={`statistics[${idx}].value`}
                  >
                    {stat.value}
                  </span>
                </div>

                {/* Label */}
                <h3 className="text-lg font-semibold mb-2">
                  <span data-editable={`statistics[${idx}].label`}>{stat.label}</span>
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground">
                  <span data-editable={`statistics[${idx}].description`}>{stat.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom accent */}
        <div className="mt-12 lg:mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full border border-primary/20">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Growing stronger every year</span>
          </div>
        </div>
      </div>
    </section>
  );
}
