import { jobPositions, benefitsData, coreValuesData, JobPosition } from '@/data/careersData';

// Client-side service for fetching careers data
export async function fetchJobPositions(): Promise<JobPosition[]> {
  // In a real application, this would fetch from an API
  // For now, return the data directly from the data file
  return jobPositions;
}

export async function fetchJobById(id: number): Promise<JobPosition | null> {
  // In a real application, this would fetch from an API
  // For now, return the data directly from the data file
  return jobPositions.find(job => job.id === id) || null;
}

export async function fetchBenefits() {
  return benefitsData;
}

export async function fetchCoreValues() {
  return coreValuesData;
}

// Server-side versions that can be used in API routes
export async function fetchJobPositionsServer(): Promise<JobPosition[]> {
  return jobPositions;
}

export async function fetchJobByIdServer(id: number): Promise<JobPosition | null> {
  return jobPositions.find(job => job.id === id) || null;
}

export async function fetchBenefitsServer() {
  return benefitsData;
}

export async function fetchCoreValuesServer() {
  return coreValuesData;
}
