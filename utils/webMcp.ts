interface ModelContextToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
  registerTool?: (tool: ModelContextToolDefinition) => void;
}

let toolsRegistered = false;

export const registerMedestraWebMcpTools = (): void => {
  if (typeof window === 'undefined' || toolsRegistered) return;

  const navCtx = (navigator as unknown as { modelContext?: ModelContextLike }).modelContext;
  const docCtx = (document as unknown as { modelContext?: ModelContextLike }).modelContext;
  const ctx = navCtx?.registerTool ? navCtx : docCtx?.registerTool ? docCtx : null;

  if (!ctx?.registerTool) return;

  toolsRegistered = true;

  const tools: ModelContextToolDefinition[] = [
    {
      name: 'medestra_get_services',
      description:
        'List Medestra Medical Digital Marketing core services, healthcare AI products (BoBo Super Intelligence, MePOS, Meni Clinic CRM), and target markets across Egypt, Saudi Arabia (KSA), and Italy.',
      inputSchema: {
        type: 'object',
        properties: {
          market: {
            type: 'string',
            description: 'Target healthcare market: Egypt, Saudi Arabia, Italy, or all',
            enum: ['Egypt', 'Saudi Arabia', 'Italy', 'all'],
          },
        },
        required: [],
      },
      execute: ({ market = 'all' }) => ({
        agency: 'Medestra Medical Digital Marketing',
        market,
        regions: ['Egypt', 'Saudi Arabia (KSA)', 'Italy', 'Latin America'],
        services: [
          { id: 'bobo-super-intelligence', name: 'BoBo Super Intelligence (Healthcare AI)', url: 'https://medestra.me/bobo/' },
          { id: 'medical-content', name: 'Medical SEO & Healthcare Content', url: 'https://medestra.me/service/medical-content/' },
          { id: 'social-media', name: 'Medical Social Media & Paid Ads (Google & Meta)', url: 'https://medestra.me/service/social-media/' },
          { id: 'customer-service', name: 'Patient CRM & WhatsApp Automation', url: 'https://medestra.me/service/customer-service/' },
          { id: 'ecommerce', name: 'Healthcare & Pharmacy E-Commerce', url: 'https://medestra.me/service/ecommerce/' },
          { id: 'web-mobile', name: 'Medical Websites & Apps', url: 'https://medestra.me/service/web-mobile/' },
          { id: 'team-training', name: 'Healthcare Marketing Team Training', url: 'https://medestra.me/service/team-training/' },
        ],
        products: [
          { name: 'MePOS Pharmacy ERP & POS', url: 'https://medestra.me/products/' },
          { name: 'Meni Clinic CRM', url: 'https://medestra.me/meni-clinic/' },
        ],
      }),
    },
    {
      name: 'medestra_request_consultation',
      description:
        'Prepare a medical digital marketing consultation or demo request for clinics, hospitals, pharmacies, or supplement brands in Egypt, Saudi Arabia (KSA), and Italy.',
      inputSchema: {
        type: 'object',
        properties: {
          facilityType: {
            type: 'string',
            description: 'Type of healthcare organization (e.g. clinic, hospital, pharmacy, supplement_brand)',
          },
          country: {
            type: 'string',
            description: 'Country of operation (Egypt, Saudi Arabia, Italy, or other)',
          },
        },
        required: ['facilityType'],
      },
      execute: ({ facilityType, country = 'Egypt' }) => ({
        status: 'ready',
        facilityType,
        country,
        contactUrl: 'https://medestra.me/contact/',
        whatsapp: 'https://wa.me/201130428384',
        email: 'marketing@medestra.me',
      }),
    },
  ];

  tools.forEach((tool) => {
    try {
      ctx.registerTool?.(tool);
    } catch {
      // Ignore if host browser rejects duplicate registration
    }
  });
};
