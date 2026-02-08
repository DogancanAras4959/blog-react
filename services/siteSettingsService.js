const SiteSettingsRepository = require('../repositories/siteSettingsRepository');

const SiteSettingsService = {
  async getSettings() {
    return await SiteSettingsRepository.get();
  },
  async updateSettings(id, settings) {
    return await SiteSettingsRepository.update(id, settings);
  },
};

module.exports = SiteSettingsService;
