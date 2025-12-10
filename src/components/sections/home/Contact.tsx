'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Ready to Find Your Dream Home?',
  subtitle: 'Contact our expert team today',
  description:
    "Whether you're buying, selling, or investing, our experienced real estate professionals are here to guide you through every step of your property journey.",
  formTitle: 'Get in Touch',
  formSubtitle: "Fill out the form below and we'll get back to you within 24 hours",
  submitText: 'Send Message',
  successMessage: "Thank you! We'll be in touch soon.",
  contactInfo: [
    {
      icon: 'MapPin',
      label: 'Visit Our Office',
      value: '123 Real Estate Boulevard, Downtown District, NY 10001',
    },
    {
      icon: 'Phone',
      label: 'Call Us Today',
      value: '+1 (555) 123-4567',
    },
    {
      icon: 'Mail',
      label: 'Email Us',
      value: 'info@dreamhomerealty.com',
    },
  ],
  officeHours: [
    'Monday - Friday: 9:00 AM - 7:00 PM',
    'Saturday: 10:00 AM - 5:00 PM',
    'Sunday: 12:00 PM - 4:00 PM',
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MapPin':
        return <MapPin className="h-6 w-6" />;
      case 'Phone':
        return <Phone className="h-6 w-6" />;
      case 'Mail':
        return <Mail className="h-6 w-6" />;
      default:
        return <MapPin className="h-6 w-6" />;
    }
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-6">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="bg-card text-card-foreground">
            <CardContent className="p-8">
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">
                  <span data-editable="formTitle">{config.formTitle}</span>
                </h3>
                <p className="text-muted-foreground">
                  <span data-editable="formSubtitle">{config.formSubtitle}</span>
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-primary text-primary-foreground p-6 rounded-lg text-center">
                  <div className="flex items-center justify-center mb-4">
                    <div className="bg-primary-foreground text-primary rounded-full p-2">
                      <Send className="h-6 w-6" />
                    </div>
                  </div>
                  <p className="text-lg font-semibold">
                    <span data-editable="successMessage">{config.successMessage}</span>
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  data-form-id="69395d41613f08caf30f7856"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-background text-foreground border-border"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-background text-foreground border-border"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="bg-background text-foreground border-border"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <label htmlFor="propertyType" className="block text-sm font-medium mb-2">
                        Property Interest
                      </label>
                      <select
                        id="propertyType"
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 bg-background text-foreground border border-border rounded-lg focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select Property Type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="investment">Investment</option>
                        <option value="luxury">Luxury</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-background text-foreground border-border"
                      placeholder="Tell us about your property needs..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    <span data-editable="submitText">{config.submitText}</span>
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="space-y-6">
              {config.contactInfo.map((info, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                    {getIcon(info.icon)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      <span data-editable={`contactInfo[${idx}].label`}>{info.label}</span>
                    </h4>
                    <p className="text-muted-foreground">
                      <span data-editable={`contactInfo[${idx}].value`}>{info.value}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Office Hours */}
            <Card className="bg-secondary text-secondary-foreground">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-accent text-accent-foreground p-2 rounded-lg mr-3">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold text-lg">Office Hours</h4>
                </div>
                <div className="space-y-2">
                  {config.officeHours.map((hours, idx) => (
                    <p key={idx} className="text-sm">
                      <span data-editable={`officeHours[${idx}]`}>{hours}</span>
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6 text-center">
                <h4 className="font-bold text-xl mb-2">Ready to Get Started?</h4>
                <p className="mb-4 opacity-90">
                  Schedule a consultation with one of our expert agents today.
                </p>
                <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
