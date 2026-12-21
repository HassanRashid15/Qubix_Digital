'use client';

import { useEffect } from 'react';
import { SEOConfig } from '../config';
import { updateDocumentMeta, generateStructuredData, injectStructuredData } from '../utils';

interface SEOHeadProps {
  config: Partial<SEOConfig>;
  structuredData?: object;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ config, structuredData }) => {
  useEffect(() => {
    updateDocumentMeta(config);
    
    const defaultStructuredData = generateStructuredData(config);
    const finalStructuredData = structuredData || defaultStructuredData;
    injectStructuredData(finalStructuredData);
  }, [config, structuredData]);

  return null;
};
