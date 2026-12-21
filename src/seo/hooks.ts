'use client';

import { useEffect } from 'react';
import { SEOConfig } from './config';
import { updateDocumentMeta, generateStructuredData, injectStructuredData } from './utils';

export const useSEO = (config: Partial<SEOConfig> = {}) => {
  useEffect(() => {
    updateDocumentMeta(config);
    
    const structuredData = generateStructuredData(config);
    injectStructuredData(structuredData);
  }, [config]);
};

export const usePageSEO = (pageKey: string, additionalConfig: Partial<SEOConfig> = {}) => {
  useEffect(() => {
    const pageConfig = { page: pageKey, ...additionalConfig };
    updateDocumentMeta(pageConfig);
    
    const structuredData = generateStructuredData(pageConfig);
    injectStructuredData(structuredData);
  }, [pageKey, additionalConfig]);
};
