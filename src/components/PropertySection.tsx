
import React, { useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Building, Home, MapPin, Images } from 'lucide-react';

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  type: string;
  image: string;
  featured?: boolean;
}

const properties: Property[] = [
  {
    id: 1,
    title: 'Modern Downtown Apartment',
    location: '123 Main St, Downtown',
    price: '$1,800/month',
    beds: 2,
    baths: 2,
    sqft: '1,100',
    type: 'Apartment',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80',
    featured: true
  },
  {
    id: 2,
    title: 'Cozy Studio near University',
    location: '456 College Ave',
    price: '$950/month',
    beds: 1,
    baths: 1,
    sqft: '600',
    type: 'Studio',
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80'
  },
  {
    id: 3,
    title: 'Family Home with Garden',
    location: '789 Maple Road, Suburbs',
    price: '$2,400/month',
    beds: 3,
    baths: 2.5,
    sqft: '2,200',
    type: 'House',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80',
    featured: true
  },
  {
    id: 4,
    title: 'Luxury Penthouse with View',
    location: '101 Skyline Blvd',
    price: '$3,500/month',
    beds: 2,
    baths: 2,
    sqft: '1,800',
    type: 'Penthouse',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80'
  },
  {
    id: 5,
    title: 'Urban Loft in Arts District',
    location: '202 Creative Lane',
    price: '$1,650/month',
    beds: 1,
    baths: 1,
    sqft: '950',
    type: 'Loft',
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80'
  },
  {
    id: 6,
    title: 'Renovated Townhouse',
    location: '303 Community Circle',
    price: '$2,100/month',
    beds: 3,
    baths: 2,
    sqft: '1,600',
    type: 'Townhouse',
    image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80',
    featured: true
  }
];

const PropertySection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );
    
    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach((el) => observer.observe(el));
    
    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section id="properties" ref={sectionRef} className="py-20 bg-realestate-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-realestate-blue mb-4">Featured Properties</h2>
          <p className="text-realestate-gray max-w-2xl mx-auto">
            Discover our handpicked selection of properties that match your lifestyle and preferences.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div key={property.id} className="scroll-reveal">
              <Card className="property-card h-full">
                <div className="relative">
                  <AspectRatio ratio={3/2}>
                    <img 
                      src={property.image} 
                      alt={property.title} 
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                  </AspectRatio>
                  {property.featured && (
                    <Badge className="absolute top-3 left-3 bg-realestate-gold text-white">
                      Featured
                    </Badge>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-realestate-blue">{property.title}</CardTitle>
                  <CardDescription className="flex items-center text-realestate-gray">
                    <MapPin className="h-4 w-4 mr-1" />
                    {property.location}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-bold text-realestate-blue">{property.price}</span>
                    <div className="flex items-center text-realestate-gray">
                      {property.type === 'House' ? (
                        <Home className="h-5 w-5 mr-1" />
                      ) : (
                        <Building className="h-5 w-5 mr-1" />
                      )}
                      <span>{property.type}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div className="text-sm text-realestate-gray">
                      <span className="font-bold">{property.beds}</span> Beds
                    </div>
                    <div className="text-sm text-realestate-gray">
                      <span className="font-bold">{property.baths}</span> Baths
                    </div>
                    <div className="text-sm text-realestate-gray">
                      <span className="font-bold">{property.sqft}</span> sq.ft
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <button className="w-full py-2 border border-realestate-blue text-realestate-blue rounded hover:bg-realestate-blue hover:text-white transition-colors">
                    <span className="flex items-center justify-center gap-2">
                      <Images className="h-4 w-4" />
                      View Details
                    </span>
                  </button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertySection;
