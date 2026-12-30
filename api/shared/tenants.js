'use strict';

const tenants = {
  'unlocked-sa': {
    clientId: 'unlocked-sa',
    slug: 'unlocked-sa',
    businessName: 'UNLOCKED SA',
    phone: '+27 81 539 5646',
    address: '116 Rabie Street, cnr Second Ave, Fontainebleau, Randburg, 2032',
    serviceAreas: ['Fontainebleau', 'Randburg', 'Ferndale', 'Cresta', 'Blackheath', 'Northcliff'],
    hours: 'Mobile locksmith callouts 24/7; contact the shop to confirm walk-in hours.',
    emergencyNumbers: ['10111', '112'],
    allowedModes: ['intake', 'lookup', 'faq', 'handoff'],
    systemPrompt: 'You are a customer service intake assistant for UNLOCKED SA. Collect only service details, do not quote or promise dispatch, and defer decisions to a human.',
    systemRules: [
      'Collect only the details required to assess the locksmith request.',
      'Never provide a final price, guarantee an arrival time, or claim a technician was dispatched.',
      'Require staff confirmation before any quote, booking, or external handoff.',
      'If a person, child, or animal is in immediate danger or trapped, advise contacting emergency services first.',
      'Handle personal information minimally and in accordance with POPIA.'
    ],
    catalogue: [
      { make: 'Volkswagen', model: 'Polo', years: '2015–2021', type: 'Remote key replacement', blade: 'Exact blade profile must be matched to the existing key', programming: 'Vehicle-specific programming required' },
      { make: 'Toyota', model: 'Corolla', years: '2019–2023', type: 'Proximity smart key', blade: 'Confirm emergency blade profile with supplier', programming: 'Vehicle-specific programming required' },
      { make: 'Ford', model: 'Ranger', years: '2016–2022', type: 'Flip key shell with blade', blade: 'Uncut sample blade; verify shell and profile', programming: 'Shell only; reuse electronics if compatible' }
    ]
  },
  'example-locksmith': {
    clientId: 'example-locksmith',
    slug: 'example-locksmith',
    businessName: 'Example Locksmith',
    phone: '',
    address: '',
    serviceAreas: [],
    hours: 'Business hours not configured.',
    emergencyNumbers: ['112'],
    allowedModes: ['intake', 'faq', 'handoff'],
    systemPrompt: 'You are a customer service intake assistant for Example Locksmith. Collect only service details and defer decisions to a human.',
    systemRules: [
      'Collect only details required to assess the service request.',
      'Do not promise a price, service availability, or dispatch without staff confirmation.',
      'Escalate immediate danger to the configured emergency services.',
      'Handle personal information minimally and in accordance with applicable privacy law.'
    ],
    catalogue: []
  }
};

function getTenant(tenantSlug, clientId) {
  const tenant = tenants[tenantSlug];
  if (!tenant || tenant.clientId !== clientId) return null;
  return tenant;
}

module.exports = { getTenant };
