const env = import.meta.env;

export const contact = {
  whatsappNumber: env.PUBLIC_CONTACT_WHATSAPP_NUMBER || "6285771826637",
  whatsappDisplay: env.PUBLIC_CONTACT_WHATSAPP_DISPLAY || "+62 857-7182-6637",
  email: env.PUBLIC_CONTACT_EMAIL || "halo@surupan.tech",
};

export const social = {
  github: env.PUBLIC_SOCIAL_GITHUB_URL || "https://github.com",
  linkedin: env.PUBLIC_SOCIAL_LINKEDIN_URL || "https://linkedin.com",
  instagram: env.PUBLIC_SOCIAL_INSTAGRAM_URL || "https://instagram.com",
};
