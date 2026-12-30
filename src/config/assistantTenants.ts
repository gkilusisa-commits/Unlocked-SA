export type AssistantMode = 'intake' | 'lookup' | 'faq' | 'handoff';

export type AssistantTenantConfig = {
  clientId: string;
  tenantSlug: string;
  businessName: string;
  contact: {
    phone: string;
    tel: string;
    whatsapp?: string;
  };
  serviceAreas: string[];
  hours: string;
  emergencyNumbers: string[];
  allowedModes: AssistantMode[];
  theme: {
    accent: string;
    accentContrast: string;
    surface: string;
  };
};

export const unlockedSaAssistant: AssistantTenantConfig = {
  clientId: 'unlocked-sa',
  tenantSlug: 'unlocked-sa',
  businessName: 'UNLOCKED SA',
  contact: {
    phone: '+27 81 539 5646',
    tel: 'tel:+27815395646',
    whatsapp: 'https://wa.me/27815395646'
  },
  serviceAreas: ['Fontainebleau', 'Randburg', 'nearby Randburg areas'],
  hours: 'Mobile locksmith callouts: 24/7. Contact the shop to confirm walk-in hours.',
  emergencyNumbers: ['10111', '112'],
  allowedModes: ['intake', 'lookup', 'faq', 'handoff'],
  theme: {
    accent: '#2161dc',
    accentContrast: '#ffffff',
    surface: '#ffffff'
  }
};

export const assistantTenantTemplate: AssistantTenantConfig = {
  clientId: 'replace-with-client-id',
  tenantSlug: 'replace-with-tenant-slug',
  businessName: 'Your business name',
  contact: { phone: '', tel: '' },
  serviceAreas: [],
  hours: 'Set the public service hours',
  emergencyNumbers: [],
  allowedModes: ['intake', 'faq', 'handoff'],
  theme: {
    accent: '#2855c5',
    accentContrast: '#ffffff',
    surface: '#ffffff'
  }
};
