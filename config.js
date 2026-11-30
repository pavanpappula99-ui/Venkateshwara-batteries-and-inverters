/**
 * Venkateshwara Batteries and Inverters (వేంకటేశ్వర బ్యాటరీలు మరియు ఇన్వర్టర్లు)
 * Supabase Cloud Database Configuration
 * 
 * ============================================================================
 * INSTRUCTIONS:
 * 1. Go to your Supabase Project dashboard: https://supabase.com/dashboard
 * 2. Click "Project Settings" (gear icon) -> "API"
 * 3. Copy "Project URL" and paste it in SUPABASE_URL below.
 * 4. Copy "Project API Keys" -> "anon public" and paste it in SUPABASE_ANON_KEY below.
 * 5. Put your fixed shop login email in OWNER_EMAIL (the same one you created in Auth > Users).
 * 
 * IMPORTANT:
 * - Only use the "anon public" key here.
 * - NEVER put the "service_role" secret key here!
 * ============================================================================
 */
const CONFIG = {
  SUPABASE_URL: 'https://hqgdckjpjadlvuszgljq.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_UrkmRTzZrtw9u6-W075zdQ_sg08evsF',
  OWNER_EMAIL: '9491114111@venkateshwara.shop',
  SHOP_PROFILE: {
    name: 'pappula Rama Rao',
    contactNo: '9491114111',
    email1: 'rampappula99@gmail.com',
    email2: 'pavanpappula99@gmail.com'
  },
  // EMAILJS Configuration: Sends 6-digit OTP directly to chosen Gmail (rampappula99@gmail.com or pavanpappula99@gmail.com)
  // Free account at https://www.emailjs.com/ (200 free emails per month, no credit card required)
  EMAILJS: {
    SERVICE_ID: '',      // e.g. 'service_gmail' (create at EmailJS -> Email Services)
    TEMPLATE_ID: '',     // e.g. 'template_otp' (create at EmailJS -> Email Templates)
    PUBLIC_KEY: ''       // e.g. 'YOUR_PUBLIC_KEY' (found at EmailJS -> Account -> Public Key)
  }
};
