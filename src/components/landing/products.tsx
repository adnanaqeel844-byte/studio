import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Cloud, Database, Network, Server, Shield } from 'lucide-react';

const products = [
  {
    icon: <Cloud className="h-10 w-10 text-primary" />,
    name: 'Elastic Compute',
    description: 'Scalable virtual servers designed for any workload, from development to production.',
    price: 'Starting at $25/mo',
  },
  {
    icon: <Database className="h-10 w-10 text-primary" />,
    name: 'Managed Databases',
    description: 'High-performance, fully-managed SQL and NoSQL databases to power your applications.',
    price: 'Starting at $50/mo',
  },
  {
    icon: <Server className="h-10 w-10 text-primary" />,
    name: 'Kubernetes Engine',
    description: 'Deploy, manage, and scale containerized applications with our robust Kubernetes service.',
    price: 'Usage-based',
  },
  {
    icon: <Shield className="h-10 w-10 text-primary" />,
    name: 'Cloud Armor',
    description: 'Protect your infrastructure with enterprise-grade security, threat detection, and DDoS mitigation.',
    price: 'Contact Sales',
  },
  {
    icon: <Network className="h-10 w-10 text-primary" />,
    name: 'Global Load Balancing',
    description: 'Distribute traffic across your applications for high availability and optimal performance.',
    price: 'Starting at $18/mo',
  },
];


export function Products() {
  return (
    <section id="products" className="w-full py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Our Top Cloud Products</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A suite of powerful, integrated services to build and scale your business.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {products.map((product) => (
            <Card key={product.name} className="flex flex-col text-center items-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center">
                {product.icon}
                <CardTitle className="font-headline">{product.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{product.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                <p className="font-semibold text-primary">{product.price}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
