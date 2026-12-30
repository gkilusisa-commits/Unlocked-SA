'use strict';

function yearMatches(years, requestedYear) {
  if (!requestedYear) return true;
  const range = years.match(/(\d{4})\s*[–-]\s*(\d{4})/);
  if (!range) return years.includes(requestedYear);
  return Number(requestedYear) >= Number(range[1]) && Number(requestedYear) <= Number(range[2]);
}

function createCatalogueAdapter(tenant) {
  return {
    async find({ make, model, year }) {
      // TODO: replace the tenant fixture with the approved supplier catalogue or inventory DB.
      const matches = tenant.catalogue.filter(item =>
        item.make.toLowerCase() === make.toLowerCase() &&
        item.model.toLowerCase() === model.toLowerCase() &&
        yearMatches(item.years, year)
      );
      return matches;
    }
  };
}

function createHandoffAdapter() {
  return {
    async prepare(job) {
      // TODO: persist an operator-approved handoff and connect CRM/WhatsApp Business webhooks.
      return { accepted: false, state: 'awaiting_operator', job };
    }
  };
}

module.exports = { createCatalogueAdapter, createHandoffAdapter };
