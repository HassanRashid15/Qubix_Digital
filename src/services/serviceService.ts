import { servicesData, Service } from '@/data/servicesData';

// Client-side service for fetching services data
export async function fetchServices(): Promise<Service[]> {
  // In a real application, this would fetch from an API
  // For now, return the data directly from the data file
  return Object.values(servicesData);
}

export async function fetchServiceBySlug(slug: string): Promise<Service | null> {
  // In a real application, this would fetch from an API
  // For now, return the data directly from the data file
  return servicesData[slug] || null;
}

export async function fetchServicesServer(): Promise<Service[]> {
  // Server-side version that can be used in API routes
  return Object.values(servicesData);
}

export async function fetchServiceBySlugServer(slug: string): Promise<Service | null> {
  // Server-side version that can be used in API routes
  return servicesData[slug] || null;
}
