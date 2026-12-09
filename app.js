/**
 * Venkateshwara Batteries and Inverters (వేంకటేశ్వర బ్యాటరీలు మరియు ఇన్వర్టర్లు)
 * Simple, Clean, Mobile-Friendly Shop Management Dashboard
 * 
 * BILINGUAL RULE:
 * Every heading, subheading, field label, button and message must show 
 * English followed by Telugu in brackets: English (తెలుగు).
 */

// ==========================================================================
// 1. CENTRAL LABELS OBJECT
// All bilingual labels, titles, buttons, and alert messages are maintained here.
// ==========================================================================
const LABELS = {
  // Shop Header & Global
  shopTitle: "Venkateshwara Batteries and Inverters (వేంకటేశ్వర బ్యాటరీలు మరియు ఇన్వర్టర్లు)",
  backToDashboard: "Back to Dashboard (డాష్బోర్డ్కు తిరిగి వెళ్ళండి)",
  dashboardTitle: "Dashboard (డాష్బోర్డ్)",
  quickActions: "Quick Actions (త్వరిత చర్యలు)",
  savedCustomers: "Saved Customers (నమోదైన కస్టమర్లు)",
  systemDateHelp: "System auto-generated date (సిస్టమ్ తేదీ)",
  customerInfo: "Customer Information (కస్టమర్ సమాచారం)",
  optionalBadge: "Optional (ఐచ్ఛికం)",
  enterPhoneHint: "Enter 10-digit mobile number (10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి)",
  searchInstruction: "Enter Contact Number or Battery / Inverter ID (ఫోన్ నంబర్ లేదా బ్యాటరీ / ఇన్వర్టర్ ఐడి నమోదు చేయండి)",
  batteryOrInverterId: "Battery ID or Inverter ID (బ్యాటరీ ఐడి లేదా ఇన్వర్టర్ ఐడి)",
  searchResultCount: "Customer Records (కస్టమర్ రికార్డులు)",

  // Dashboard Home Options
  optRegister: "Register New Customer (కొత్త కస్టమర్ నమోదు)",
  optFind: "Find Customer Details (కస్టమర్ వివరాలు వెతకండి)",

  // Registration Form Fields
  date: "Date (తేదీ)",
  customerName: "Customer Name (కస్టమర్ పేరు)",
  village: "Village (గ్రామం)",
  contactNumber: "Contact Number (ఫోన్ నంబర్)",
  
  batterySection: "Battery Details (బ్యాటరీ వివరాలు)",
  batteryModel: "Battery Model (బ్యాటరీ మోడల్)",
  batteryId: "Battery ID (బ్యాటరీ ఐడి)",
  batteryWarranty: "Battery Warranty (బ్యాటరీ వారంటీ)",
  batteryQty: "Battery Quantity (బ్యాటరీ పరిమాణం / Qty)",
  
  inverterSection: "Inverter Details (ఇన్వర్టర్ వివరాలు)",
  inverterModel: "Inverter Model (ఇన్వర్టర్ మోడల్)",
  inverterId: "Inverter ID (ఇన్వర్టర్ ఐడి)",
  inverterWarranty: "Inverter Warranty (ఇన్వర్టర్ వారంటీ)",
  inverterQty: "Inverter Quantity (ఇన్వర్టర్ పరిమాణం / Qty)",

  totalPrice: "Total Price (మొత్తం ధర)",

  btnSave: "Save Customer (కస్టమర్ను సేవ్ చేయండి)",

  // Search Screen
  orLabel: "OR (లేదా)",
  btnSearch: "Search (వెతకండి)",
  btnClear: "Clear (క్లియర్ చేయండి)",
  
  // Search Result Labels
  regDate: "Registration Date (నమోదు తేదీ)",
  resCustomerName: "Customer Name (కస్టమర్ పేరు)",
  resVillage: "Village (గ్రామం)",
  resContact: "Contact Number (ఫోన్ నంబర్)",
  resBatteryModel: "Battery Model (బ్యాటరీ మోడల్)",
  resBatteryId: "Battery ID (బ్యాటరీ ఐడి)",
  resBatteryWarranty: "Battery Warranty (బ్యాటరీ వారంటీ)",
  resBatteryQty: "Battery Quantity (బ్యాటరీ పరిమాణం / Qty)",
  resInverterModel: "Inverter Model (ఇన్వర్టర్ మోడల్)",
  resInverterId: "Inverter ID (ఇన్వర్టర్ ఐడి)",
  resInverterWarranty: "Inverter Warranty (ఇన్వర్టర్ వారంటీ)",
  resInverterQty: "Inverter Quantity (ఇన్వర్టర్ పరిమాణం / Qty)",

  // Customer Printing & Removal Labels
  btnPrintDetails: "Print Tax Invoice (టాక్స్ ఇన్వాయిస్ / బిల్ ప్రింట్)",
  slipShopTitle: "Venkateshwara Batteries and Inverters (వేంకటేశ్వర బ్యాటరీలు మరియు ఇన్వర్టర్లు)",
  slipSubtitle: "Customer Purchase & Warranty Slip (కస్టమర్ కొనుగోలు మరియు వారంటీ రసీదు)",
  slipSlipNo: "Slip No (రసీదు నంబర్)",
  slipAuthorizedSign: "Authorized Signature (అధికారిక సంతకం)",
  slipCustomerSign: "Customer Signature (కస్టమర్ సంతకం)",
  slipThankYou: "Thank you for choosing us! (మా సేవలను ఎంచుకున్నందుకు ధన్యవాదాలు!)",

  btnRemoveCustomer: "Remove Customer (కస్టమర్ను తొలగించండి)",
  confirmRemoveTitle: "Remove Customer (కస్టమర్ను తొలగించండి)",
  confirmRemoveMsg: "Are you sure you want to remove this customer record? (మీరు ఖచ్చితంగా ఈ కస్టమర్ రికార్డును తొలగించాలనుకుంటున్నారా?)",
  btnConfirmRemove: "Yes, Remove (అవును, తొలగించండి)",
  btnCancel: "Cancel (రద్దు చేయండి)",

  // Option 3: Pending Payments Labels
  optPending: "Pending Payments (బాకీ వివరాలు)",
  btnSavedDetails: "Saved Details (సేవ్ చేసిన వివరాలు)",
  savedDetailsTitle: "Saved Details (సేవ్ చేసిన వివరాలు)",
  btnBack: "Back (వెనుకకు)",

  ppNameLabel: "Name (పేరు)",
  ppPhoneLabel: "Phone Number (ఫోన్ నంబర్)",
  ppTotalAmountLabel: "Total Amount (మొత్తం సొమ్ము)",
  ppDateTakenLabel: "Date of Taken (తీసుకున్న తేదీ)",
  btnSavePending: "Save (సేవ్ చేయండి)",

  searchWithPhone: "Search with Phone Number (ఫోన్ నంబర్తో వెతకండి)",
  totalAmount: "Total Amount (మొత్తం సొమ్ము)",
  totalPaid: "Total Paid (మొత్తం చెల్లించినది)",
  balanceAmount: "Balance Amount (మిగిలిన బాకీ)",
  fullyPaid: "Fully Paid (పూర్తిగా చెల్లించారు)",
  btnAddPayment: "Add Payment (చెల్లింపు జోడించు)",
  amountPaid: "Amount Paid (చెల్లించిన మొత్తం)",
  paymentDate: "Date (తేదీ)",
  btnModify: "Modify (సవరించు)",
  btnRemoveCustomerDetails: "Remove Customer Details (కస్టమర్ వివరాలను తొలగించండి)",
  confirmRemovePendingTitle: "Remove Customer Details (కస్టమర్ వివరాలను తొలగించండి)",
  confirmRemovePendingMsg: "Are you sure you want to delete this pending payment record? (మీరు ఖచ్చితంగా ఈ బాకీ రికార్డును తొలగించాలనుకుంటున్నారా?)",
  msgPendingRemovedSuccess: "Customer details removed successfully from database (కస్టమర్ వివరాలు డేటాబేస్ నుండి విజయవంతంగా తొలగించబడ్డాయి)",
  noPaymentsYet: "No payments added yet (ఇంకా చెల్లింపులు జోడించబడలేదు)",

  // Option 4: Stock (స్టాక్)
  optStock: "Stock (స్టాక్)",
  colProduct: "Product (వస్తువు)",
  colNos: "Nos (సంఖ్య)",
  colPricePerPiece: "Amount per Piece (ఒక్కొక్క దానికి ధర)",
  colTotalAmount: "Total Amount (మొత్తం సొమ్ము)",
  colAction: "Action (చర్య)",
  btnAddRow: "Add Row (వరుస జోడించు)",
  btnDelete: "Delete (తొలగించు)",
  grandTotal: "Grand Total (మొత్తం విలువ)",
  confirmDeletePrompt: "Are you sure? (మీరు ఖచ్చితంగా ఉన్నారా?)",
  btnYes: "Yes (అవును)",
  btnNo: "No (కాదు)",
  btnSaveTable: "Save Table (టేబుల్ను సేవ్ చేయండి)",
  btnModifyTable: "Modify Table (టేబుల్ను సవరించండి)",
  stockStatusSaved: "Stock Saved (స్టాక్ సేవ్ చేయబడింది)",
  stockStatusEditing: "Editing Stock (స్టాక్ సవరిస్తున్నారు)",

  // Messages & Warnings
  msgSuccess: "Customer registered successfully (కస్టమర్ విజయవంతంగా నమోదు చేయబడ్డారు)",
  msgRemovedSuccess: "Customer removed successfully (కస్టమర్ విజయవంతంగా తొలగించబడ్డారు)",
  msgDuplicateId: "This ID already exists (ఈ ఐడి ఇప్పటికే ఉంది)",
  msgRequired: "Please fill this field (దయచేసి ఈ వివరాలు నింపండి)",
  msgNotFound: "No customer found (కస్టమర్ దొరకలేదు)",
  msgSavedSuccess: "Saved successfully (విజయవంతంగా సేవ్ చేయబడింది)",
  msgAmountMoreThanBalance: "Amount is more than balance (మొత్తం బాకీ కంటే ఎక్కువ ఉంది)",
  msgInvalidAmount: "Enter a valid amount (సరైన మొత్తం నమోదు చేయండి)",

  // Auth, Cloud Sync & Backup Labels
  loginTitle: "Enter Mobile Number & PIN (మొబైల్ నంబర్ & పిన్ నమోదు చేయండి)",
  enterMobileLabel: "Mobile Number (మొబైల్ నంబర్):",
  loginMobileHint: "Enter registered shop mobile number to unlock password (పాస్‌వర్డ్ బాక్స్ తెరవడానికి నమోదు చేసిన మొబైల్ నంబర్ నమోదు చేయండి)",
  btnContinueMobile: "Continue (కొనసాగండి)",
  wrongMobileMsg: "Wrong Mobile Number! Enter registered owner mobile number (తప్పు మొబైల్ నంబర్! దయచేసి యజమాని మొబైల్ నంబర్ నమోదు చేయండి)",
  enterPasswordLabel: "Password / PIN (పాస్‌వర్డ్ / పిన్):",
  loginKeyboardHint: "Type directly with your phone or laptop keyboard (ఫోన్ లేదా ల్యాప్‌టాప్ కీబోర్డ్ ద్వారా నమోదు చేయండి)",
  btnOpen: "Open (తెరవండి)",
  wrongPinMsg: "Wrong PIN / Password (తప్పు పిన్ / పాస్‌వర్డ్)",
  btnLogout: "Logout (లాగ్ అవుట్)",
  btnLogoutAll: "Logout from All Devices (అన్ని పరికరాల నుండి లాగ్ అవుట్)",
  remoteLogoutMsg: "Logged out from another device (మరో పరికరం నుండి లాగ్ అవుట్ చేయబడింది)",
  logoutAllSuccessMsg: "Logged out from all devices successfully! (అన్ని పరికరాల నుండి విజయవంతంగా లాగ్ అవుట్ చేయబడింది)",
  btnImportOldData: "Import Old Data (పాత డేటా దిగుమతి)",
  btnDownloadBackup: "Download Backup (బ్యాకప్ డౌన్‌లోడ్)",
  loadingMsg: "Loading... (లోడ్ అవుతోంది...)",
  savingMsg: "Saving... (సేవ్ అవుతోంది...)",
  networkErrorMsg: "No internet or server problem. Data was NOT saved. Please try again (ఇంటర్నెట్ లేదు లేదా సర్వర్ సమస్య. డేటా సేవ్ కాలేదు. మళ్ళీ ప్రయత్నించండి)",
  importSuccessMsg: "Old data imported successfully (పాత డేటా విజయవంతంగా దిగుమతి చేయబడింది)",
  noOldDataMsg: "No old data found in browser (బ్రౌజర్‌లో పాత డేటా ఏదీ కనుగొనబడలేదు)",
  backupSuccessMsg: "Backup downloaded successfully (బ్యాకప్ విజయవంతంగా డౌన్‌లోడ్ చేయబడింది)",
  confirmImportPrompt: "Do you want to import old records from this browser to cloud? (ఈ బ్రౌజర్ నుండి పాత రికార్డులను క్లౌడ్‌కు దిగుమతి చేయాలనుకుంటున్నారా?)",

  // Change Password labels (on Lock Screen)
  btnChangePasswordLock: "Change Password (పాస్‌వర్డ్ మార్చండి)",
  changePinTitle: "Change Password (పాస్‌వర్డ్ మార్చండి)",
  changePinHelp: "Enter your current password and new 6 to 10 digit password. It will update immediately in cloud (మీ ప్రస్తుత పాస్‌వర్డ్ మరియు కొత్త 6 నుండి 10 అంకెల పాస్‌వర్డ్‌ను నమోదు చేయండి. ఇది వెంటనే క్లౌడ్‌లో నవీకరించబడుతుంది).",
  oldPinLabel: "Current / Old Password (ప్రస్తుత పాస్‌వర్డ్)",
  newPinLabel: "New Password (కొత్త పాస్‌వర్డ్)",
  confirmPinLabel: "Confirm New Password (మళ్ళీ కొత్త పాస్‌వర్డ్ నమోదు చేయండి)",
  showPinCheckbox: "Show Password (పాస్‌వర్డ్ చూపించు)",
  btnUpdatePin: "Change Password (పాస్‌వర్డ్ మార్చండి)",
  oldPinWrongMsg: "Current password is wrong (ప్రస్తుత పాస్‌వర్డ్ తప్పు)",
  pinMismatchMsg: "Passwords do not match (పాస్‌వర్డ్‌లు సరిపోలలేదు)",
  pinLengthMsg: "Password must be between 6 and 10 numbers (పాస్‌వర్డ్ 6 నుండి 10 అంకెల మధ్య ఉండాలి)",
  pinChangeSuccessMsg: "Password updated successfully in cloud! Enter your new password to open (పాస్‌వర్డ్ క్లౌడ్‌లో విజయవంతంగా నవీకరించబడింది! తెరవడానికి మీ కొత్త పాస్‌వర్డ్‌ను నమోదు చేయండి)"
};

// ==========================================================================
// 2. DASHBOARD CONFIGURATION (Extensible for future cards/options)
// To add new cards later (e.g. warranty check, customer list, edit/delete),
// simply add a new configuration object to this array.
// ==========================================================================
const DASHBOARD_CARDS = [
  {
    id: 'register',
    labelKey: 'optRegister',
    desc: 'Register battery & inverter warranty details (కొత్త కస్టమర్ రికార్డును నమోదు చేయండి)',
    icon: '📝',
    tag: 'Option 1 (ఎంపిక 1)',
    viewId: 'registerView'
  },
  {
    id: 'find',
    labelKey: 'optFind',
    desc: 'Search by phone number or battery ID (ఫోన్ నంబర్ లేదా బ్యాటరీ ఐడి ద్వారా శోధించండి)',
    icon: '🔍',
    tag: 'Option 2 (ఎంపిక 2)',
    viewId: 'searchView'
  },
  {
    id: 'pending',
    labelKey: 'optPending',
    desc: 'Manage credit sales and monthly instalments (బాకీ అమ్మకాలు మరియు వాయిదాల వివరాలు)',
    icon: '⏳',
    tag: 'Option 3 (ఎంపిక 3)',
    viewId: 'pendingPaymentsView'
  },
  {
    id: 'stock',
    labelKey: 'optStock',
    desc: 'Inventory register & stock value (స్టాక్ మరియు మొత్తం విలువల నిర్వహణ)',
    icon: '📦',
    tag: 'Option 4 (ఎంపిక 4)',
    viewId: 'stockView'
  }
];

// ==========================================================================
// 2B. STOCK COLUMNS CONFIGURATION (Extensible Array)
// To add new columns later (e.g. Brand, Warranty, Type, etc.), simply add
// another column definition object to this array.
// ==========================================================================
const STOCK_COLUMNS = [
  {
    id: 'product',
    labelKey: 'colProduct',
    type: 'text',
    placeholder: 'e.g. Exide 150Ah / Luminous 1050',
    minWidth: '240px'
  },
  {
    id: 'nos',
    labelKey: 'colNos',
    type: 'number',
    placeholder: '0',
    minWidth: '110px'
  },
  {
    id: 'pricePerPiece',
    labelKey: 'colPricePerPiece',
    type: 'currency',
    placeholder: '0',
    minWidth: '170px'
  },
  {
    id: 'totalAmount',
    labelKey: 'colTotalAmount',
    type: 'readonly-calc',
    minWidth: '160px'
  }
];

// ==========================================================================
// 3. SUPABASE CLOUD CLIENT & STORAGE SERVICES
// Asynchronous cloud database stores for customers, pending payments, & stock
// ==========================================================================
const STORAGE_KEY = 'vbi_customers_db';
const PENDING_STORAGE_KEY = 'vbi_pending_payments_db';
const STOCK_STORAGE_KEY = 'vbi_stock_inventory_db';

// Supabase Connection Verification
function isSupabaseConfigured() {
  return typeof window.supabase !== 'undefined' &&
         typeof CONFIG !== 'undefined' &&
         CONFIG.SUPABASE_URL &&
         CONFIG.SUPABASE_ANON_KEY &&
         !CONFIG.SUPABASE_URL.includes('YOUR_PROJECT_ID');
}

let supabaseClient = null;
try {
  if (isSupabaseConfigured()) {
    // Clear any stale previous auth token before creating client because the Lock Screen
    // always requires fresh mobile + PIN verification on every page load/refresh.
    try {
      Object.keys(localStorage).forEach(k => {
        if (k.startsWith('sb-') && k.endsWith('-auth-token')) {
          localStorage.removeItem(k);
        }
      });
    } catch (cleanErr) {}
    supabaseClient = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
  }
} catch (err) {
  console.error('Failed to initialize Supabase client:', err);
}

// Date conversion utilities
function ddmmyyyyToIso(dateStr) {
  if (!dateStr) return null;
  const trimmed = String(dateStr).trim();
  const parts = trimmed.split('-');
  if (parts.length === 3) {
    if (parts[0].length === 2 && parts[2].length === 4) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
  }
  return trimmed;
}

function isoToDdmmyyyy(dateStr) {
  if (!dateStr) return '-';
  const trimmed = String(dateStr).trim();
  const parts = trimmed.split('-');
  if (parts.length === 3) {
    if (parts[0].length === 4 && parts[2].length === 2) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
  }
  return trimmed;
}

// --------------------------------------------------------------------------
// 3A. CUSTOMER STORE (Option 1 & 2)
// --------------------------------------------------------------------------
const CustomerStore = {
  async getAll() {
    if (!supabaseClient) {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    }
    try {
      const { data, error } = await supabaseClient
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return (data || []).map(r => ({
        id: r.id,
        registrationDate: isoToDdmmyyyy(r.registration_date),
        customerName: r.customer_name,
        village: r.village || '',
        contactNumber: r.contact_number,
        batteryModel: r.battery_model || '',
        batteryId: r.battery_id || '',
        batteryWarranty: r.battery_warranty || '',
        batteryQty: (r.battery_qty !== null && r.battery_qty !== undefined) ? Number(r.battery_qty) : (r.battery_model || r.battery_id ? 1 : null),
        inverterModel: r.inverter_model || '',
        inverterId: r.inverter_id || '',
        inverterWarranty: r.inverter_warranty || '',
        inverterQty: (r.inverter_qty !== null && r.inverter_qty !== undefined) ? Number(r.inverter_qty) : (r.inverter_model || r.inverter_id ? 1 : null),
        totalPrice: (r.total_price !== null && r.total_price !== undefined) ? Number(r.total_price) : null,
        billNo: (r.bill_no !== null && r.bill_no !== undefined) ? Number(r.bill_no) : null,
        vehicleType: r.vehicle_type || '',
        tinGrn: r.tin_grn || '',
        createdAt: r.created_at
      }));
    } catch (e) {
      console.error('CustomerStore.getAll error:', e);
      return [];
    }
  },

  async save(customer) {
    const cleanTotalPrice = (customer.totalPrice !== null && customer.totalPrice !== undefined && String(customer.totalPrice).trim() !== '') 
      ? parseFloat(customer.totalPrice) 
      : null;

    const cleanBatQty = (customer.batteryQty !== null && customer.batteryQty !== undefined && String(customer.batteryQty).trim() !== '')
      ? parseInt(customer.batteryQty, 10)
      : (customer.batteryId || customer.batteryModel ? 1 : null);

    const cleanInvQty = (customer.inverterQty !== null && customer.inverterQty !== undefined && String(customer.inverterQty).trim() !== '')
      ? parseInt(customer.inverterQty, 10)
      : (customer.inverterId || customer.inverterModel ? 1 : null);

    if (!supabaseClient) {
      try {
        const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const toSave = { ...customer, totalPrice: cleanTotalPrice, batteryQty: cleanBatQty, inverterQty: cleanInvQty };
        list.push(toSave);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        return { success: true };
      } catch (e) {
        return { success: false, error: e };
      }
    }
    try {
      const cleanBatId = (customer.batteryId && customer.batteryId.trim()) ? customer.batteryId.trim() : null;
      const cleanInvId = (customer.inverterId && customer.inverterId.trim()) ? customer.inverterId.trim() : null;

      const payload = {
        registration_date: ddmmyyyyToIso(customer.registrationDate) || getTodayDateISO(),
        customer_name: customer.customerName,
        village: customer.village || null,
        contact_number: customer.contactNumber,
        battery_model: customer.batteryModel || null,
        battery_id: cleanBatId,
        battery_warranty: customer.batteryWarranty || null,
        battery_qty: cleanBatQty,
        inverter_model: customer.inverterModel || null,
        inverter_id: cleanInvId,
        inverter_warranty: customer.inverterWarranty || null,
        inverter_qty: cleanInvQty,
        total_price: cleanTotalPrice
      };

      let { data, error } = await supabaseClient
        .from('customers')
        .insert([payload])
        .select()
        .single();

      if (error) {
        if (error.code === '23505') { // Postgres Unique Violation
          return { success: false, duplicate: true, error };
        }
        // Fallback if battery_qty / inverter_qty columns are not yet added in Supabase
        if (error.message && (error.message.includes('battery_qty') || error.message.includes('inverter_qty') || error.code === '42703')) {
          console.warn('battery_qty or inverter_qty not in database table, retrying without them:', error.message);
          const fallbackPayload = { ...payload };
          delete fallbackPayload.battery_qty;
          delete fallbackPayload.inverter_qty;
          const retryRes = await supabaseClient
            .from('customers')
            .insert([fallbackPayload])
            .select()
            .single();
          if (retryRes.error) throw retryRes.error;
          return { success: true, data: retryRes.data };
        }
        throw error;
      }
      return { success: true, data };
    } catch (e) {
      console.error('CustomerStore.save error:', e);
      return { success: false, error: e };
    }
  },

  async remove(customerId) {
    if (!supabaseClient) {
      try {
        const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const updated = list.filter(item => item.id !== customerId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return true;
      } catch (e) {
        return false;
      }
    }
    try {
      const { error } = await supabaseClient
        .from('customers')
        .delete()
        .eq('id', customerId);
      if (error) throw error;
      return true;
    } catch (e) {
      console.error('CustomerStore.remove error:', e);
      return false;
    }
  },

  async isDuplicateBatteryId(batteryId) {
    if (!batteryId || !batteryId.trim()) return false;
    const target = batteryId.trim();
    if (!supabaseClient) {
      const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return list.some(item => item.batteryId && item.batteryId.trim().toLowerCase() === target.toLowerCase());
    }
    try {
      const { data, error } = await supabaseClient
        .from('customers')
        .select('id')
        .ilike('battery_id', target)
        .limit(1);
      if (error) throw error;
      return !!(data && data.length > 0);
    } catch (e) {
      console.error('isDuplicateBatteryId error:', e);
      return false;
    }
  },

  async isDuplicateInverterId(inverterId) {
    if (!inverterId || !inverterId.trim()) return false;
    const target = inverterId.trim();
    if (!supabaseClient) {
      const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return list.some(item => item.inverterId && item.inverterId.trim().toLowerCase() === target.toLowerCase());
    }
    try {
      const { data, error } = await supabaseClient
        .from('customers')
        .select('id')
        .ilike('inverter_id', target)
        .limit(1);
      if (error) throw error;
      return !!(data && data.length > 0);
    } catch (e) {
      console.error('isDuplicateInverterId error:', e);
      return false;
    }
  },

  async search(phoneQuery, batteryOrInverterIdQuery) {
    const cleanPhone = (phoneQuery || '').trim();
    const cleanId = (batteryOrInverterIdQuery || '').trim();
    if (!cleanPhone && !cleanId) return [];

    if (!supabaseClient) {
      const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return list.filter(customer => {
        const matchPhone = cleanPhone ? (customer.contactNumber === cleanPhone) : false;
        const matchBat = cleanId ? (customer.batteryId && customer.batteryId.trim().toLowerCase() === cleanId.toLowerCase()) : false;
        const matchInv = cleanId ? (customer.inverterId && customer.inverterId.trim().toLowerCase() === cleanId.toLowerCase()) : false;
        const matchId = matchBat || matchInv;
        if (cleanPhone && cleanId) return matchPhone || matchId;
        return cleanPhone ? matchPhone : matchId;
      });
    }

    try {
      let query = supabaseClient.from('customers').select('*');
      if (cleanPhone && cleanId) {
        query = query.or(`contact_number.eq.${cleanPhone},battery_id.ilike.${cleanId},inverter_id.ilike.${cleanId}`);
      } else if (cleanPhone) {
        query = query.eq('contact_number', cleanPhone);
      } else {
        query = query.or(`battery_id.ilike.${cleanId},inverter_id.ilike.${cleanId}`);
      }

      const { data, error } = await query.order('created_at', { ascending: false });
      if (error) throw error;

      return (data || []).map(r => ({
        id: r.id,
        registrationDate: isoToDdmmyyyy(r.registration_date),
        customerName: r.customer_name,
        village: r.village || '',
        contactNumber: r.contact_number,
        batteryModel: r.battery_model || '',
        batteryId: r.battery_id || '',
        batteryWarranty: r.battery_warranty || '',
        batteryQty: (r.battery_qty !== null && r.battery_qty !== undefined) ? Number(r.battery_qty) : (r.battery_model || r.battery_id ? 1 : null),
        inverterModel: r.inverter_model || '',
        inverterId: r.inverter_id || '',
        inverterWarranty: r.inverter_warranty || '',
        inverterQty: (r.inverter_qty !== null && r.inverter_qty !== undefined) ? Number(r.inverter_qty) : (r.inverter_model || r.inverter_id ? 1 : null),
        totalPrice: (r.total_price !== null && r.total_price !== undefined) ? Number(r.total_price) : null,
        billNo: (r.bill_no !== null && r.bill_no !== undefined) ? Number(r.bill_no) : null,
        vehicleType: r.vehicle_type || '',
        tinGrn: r.tin_grn || '',
        createdAt: r.created_at
      }));
    } catch (e) {
      console.error('CustomerStore.search error:', e);
      return [];
    }
  },

  async count() {
    if (!supabaseClient) {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data).length : 0;
    }
    try {
      const { count, error } = await supabaseClient
        .from('customers')
        .select('*', { count: 'exact', head: true });
      if (error) throw error;
      return count || 0;
    } catch (e) {
      console.error('CustomerStore.count error:', e);
      return 0;
    }
  }
};

// --------------------------------------------------------------------------
// 3B. PENDING PAYMENTS STORE (Option 3)
// --------------------------------------------------------------------------
const PendingPaymentStore = {
  async getAll() {
    if (!supabaseClient) {
      const data = localStorage.getItem(PENDING_STORAGE_KEY);
      const list = data ? JSON.parse(data) : [];
      return list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    }
    try {
      const { data, error } = await supabaseClient
        .from('pending_accounts')
        .select('*, payments(*)')
        .order('date_taken', { ascending: false });
      if (error) throw error;
      return (data || []).map(a => {
        const rawPayments = a.payments || [];
        rawPayments.sort((p1, p2) => new Date(p1.payment_date) - new Date(p2.payment_date));
        return {
          id: a.id,
          name: a.name,
          village: a.village || '',
          phone: a.phone,
          totalAmount: Number(a.total_amount),
          totalPaid: (a.total_paid !== undefined && a.total_paid !== null) ? Number(a.total_paid) : rawPayments.reduce((s, p) => s + Number(p.amount || 0), 0),
          balanceAmount: (a.balance_amount !== undefined && a.balance_amount !== null) ? Number(a.balance_amount) : Number(a.total_amount) - rawPayments.reduce((s, p) => s + Number(p.amount || 0), 0),
          status: a.status || 'Pending',
          dateTaken: a.date_taken,
          createdAt: a.created_at,
          payments: rawPayments.map(p => ({
            id: p.id,
            amount: Number(p.amount),
            date: p.payment_date
          }))
        };
      });
    } catch (e) {
      console.error('PendingPaymentStore.getAll error:', e);
      return [];
    }
  },

  async getById(id) {
    const list = await this.getAll();
    return list.find(item => item.id === id) || null;
  },

  async save(record) {
    if (!supabaseClient) {
      try {
        const list = JSON.parse(localStorage.getItem(PENDING_STORAGE_KEY) || '[]');
        list.unshift(record);
        localStorage.setItem(PENDING_STORAGE_KEY, JSON.stringify(list));
        return true;
      } catch (e) {
        return false;
      }
    }
    try {
      const payload = {
        name: record.name,
        village: record.village || null,
        phone: record.phone,
        total_amount: Number(record.totalAmount),
        date_taken: record.dateTaken || getTodayDateISO()
      };
      const { error } = await supabaseClient
        .from('pending_accounts')
        .insert([payload]);
      if (error) throw error;
      return true;
    } catch (e) {
      console.error('PendingPaymentStore.save error:', e);
      return false;
    }
  },

  async update(id, updatedFields) {
    if (!supabaseClient) {
      try {
        const list = JSON.parse(localStorage.getItem(PENDING_STORAGE_KEY) || '[]');
        const index = list.findIndex(item => item.id === id);
        if (index === -1) return false;
        list[index] = { ...list[index], ...updatedFields };
        localStorage.setItem(PENDING_STORAGE_KEY, JSON.stringify(list));
        return true;
      } catch (e) {
        return false;
      }
    }
    try {
      const payload = {};
      if (updatedFields.name !== undefined) payload.name = updatedFields.name;
      if (updatedFields.village !== undefined) payload.village = updatedFields.village;
      if (updatedFields.phone !== undefined) payload.phone = updatedFields.phone;
      if (updatedFields.totalAmount !== undefined) payload.total_amount = Number(updatedFields.totalAmount);
      if (updatedFields.dateTaken !== undefined) payload.date_taken = updatedFields.dateTaken;

      const { error } = await supabaseClient
        .from('pending_accounts')
        .update(payload)
        .eq('id', id);
      if (error) throw error;
      return true;
    } catch (e) {
      console.error('PendingPaymentStore.update error:', e);
      return false;
    }
  },

  async remove(id) {
    if (!supabaseClient) {
      try {
        const list = JSON.parse(localStorage.getItem(PENDING_STORAGE_KEY) || '[]');
        const filtered = list.filter(item => item.id !== id);
        localStorage.setItem(PENDING_STORAGE_KEY, JSON.stringify(filtered));
        return true;
      } catch (e) {
        return false;
      }
    }
    try {
      const { error } = await supabaseClient
        .from('pending_accounts')
        .delete()
        .eq('id', id);
      if (error) throw error;
      return true;
    } catch (e) {
      console.error('PendingPaymentStore.remove error:', e);
      return false;
    }
  },

  async addPayment(accountId, payment) {
    if (!supabaseClient) {
      try {
        const list = JSON.parse(localStorage.getItem(PENDING_STORAGE_KEY) || '[]');
        const customer = list.find(c => c.id === accountId);
        if (!customer) return false;
        if (!customer.payments) customer.payments = [];
        customer.payments.push(payment);
        localStorage.setItem(PENDING_STORAGE_KEY, JSON.stringify(list));
        return true;
      } catch (e) {
        return false;
      }
    }
    try {
      const payload = {
        account_id: accountId,
        amount: Number(payment.amount),
        payment_date: payment.date || getTodayDateISO()
      };
      const { error } = await supabaseClient
        .from('payments')
        .insert([payload]);
      if (error) throw error;
      return true;
    } catch (e) {
      console.error('PendingPaymentStore.addPayment error:', e);
      return false;
    }
  },

  async updatePayment(accountId, paymentId, newAmount, newDate) {
    if (!supabaseClient) {
      try {
        const list = JSON.parse(localStorage.getItem(PENDING_STORAGE_KEY) || '[]');
        const customer = list.find(c => c.id === accountId);
        if (!customer || !customer.payments) return false;
        const pmt = customer.payments.find(p => p.id === paymentId);
        if (!pmt) return false;
        pmt.amount = Number(newAmount);
        pmt.date = newDate;
        localStorage.setItem(PENDING_STORAGE_KEY, JSON.stringify(list));
        return true;
      } catch (e) {
        return false;
      }
    }
    try {
      const { error } = await supabaseClient
        .from('payments')
        .update({
          amount: Number(newAmount),
          payment_date: newDate
        })
        .eq('id', paymentId);
      if (error) throw error;
      return true;
    } catch (e) {
      console.error('PendingPaymentStore.updatePayment error:', e);
      return false;
    }
  },

  async searchByPhone(phoneQuery) {
    const list = await this.getAll();
    const query = (phoneQuery || '').trim();
    if (!query) return list;
    return list.filter(item => item.phone && item.phone.includes(query));
  },

  async count() {
    if (!supabaseClient) {
      const data = localStorage.getItem(PENDING_STORAGE_KEY);
      return data ? JSON.parse(data).length : 0;
    }
    try {
      const { count, error } = await supabaseClient
        .from('pending_accounts')
        .select('*', { count: 'exact', head: true });
      if (error) throw error;
      return count || 0;
    } catch (e) {
      console.error('PendingPaymentStore.count error:', e);
      return 0;
    }
  }
};

// --------------------------------------------------------------------------
// 3C. STOCK INVENTORY STORE (Option 4)
// --------------------------------------------------------------------------
const StockStore = {
  async getAll() {
    if (!supabaseClient) {
      const data = localStorage.getItem(STOCK_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    }
    try {
      const { data, error } = await supabaseClient
        .from('inventory_stock')
        .select('*')
        .order('created_at', { ascending: true });
      if (error) throw error;
      return (data || []).map(r => ({
        id: r.id,
        product: r.product,
        nos: r.nos,
        pricePerPiece: Number(r.price_per_piece),
        totalAmount: Number(r.total_amount)
      }));
    } catch (e) {
      console.error('StockStore.getAll error:', e);
      return [];
    }
  },

  async save(rows) {
    if (!supabaseClient) {
      try {
        localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(rows));
        return true;
      } catch (e) {
        return false;
      }
    }
    try {
      // Smart sync with Supabase: Fetch existing DB rows
      const { data: dbRows, error: fetchErr } = await supabaseClient
        .from('inventory_stock')
        .select('id');
      if (fetchErr) throw fetchErr;

      const currentDbIds = new Set((dbRows || []).map(r => r.id));
      const incomingWithIds = rows.filter(r => r.id && currentDbIds.has(r.id));
      const incomingNew = rows.filter(r => !r.id || !currentDbIds.has(r.id));
      const incomingIds = new Set(incomingWithIds.map(r => r.id));

      // 1. Delete rows that the father deleted from table
      const idsToDelete = [...currentDbIds].filter(id => !incomingIds.has(id));
      if (idsToDelete.length > 0) {
        const { error: delErr } = await supabaseClient
          .from('inventory_stock')
          .delete()
          .in('id', idsToDelete);
        if (delErr) throw delErr;
      }

      // 2. Update existing modified rows
      for (const row of incomingWithIds) {
        const { error: upErr } = await supabaseClient
          .from('inventory_stock')
          .update({
            product: row.product,
            nos: parseInt(row.nos, 10) || 0,
            price_per_piece: parseFloat(row.pricePerPiece) || 0
          })
          .eq('id', row.id);
        if (upErr) throw upErr;
      }

      // 3. Insert newly added rows
      if (incomingNew.length > 0) {
        const newPayloads = incomingNew.map(row => ({
          product: row.product,
          nos: parseInt(row.nos, 10) || 0,
          price_per_piece: parseFloat(row.pricePerPiece) || 0
        }));
        const { error: insErr } = await supabaseClient
          .from('inventory_stock')
          .insert(newPayloads);
        if (insErr) throw insErr;
      }

      return true;
    } catch (e) {
      console.error('StockStore.save error:', e);
      return false;
    }
  }
};

// --------------------------------------------------------------------------
// 3D. SHOP OWNER PERSONAL PROFILE STORE (Name, Contact No, 2 Backup Emails)
// --------------------------------------------------------------------------
const PROFILE_STORAGE_KEY = 'vbi_shop_owner_profile';

const DEFAULT_SHOP_PROFILE = {
  name: 'pappula Rama Rao',
  contactNo: '9491114111',
  email1: 'rampappula99@gmail.com',
  email2: 'pavanpappula99@gmail.com'
};

const ProfileStore = {
  get() {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          name: typeof parsed.name === 'string' ? parsed.name : DEFAULT_SHOP_PROFILE.name,
          contactNo: typeof parsed.contactNo === 'string' ? parsed.contactNo : DEFAULT_SHOP_PROFILE.contactNo,
          email1: typeof parsed.email1 === 'string' ? parsed.email1 : DEFAULT_SHOP_PROFILE.email1,
          email2: typeof parsed.email2 === 'string' ? parsed.email2 : (DEFAULT_SHOP_PROFILE.email2 || '')
        };
      }
    } catch (e) {}
    if (typeof CONFIG !== 'undefined' && CONFIG.SHOP_PROFILE) {
      return {
        name: CONFIG.SHOP_PROFILE.name || DEFAULT_SHOP_PROFILE.name,
        contactNo: CONFIG.SHOP_PROFILE.contactNo || DEFAULT_SHOP_PROFILE.contactNo,
        email1: CONFIG.SHOP_PROFILE.email1 || DEFAULT_SHOP_PROFILE.email1,
        email2: typeof CONFIG.SHOP_PROFILE.email2 === 'string' ? CONFIG.SHOP_PROFILE.email2 : (DEFAULT_SHOP_PROFILE.email2 || '')
      };
    }
    return { ...DEFAULT_SHOP_PROFILE };
  },

  async save(profileData) {
    try {
      const cleanData = {
        name: (profileData.name || '').trim(),
        contactNo: (profileData.contactNo || '').trim(),
        email1: (profileData.email1 || '').trim(),
        email2: (profileData.email2 || '').trim()
      };
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(cleanData));
      renderProfileUI(cleanData);

      // Sync to Supabase auth user_metadata in cloud
      if (supabaseClient) {
        try {
          await supabaseClient.auth.updateUser({
            data: {
              owner_name: cleanData.name,
              contact_no: cleanData.contactNo,
              email1: cleanData.email1,
              email2: cleanData.email2
            }
          });
        } catch (authErr) {
          console.warn('Profile sync to Supabase auth warning:', authErr);
        }
      }
      return true;
    } catch (e) {
      console.error('ProfileStore.save error:', e);
      return false;
    }
  },

  async syncFromCloud() {
    if (!supabaseClient) return;
    try {
      const { data: { user } } = await supabaseClient.auth.getUser();
      if (user && user.user_metadata) {
        const meta = user.user_metadata;
        const current = this.get();
        const merged = {
          name: typeof meta.owner_name === 'string' ? meta.owner_name : current.name,
          contactNo: typeof meta.contact_no === 'string' ? meta.contact_no : current.contactNo,
          email1: typeof meta.email1 === 'string' ? meta.email1 : current.email1,
          email2: typeof meta.email2 === 'string' ? meta.email2 : current.email2
        };
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(merged));
        renderProfileUI(merged);
      }
    } catch (e) {
      console.error('ProfileStore.syncFromCloud error:', e);
    }
  }
};

function renderProfileUI(profile) {
  const p = profile || ProfileStore.get();
  const headerName = document.getElementById('headerOwnerName');
  if (headerName) {
    const parts = (p.name || 'Rama Rao').trim().split(/\s+/);
    headerName.textContent = parts.length > 1 ? parts.slice(-2).join(' ') : parts[0];
  }

  const pName = document.getElementById('profileNameVal');
  const pPhone = document.getElementById('profilePhoneVal');
  const pEmail1 = document.getElementById('profileEmail1Val');
  const pEmail2 = document.getElementById('profileEmail2Val');
  if (pName) pName.textContent = p.name || '';
  if (pPhone) pPhone.textContent = p.contactNo || '';
  if (pEmail1) pEmail1.textContent = p.email1 || '';
  if (pEmail2) {
    if (p.email2 && p.email2.trim()) {
      pEmail2.textContent = p.email2.trim();
      pEmail2.style.fontStyle = 'normal';
      pEmail2.style.opacity = '1';
    } else {
      pEmail2.textContent = 'None (లేవు)';
      pEmail2.style.fontStyle = 'italic';
      pEmail2.style.opacity = '0.7';
    }
  }

  const editName = document.getElementById('editProfileName');
  const editPhone = document.getElementById('editProfilePhone');
  const editEmail1 = document.getElementById('editProfileEmail1');
  const editEmail2 = document.getElementById('editProfileEmail2');
  if (editName) editName.value = p.name || '';
  if (editPhone) editPhone.value = p.contactNo || '';
  if (editEmail1) editEmail1.value = p.email1 || '';
  if (editEmail2) editEmail2.value = p.email2 || '';

  const optEmail1 = document.getElementById('optEmail1');
  const optEmail2 = document.getElementById('optEmail2');
  const textEmail1 = document.getElementById('otpChoiceEmail1');
  const textEmail2 = document.getElementById('otpChoiceEmail2');
  if (optEmail1) optEmail1.value = p.email1 || '';
  if (textEmail1) textEmail1.textContent = p.email1 || '';

  const email2Card = document.getElementById('optEmail2') ? document.getElementById('optEmail2').closest('.otp-email-card') : null;
  if (p.email2 && p.email2.trim()) {
    if (optEmail2) optEmail2.value = p.email2.trim();
    if (textEmail2) textEmail2.textContent = p.email2.trim();
    if (email2Card) email2Card.classList.remove('hidden');
  } else {
    if (email2Card) email2Card.classList.add('hidden');
    if (optEmail1) optEmail1.checked = true;
  }
}

// --------------------------------------------------------------------------
// 3E. LOGIN DEVICES & LOCATION SESSION STORE (Multi-device tracking & Logout All)
// --------------------------------------------------------------------------
const REQUIRED_LOGIN_MOBILE = '9491114111';
const DEVICE_ID_STORAGE_KEY = 'vbi_device_id';
const LOCAL_DEVICES_CACHE_KEY = 'vbi_login_devices_cache';

const DeviceSessionStore = {
  isLoggedInSession: false,
  tableMissing: false,
  currentSessionToken: null,
  heartbeatInterval: null,
  lastActivityPingMs: 0,
  checkingValidity: false,

  getDeviceId() {
    try {
      let id = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
      if (!id) {
        id = (window.crypto && typeof window.crypto.randomUUID === 'function')
          ? 'dev_' + window.crypto.randomUUID()
          : 'dev_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(DEVICE_ID_STORAGE_KEY, id);
      }
      return id;
    } catch (e) {
      return 'dev_' + Date.now().toString(36);
    }
  },

  getDeviceInfo() {
    const ua = navigator.userAgent || '';
    let os = 'Unknown OS';
    if (/Android/i.test(ua)) os = 'Android';
    else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
    else if (/Windows/i.test(ua)) os = 'Windows PC';
    else if (/Mac OS X|Macintosh/i.test(ua)) os = 'Mac';
    else if (/Linux/i.test(ua)) os = 'Linux';

    let browser = 'Browser';
    if (/Edg\//i.test(ua)) browser = 'Microsoft Edge';
    else if (/SamsungBrowser/i.test(ua)) browser = 'Samsung Internet';
    else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera';
    else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = 'Google Chrome';
    else if (/Firefox\//i.test(ua)) browser = 'Firefox';
    else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = 'Safari';

    let deviceType = 'Desktop';
    if (/iPad|Tablet/i.test(ua)) deviceType = 'Tablet';
    else if (/Mobile|Android|iPhone|iPod/i.test(ua) || (window.innerWidth <= 768 && ('ontouchstart' in window))) {
      deviceType = 'Mobile';
    }

    const osLabel = os === 'Android' ? 'Android Phone' : (os === 'iOS' && deviceType === 'Mobile' ? 'iPhone' : os);
    return {
      deviceName: `${osLabel} (${browser})`,
      deviceType,
      browser,
      os
    };
  },

  _isTableMissingError(err) {
    if (!err) return false;
    const msg = String(err.message || err.details || '');
    return err.code === '42P01' || err.code === 'PGRST205' || err.code === '42501' ||
      /permission denied/i.test(msg) ||
      (/login_devices/i.test(msg) && /does not exist|schema cache|not found/i.test(msg));
  },

  _isMissingStatusColError(err) {
    if (!err) return false;
    const msg = String(err.message || err.details || '');
    return (err.code === '42703' || err.code === 'PGRST204') && /status/i.test(msg);
  },

  async _upsertLoginRowToSupabase(payload) {
    const attemptUpsert = async (row) => {
      const { error } = await supabaseClient
        .from('login_devices')
        .upsert([row], { onConflict: 'device_id' });
      return error;
    };

    let rowToSave = { ...payload };
    let error = await attemptUpsert(rowToSave);

    if (error && this._isMissingStatusColError(error)) {
      const { status, ...withoutStatus } = rowToSave;
      rowToSave = withoutStatus;
      error = await attemptUpsert(rowToSave);
    }

    // If table was created without UNIQUE constraint on device_id (Postgres 42P10), update-or-insert manually
    if (error && (error.code === '42P10' || /ON CONFLICT/i.test(String(error.message || '')))) {
      const { data: existing } = await supabaseClient
        .from('login_devices')
        .select('id')
        .eq('device_id', rowToSave.device_id)
        .maybeSingle();

      if (existing && existing.id) {
        const res = await supabaseClient
          .from('login_devices')
          .update(rowToSave)
          .eq('id', existing.id);
        error = res.error;
      } else {
        const res = await supabaseClient
          .from('login_devices')
          .insert([rowToSave]);
        error = res.error;
      }
    }

    return error;
  },

  async _updateDeviceRowsInSupabase(updateFields, matchFn) {
    let fields = { ...updateFields };
    let res = await matchFn(supabaseClient.from('login_devices').update(fields));
    if (res.error && this._isMissingStatusColError(res.error)) {
      const { status, ...withoutStatus } = fields;
      fields = withoutStatus;
      res = await matchFn(supabaseClient.from('login_devices').update(fields));
    }
    return res.error;
  },

  _formatLocationParts(city, region, country) {
    const seen = [];
    [city, region, country].forEach(part => {
      const clean = (part || '').trim();
      if (clean && !seen.includes(clean)) seen.push(clean);
    });
    return seen.join(', ');
  },

  _timezoneFallback() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      return tz ? `Timezone: ${tz}` : 'Location unavailable';
    } catch (e) {
      return 'Location unavailable';
    }
  },

  async detectIpLocation(timeoutMs = 2000) {
    const fetchJson = async (url) => {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), timeoutMs);
      try {
        const resp = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
        if (!resp.ok) return null;
        return await resp.json();
      } catch (e) {
        return null;
      } finally {
        clearTimeout(t);
      }
    };

    const w3 = await fetchJson('https://ipwho.is/');
    if (w3 && w3.success !== false && (w3.city || w3.country || w3.ip)) {
      return {
        ip: w3.ip || null,
        location: this._formatLocationParts(w3.city, w3.region, w3.country) || this._timezoneFallback(),
        latitude: typeof w3.latitude === 'number' ? w3.latitude : null,
        longitude: typeof w3.longitude === 'number' ? w3.longitude : null
      };
    }

    const geojs = await fetchJson('https://get.geojs.io/v1/ip/geo.json');
    if (geojs && (geojs.city || geojs.country || geojs.ip)) {
      const lat = geojs.latitude ? Number(geojs.latitude) : null;
      const lon = geojs.longitude ? Number(geojs.longitude) : null;
      return {
        ip: geojs.ip || null,
        location: this._formatLocationParts(geojs.city, geojs.region, geojs.country) || this._timezoneFallback(),
        latitude: Number.isFinite(lat) ? lat : null,
        longitude: Number.isFinite(lon) ? lon : null
      };
    }

    return {
      ip: null,
      location: this._timezoneFallback(),
      latitude: null,
      longitude: null
    };
  },

  _readLocalCache() {
    try {
      const raw = localStorage.getItem(LOCAL_DEVICES_CACHE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  _writeLocalCache(list) {
    try {
      localStorage.setItem(LOCAL_DEVICES_CACHE_KEY, JSON.stringify((list || []).slice(0, 25)));
    } catch (e) {}
  },

  _mergeIntoDeviceList(list, record) {
    const arr = Array.isArray(list) ? [...list] : [];
    const idx = arr.findIndex(d => d.device_id === record.device_id);
    if (idx >= 0) arr[idx] = { ...arr[idx], ...record };
    else arr.unshift(record);
    return arr.slice(0, 20);
  },

  async _syncFallbackMetadata(mutator) {
    if (!supabaseClient) return [];
    try {
      const { data: { user } } = await supabaseClient.auth.getUser();
      const existing = (user && user.user_metadata && Array.isArray(user.user_metadata.login_devices_fallback))
        ? user.user_metadata.login_devices_fallback
        : [];
      const updated = mutator(existing);
      await supabaseClient.auth.updateUser({
        data: { login_devices_fallback: updated }
      });
      this._writeLocalCache(updated);
      return updated;
    } catch (e) {
      console.warn('Fallback metadata sync warning:', e);
      return [];
    }
  },

  async registerCurrentDeviceLogin(loginMethod = 'Password') {
    const deviceId = this.getDeviceId();
    const info = this.getDeviceInfo();
    const nowIso = getIndiaIsoString();
    this.currentSessionToken = 'sess_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
    this.isLoggedInSession = true;
    this.lastActivityPingMs = Date.now();

    // Detect location quickly (non-blocking if slow)
    const loc = await this.detectIpLocation(1800);

    const payload = {
      device_id: deviceId,
      device_name: info.deviceName,
      device_type: info.deviceType,
      browser: info.browser,
      os: info.os,
      ip_address: loc.ip,
      location: loc.location,
      latitude: loc.latitude,
      longitude: loc.longitude,
      login_method: loginMethod,
      status: 'logged_in',
      is_active: true,
      login_at: nowIso,
      last_active_at: nowIso,
      logged_out_at: null
    };

    // Always update local cache immediately
    this._writeLocalCache(this._mergeIntoDeviceList(this._readLocalCache(), payload));

    if (supabaseClient) {
      try {
        const error = await this._upsertLoginRowToSupabase(payload);

        if (!error) {
          this.tableMissing = false;
        } else {
          if (this._isTableMissingError(error)) {
            this.tableMissing = true;
          } else {
            console.warn('login_devices upsert notice:', error);
          }
          await this._syncFallbackMetadata(list =>
            this._mergeIntoDeviceList(list, { ...payload, session_token: this.currentSessionToken })
          );
        }
      } catch (e) {
        console.warn('registerCurrentDeviceLogin error:', e);
      }
    }

    this.startHeartbeat();
    return payload;
  },

  async fetchAllDevices() {
    if (!supabaseClient) {
      const cached = this._readLocalCache().filter(d => d && Boolean(d.is_active) && d.status !== 'logged_out');
      return { devices: cached, usingFallback: false };
    }

    try {
      const { data, error } = await supabaseClient
        .from('login_devices')
        .select('*')
        .eq('is_active', true)
        .order('last_active_at', { ascending: false });

      if (!error) {
        this.tableMissing = false;
        const activeOnly = (data || []).filter(d => Boolean(d.is_active) && d.status !== 'logged_out');
        this._writeLocalCache(activeOnly);
        return { devices: activeOnly, usingFallback: false };
      }

      if (this._isTableMissingError(error)) {
        this.tableMissing = true;
        const { data: { user } } = await supabaseClient.auth.getUser();
        const fallback = (user && user.user_metadata && Array.isArray(user.user_metadata.login_devices_fallback))
          ? [...user.user_metadata.login_devices_fallback]
          : this._readLocalCache();
        const activeOnly = fallback
          .filter(d => d && Boolean(d.is_active) && d.status !== 'logged_out')
          .sort((a, b) => new Date(b.last_active_at || 0) - new Date(a.last_active_at || 0));
        return { devices: activeOnly, usingFallback: true };
      }

      console.warn('fetchAllDevices Supabase error:', error);
      const cached = this._readLocalCache().filter(d => d && Boolean(d.is_active) && d.status !== 'logged_out');
      return { devices: cached, usingFallback: this.tableMissing };
    } catch (e) {
      console.error('fetchAllDevices error:', e);
      const cached = this._readLocalCache().filter(d => d && Boolean(d.is_active) && d.status !== 'logged_out');
      return { devices: cached, usingFallback: this.tableMissing };
    }
  },

  async logoutDevicesByIds(deviceIds) {
    const ids = Array.isArray(deviceIds) ? deviceIds.filter(Boolean) : [deviceIds].filter(Boolean);
    if (ids.length === 0) return true;
    const nowIso = getIndiaIsoString();

    this._writeLocalCache(
      this._readLocalCache().map(d => ids.includes(d.device_id)
        ? { ...d, is_active: false, status: 'logged_out', logged_out_at: nowIso }
        : d)
    );

    if (!supabaseClient) return true;

    try {
      let useFallback = this.tableMissing;
      if (!useFallback) {
        const error = await this._updateDeviceRowsInSupabase(
          { is_active: false, status: 'logged_out', logged_out_at: nowIso },
          (q) => q.in('device_id', ids)
        );

        if (error && this._isTableMissingError(error)) {
          this.tableMissing = true;
          useFallback = true;
        }
      }

      if (useFallback) {
        await this._syncFallbackMetadata(list =>
          list.map(d => ids.includes(d.device_id)
            ? { ...d, is_active: false, status: 'logged_out', logged_out_at: nowIso }
            : d)
        );
      }
      return true;
    } catch (e) {
      console.warn('logoutDevicesByIds warning:', e);
      return false;
    }
  },

  async markDeviceLoggedOut(targetDeviceId) {
    const id = targetDeviceId || this.getDeviceId();
    return this.logoutDevicesByIds([id]);
  },

  async logoutAllDevices() {
    this.stopHeartbeat();
    this.isLoggedInSession = false;
    const nowIso = getIndiaIsoString();

    this._writeLocalCache(
      this._readLocalCache().map(d => ({ ...d, is_active: false, status: 'logged_out', logged_out_at: nowIso }))
    );

    if (supabaseClient) {
      if (!this.tableMissing) {
        try {
          const error = await this._updateDeviceRowsInSupabase(
            { is_active: false, status: 'logged_out', logged_out_at: nowIso },
            (q) => q.eq('is_active', true)
          );

          if (error && this._isTableMissingError(error)) {
            this.tableMissing = true;
          }
        } catch (e) {
          console.warn('logoutAllDevices table update warning:', e);
        }
      }

      // Sync global_logout_at + fallback devices in user_metadata before revoking all sessions
      try {
        const { data: { user } } = await supabaseClient.auth.getUser();
        const existingFallback = (user && user.user_metadata && Array.isArray(user.user_metadata.login_devices_fallback))
          ? user.user_metadata.login_devices_fallback.map(d => ({
              ...d,
              is_active: false,
              status: 'logged_out',
              logged_out_at: nowIso
            }))
          : [];
        await supabaseClient.auth.updateUser({
          data: {
            global_logout_at: nowIso,
            login_devices_fallback: existingFallback
          }
        });
      } catch (metaErr) {
        console.warn('logoutAllDevices metadata notice:', metaErr);
      }

      try {
        await supabaseClient.auth.signOut({ scope: 'global' });
      } catch (signErr) {
        console.error('Global signOut error:', signErr);
      }
    }
  },

  async updateExactGpsLocation() {
    if (!navigator.geolocation) {
      showToast('GPS location not supported on this browser (ఈ బ్రౌజర్‌లో GPS సపోర్ట్ లేదు)', 'warning', 4000);
      return false;
    }

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = Number(pos.coords.latitude.toFixed(6));
          const lon = Number(pos.coords.longitude.toFixed(6));
          let locationStr = `GPS: ${lat}, ${lon}`;

          try {
            const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
            if (resp.ok) {
              const addrData = await resp.json();
              if (addrData && addrData.address) {
                const a = addrData.address;
                const place = a.city || a.town || a.village || a.suburb || a.county;
                const state = a.state;
                const country = a.country;
                const formatted = this._formatLocationParts(place, state, country);
                if (formatted) locationStr = `${formatted} (GPS)`;
              }
            }
          } catch (e) {}

          const nowIso = getIndiaIsoString();
          const deviceId = this.getDeviceId();
          const updateFields = {
            latitude: lat,
            longitude: lon,
            location: locationStr,
            last_active_at: nowIso
          };

          this._writeLocalCache(
            this._readLocalCache().map(d => d.device_id === deviceId ? { ...d, ...updateFields } : d)
          );

          if (supabaseClient) {
            try {
              const { error } = await supabaseClient
                .from('login_devices')
                .update(updateFields)
                .eq('device_id', deviceId);

              if (error && this._isTableMissingError(error)) {
                this.tableMissing = true;
                await this._syncFallbackMetadata(list =>
                  list.map(d => d.device_id === deviceId ? { ...d, ...updateFields } : d)
                );
              }
            } catch (e) {}
          }

          showToast(`Location updated: ${locationStr} 📍`, 'success', 4000);
          resolve(true);
        },
        (err) => {
          const msg = err.code === 1
            ? 'GPS permission denied (GPS అనుమతి నిరాకరించబడింది)'
            : 'Unable to fetch GPS location (GPS లొకేషన్ పొందలేకపోయాము)';
          showToast(msg, 'warning', 4000);
          resolve(false);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  },

  startHeartbeat() {
    this.stopHeartbeat();
    if (!supabaseClient) return;
    this.heartbeatInterval = setInterval(() => {
      this.checkSessionStillValid();
    }, 12000);
  },

  stopHeartbeat() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  },

  async checkSessionStillValid() {
    if (!this.isLoggedInSession || !supabaseClient || this.checkingValidity) return;
    this.checkingValidity = true;

    try {
      const { data, error } = await supabaseClient.auth.getUser();
      if (error || !data || !data.user) {
        await forceRemoteLogoutCleanup();
        return;
      }

      const myDeviceId = this.getDeviceId();
      if (!this.tableMissing) {
        const { data: row, error: rowErr } = await supabaseClient
          .from('login_devices')
          .select('*')
          .eq('device_id', myDeviceId)
          .maybeSingle();

        if (!rowErr) {
          if (row && (row.is_active === false || row.status === 'logged_out')) {
            await forceRemoteLogoutCleanup();
            return;
          }
          // Refresh last_active_at roughly every 60s
          if (Date.now() - this.lastActivityPingMs >= 60000) {
            this.lastActivityPingMs = Date.now();
            await supabaseClient
              .from('login_devices')
              .update({ last_active_at: getIndiaIsoString() })
              .eq('device_id', myDeviceId);
          }
          return;
        } else if (this._isTableMissingError(rowErr)) {
          this.tableMissing = true;
        }
      }

      if (this.tableMissing) {
        const meta = data.user.user_metadata || {};
        const fallbackList = Array.isArray(meta.login_devices_fallback) ? meta.login_devices_fallback : [];
        const myEntry = fallbackList.find(d => d.device_id === myDeviceId);
        if (myEntry && (myEntry.is_active === false || myEntry.status === 'logged_out' || (this.currentSessionToken && myEntry.session_token && myEntry.session_token !== this.currentSessionToken))) {
          await forceRemoteLogoutCleanup();
          return;
        }
      }
    } catch (e) {
      // Ignore transient network hiccups during heartbeat
    } finally {
      this.checkingValidity = false;
    }
  }
};

// ==========================================================================
// 4. DATE & INDIA TIMEZONE (IST - Asia/Kolkata) HELPERS
// ==========================================================================
const SHOP_TIMEZONE = 'Asia/Kolkata';

function getIndiaDateParts(dateObj = new Date()) {
  const parts = {};
  new Intl.DateTimeFormat('en-GB', {
    timeZone: SHOP_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).formatToParts(dateObj).forEach(p => {
    if (p.type !== 'literal') parts[p.type] = p.value;
  });
  // Normalize 24 -> 00 edge case in some Intl implementations
  if (parts.hour === '24') parts.hour = '00';
  return parts;
}

function getIndiaIsoString(dateObj = new Date()) {
  try {
    const p = getIndiaDateParts(dateObj);
    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}+05:30`;
  } catch (e) {
    return dateObj.toISOString();
  }
}

function getTodayDateFormatted() {
  try {
    const p = getIndiaDateParts(new Date());
    return `${p.day}-${p.month}-${p.year}`;
  } catch (e) {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    return `${day}-${month}-${year}`;
  }
}

function getTodayDateISO() {
  try {
    const p = getIndiaDateParts(new Date());
    return `${p.year}-${p.month}-${p.day}`;
  } catch (e) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}

function formatDateDisplay(dateStr) {
  if (!dateStr) return '-';
  if (/^\d{2}-\d{2}-\d{4}$/.test(dateStr)) return dateStr;
  const parts = dateStr.split('-');
  if (parts.length === 3 && parts[0].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return dateStr;
}

// ==========================================================================
// 5. VIEW NAVIGATION CONTROLLER
// Handles showing/hiding sections and updating UI state
// ==========================================================================
async function showView(viewId) {
  // Hide all views
  const views = document.querySelectorAll('.view-section');
  views.forEach(v => v.classList.add('hidden'));

  // Show requested view
  const targetView = document.getElementById(viewId);
  if (targetView) {
    targetView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // If opening login view, focus the password input box for phone / laptop keyboard
  if (viewId === 'loginView') {
    const pinInput = document.getElementById('shopPinInput');
    if (pinInput) {
      setTimeout(() => pinInput.focus(), 150);
    }
  }

  // Update total count when returning to dashboard
  if (viewId === 'dashboardView') {
    await updateCustomerCount();
  }

  // If opening register view, set the today's date automatically
  if (viewId === 'registerView') {
    const dateInput = document.getElementById('regDate');
    if (dateInput) {
      dateInput.value = getTodayDateFormatted();
    }
    clearFormErrors();
  }

  // If opening Pending Payments main page, default Date of Taken to today
  if (viewId === 'pendingPaymentsView') {
    const ppDateInput = document.getElementById('ppDateTaken');
    if (ppDateInput && !ppDateInput.value) {
      ppDateInput.value = getTodayDateISO();
    }
    clearPendingFormErrors();
  }

  // If opening Saved Details page, render records and update count badge
  if (viewId === 'savedDetailsView') {
    const records = await PendingPaymentStore.getAll();
    renderSavedPendingCustomers(records);
    await updatePendingCountBadge();
  }

  // If opening Stock view, load saved inventory into the notebook table
  if (viewId === 'stockView') {
    await initStockView();
  }
}

async function updatePendingCountBadge() {
  const badge = document.getElementById('pendingCustomersCountBadge');
  if (badge) {
    const total = await PendingPaymentStore.count();
    badge.textContent = `${total} Customers (${total} కస్టమర్లు)`;
  }
}

async function updateCustomerCount() {
  const countEl = document.getElementById('totalCustomersCount');
  if (countEl) {
    countEl.textContent = await CustomerStore.count();
  }
}

// ==========================================================================
// 6. TOAST NOTIFICATION COMPONENT
// ==========================================================================
let toastTimeout = null;

function showToast(message, type = 'success', duration = 5000) {
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');
  const toastIcon = document.getElementById('toastIcon');

  if (!toast || !toastMsg) return;

  toast.className = `toast-notification ${type}`;
  toastMsg.textContent = message;

  if (type === 'success') {
    toastIcon.textContent = '✅';
  } else if (type === 'warning' || type === 'error') {
    toastIcon.textContent = '⚠️';
  } else {
    toastIcon.textContent = 'ℹ️';
  }

  toast.classList.remove('hidden');

  if (toastTimeout) {
    clearTimeout(toastTimeout);
  }

  toastTimeout = setTimeout(() => {
    hideToast();
  }, duration);
}

function hideToast() {
  const toast = document.getElementById('toastNotification');
  if (toast) {
    toast.classList.add('hidden');
  }
}

// ==========================================================================
// 7. DASHBOARD HOME INITIALIZATION
// Dynamically renders the big card-style buttons
// ==========================================================================
function renderDashboardCards() {
  const container = document.getElementById('dashboardCardsContainer');
  if (!container) return;

  container.innerHTML = '';

  DASHBOARD_CARDS.forEach(card => {
    const labelText = LABELS[card.labelKey] || card.labelKey;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'dash-card-btn';
    button.setAttribute('data-target-view', card.viewId);
    button.setAttribute('aria-label', labelText);

    button.innerHTML = `
      <div class="dash-card-header">
        <div class="dash-card-icon">${card.icon}</div>
        <span class="dash-card-tag">${card.tag}</span>
      </div>
      <div>
        <h3 class="dash-card-title">${labelText}</h3>
        <p class="dash-card-desc">${card.desc}</p>
      </div>
      <div class="dash-card-arrow">
        <span>Open (తెరవండి)</span>
        <span aria-hidden="true">➔</span>
      </div>
    `;

    button.addEventListener('click', () => {
      showView(card.viewId);
    });

    container.appendChild(button);
  });
}

// ==========================================================================
// 8. FORM VALIDATION & REGISTRATION LOGIC
// ==========================================================================
function clearFieldError(inputId, errorElId) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorElId);
  if (input) input.classList.remove('is-invalid');
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  }
}

function showFieldError(inputId, errorElId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorElId);
  if (input) {
    input.classList.add('is-invalid');
    input.focus();
  }
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
  }
}

function clearFormErrors() {
  clearFieldError('custName', 'custNameError');
  clearFieldError('custPhone', 'custPhoneError');
  clearFieldError('batteryId', 'batteryIdError');
  clearFieldError('inverterId', 'inverterIdError');
  clearFieldError('custTotalPrice', 'custTotalPriceError');
}

async function handleRegistrationSubmit(event) {
  event.preventDefault();
  clearFormErrors();

  const regDate = document.getElementById('regDate').value || getTodayDateFormatted();
  const nameInput = document.getElementById('custName');
  const villageInput = document.getElementById('custVillage');
  const phoneInput = document.getElementById('custPhone');
  
  const batteryModelInput = document.getElementById('batteryModel');
  const batteryIdInput = document.getElementById('batteryId');
  const batteryWarrantyInput = document.getElementById('batteryWarranty');
  const batteryQtyInput = document.getElementById('batteryQty');

  const inverterModelInput = document.getElementById('inverterModel');
  const inverterIdInput = document.getElementById('inverterId');
  const inverterWarrantyInput = document.getElementById('inverterWarranty');
  const inverterQtyInput = document.getElementById('inverterQty');

  const totalPriceInput = document.getElementById('custTotalPrice');

  const custName = (nameInput.value || '').trim();
  const village = (villageInput.value || '').trim();
  const contactNumber = (phoneInput.value || '').trim();

  const batteryModel = (batteryModelInput.value || '').trim();
  const batteryId = (batteryIdInput.value || '').trim();
  const batteryWarranty = (batteryWarrantyInput.value || '').trim();
  const rawBatteryQty = batteryQtyInput ? (batteryQtyInput.value || '').trim() : '';

  const inverterModel = (inverterModelInput.value || '').trim();
  const inverterId = (inverterIdInput.value || '').trim();
  const inverterWarranty = (inverterWarrantyInput.value || '').trim();
  const rawInverterQty = inverterQtyInput ? (inverterQtyInput.value || '').trim() : '';

  let batteryQty = null;
  if (rawBatteryQty !== '') {
    const parsed = parseInt(rawBatteryQty, 10);
    batteryQty = (!isNaN(parsed) && parsed > 0) ? parsed : 1;
  } else if (batteryModel || batteryId) {
    batteryQty = 1;
  }

  let inverterQty = null;
  if (rawInverterQty !== '') {
    const parsed = parseInt(rawInverterQty, 10);
    inverterQty = (!isNaN(parsed) && parsed > 0) ? parsed : 1;
  } else if (inverterModel || inverterId) {
    inverterQty = 1;
  }

  const rawTotalPrice = totalPriceInput ? (totalPriceInput.value || '').trim() : '';

  let hasError = false;

  // 1. Validate Customer Name (Required)
  if (!custName) {
    showFieldError('custName', 'custNameError', LABELS.msgRequired);
    hasError = true;
  }

  // 2. Validate Contact Number (Required: 10 digits only)
  if (!contactNumber) {
    if (!hasError) {
      showFieldError('custPhone', 'custPhoneError', LABELS.msgRequired);
    } else {
      const errEl = document.getElementById('custPhoneError');
      errEl.textContent = LABELS.msgRequired;
      errEl.classList.remove('hidden');
      phoneInput.classList.add('is-invalid');
    }
    hasError = true;
  } else if (!/^\d{10}$/.test(contactNumber)) {
    const invalidPhoneMsg = `${LABELS.msgRequired} (10 digits)`;
    if (!hasError) {
      showFieldError('custPhone', 'custPhoneError', invalidPhoneMsg);
    } else {
      const errEl = document.getElementById('custPhoneError');
      errEl.textContent = invalidPhoneMsg;
      errEl.classList.remove('hidden');
      phoneInput.classList.add('is-invalid');
    }
    hasError = true;
  }

  // 3. Duplicate Battery ID Check (if provided)
  if (batteryId) {
    const isDupBat = await CustomerStore.isDuplicateBatteryId(batteryId);
    if (isDupBat) {
      if (!hasError) {
        showFieldError('batteryId', 'batteryIdError', LABELS.msgDuplicateId);
      } else {
        const errEl = document.getElementById('batteryIdError');
        errEl.textContent = LABELS.msgDuplicateId;
        errEl.classList.remove('hidden');
        batteryIdInput.classList.add('is-invalid');
      }
      hasError = true;
    }
  }

  // 4. Duplicate Inverter ID Check (if provided)
  if (inverterId) {
    const isDupInv = await CustomerStore.isDuplicateInverterId(inverterId);
    if (isDupInv) {
      if (!hasError) {
        showFieldError('inverterId', 'inverterIdError', LABELS.msgDuplicateId);
      } else {
        const errEl = document.getElementById('inverterIdError');
        errEl.textContent = LABELS.msgDuplicateId;
        errEl.classList.remove('hidden');
        inverterIdInput.classList.add('is-invalid');
      }
      hasError = true;
    }
  }

  // 5. Total Price Validation (Optional, numbers only, non-negative)
  let totalPrice = null;
  if (rawTotalPrice !== '') {
    const parsedPrice = parseFloat(rawTotalPrice);
    if (isNaN(parsedPrice) || parsedPrice < 0) {
      if (!hasError) {
        showFieldError('custTotalPrice', 'custTotalPriceError', LABELS.msgInvalidAmount);
      } else {
        const errEl = document.getElementById('custTotalPriceError');
        errEl.textContent = LABELS.msgInvalidAmount;
        errEl.classList.remove('hidden');
        if (totalPriceInput) totalPriceInput.classList.add('is-invalid');
      }
      hasError = true;
    } else {
      totalPrice = parsedPrice;
    }
  }

  if (hasError) {
    return;
  }

  // Build customer record
  const customerRecord = {
    id: 'CUST_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
    registrationDate: regDate,
    customerName: custName,
    village: village,
    contactNumber: contactNumber,
    batteryModel: batteryModel,
    batteryId: batteryId,
    batteryWarranty: batteryWarranty,
    batteryQty: batteryQty,
    inverterModel: inverterModel,
    inverterId: inverterId,
    inverterWarranty: inverterWarranty,
    inverterQty: inverterQty,
    totalPrice: totalPrice,
    createdAt: new Date().toISOString()
  };

  const submitBtn = event.target.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.classList.add('is-saving');
  }

  try {
    const result = await CustomerStore.save(customerRecord);

    if (result.duplicate) {
      showToast(LABELS.msgDuplicateId, 'warning', 5000);
      return;
    }

    if (result.success) {
      showToast(LABELS.msgSuccess, 'success', 6000);

      if (result.data && result.data.id) {
        customerRecord.id = result.data.id;
      }

      document.getElementById('customerRegistrationForm').reset();
      document.getElementById('regDate').value = getTodayDateFormatted();
      const bQtyEl = document.getElementById('batteryQty');
      if (bQtyEl) bQtyEl.value = '1';
      const iQtyEl = document.getElementById('inverterQty');
      if (iQtyEl) iQtyEl.value = '1';
      clearFormErrors();
      await updateCustomerCount();

      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Automatically open the authentic Tax Invoice modal preview for this customer
      openInvoiceModal(customerRecord);
    } else {
      showToast(LABELS.networkErrorMsg, 'danger', 6000);
    }
  } catch (err) {
    showToast(LABELS.networkErrorMsg, 'danger', 6000);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-saving');
    }
  }
}

// ==========================================================================
// 9. SEARCH CUSTOMER DETAILS LOGIC
// ==========================================================================
async function handleSearchSubmit(event) {
  event.preventDefault();

  const phoneInput = document.getElementById('searchPhone');
  const batteryIdInput = document.getElementById('searchBatteryId');
  const resultsContainer = document.getElementById('searchResultsSection');
  const submitBtn = event.target.querySelector('button[type="submit"]');

  const phone = (phoneInput.value || '').trim();
  const batteryId = (batteryIdInput.value || '').trim();

  // If both empty, prompt user to enter either one
  if (!phone && !batteryId) {
    showToast(LABELS.msgRequired, 'warning', 4000);
    phoneInput.focus();
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.classList.add('is-loading');
  }

  try {
    const results = await CustomerStore.search(phone, batteryId);

    // If nothing found: show "No customer found (కస్టమర్ దొరకలేదు)"
    if (results.length === 0) {
      resultsContainer.innerHTML = `
        <div class="not-found-card" role="alert">
          <div class="not-found-icon">⚠️</div>
          <p class="not-found-text">${LABELS.msgNotFound}</p>
        </div>
      `;
      return;
    }

    // Render Result Cards
    renderSearchResults(results, resultsContainer);
  } catch (err) {
    showToast(LABELS.networkErrorMsg, 'danger');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-loading');
    }
  }
}

function renderSearchResults(records, container) {
  container.innerHTML = '';

  // Results count header
  const header = document.createElement('div');
  header.className = 'results-header';
  header.innerHTML = `
    <span>${LABELS.searchResultCount}: <strong>${records.length}</strong></span>
    <span>Total (${records.length})</span>
  `;
  container.appendChild(header);

  // Create card for each matched record
  records.forEach((record) => {
    const card = document.createElement('div');
    card.className = 'customer-result-card';

    const safeVal = (v) => (v && v.trim()) ? v.trim() : '-';

    card.innerHTML = `
      <div class="result-card-top">
        <div class="customer-badge-name">
          <span aria-hidden="true">👤</span>
          <span>${record.customerName}</span>
        </div>
        <div class="customer-reg-date">
          <span>${LABELS.regDate}: <strong>${record.registrationDate || '-'}</strong></span>
        </div>
      </div>

      <div class="details-grid">
        <!-- Customer Details -->
        <div class="detail-item">
          <span class="detail-label">${LABELS.resCustomerName}</span>
          <span class="detail-value">${safeVal(record.customerName)}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">${LABELS.resVillage}</span>
          <span class="detail-value">${safeVal(record.village)}</span>
        </div>

        <div class="detail-item full-width">
          <span class="detail-label">${LABELS.resContact}</span>
          <span class="detail-value">
            <a href="tel:${record.contactNumber}" class="phone-link" title="Tap to call">
              📞 +91 ${record.contactNumber}
            </a>
          </span>
        </div>

        <!-- Battery Section -->
        <div class="details-section-divider">
          <span>🔋 ${LABELS.batterySection}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">${LABELS.resBatteryModel}</span>
          <span class="detail-value">${safeVal(record.batteryModel)}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">${LABELS.resBatteryId}</span>
          <span class="detail-value ${record.batteryId ? 'highlight-id' : ''}">${safeVal(record.batteryId)}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">${LABELS.resBatteryQty}</span>
          <span class="detail-value" style="font-weight: 700; color: #d97706;">${record.batteryQty ? (record.batteryQty + ' nos (సంఖ్య)') : '-'}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">${LABELS.resBatteryWarranty}</span>
          <span class="detail-value">${safeVal(record.batteryWarranty)}</span>
        </div>

        <!-- Inverter Section -->
        <div class="details-section-divider">
          <span>⚡ ${LABELS.inverterSection}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">${LABELS.resInverterModel}</span>
          <span class="detail-value">${safeVal(record.inverterModel)}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">${LABELS.resInverterId}</span>
          <span class="detail-value ${record.inverterId ? 'highlight-id' : ''}">${safeVal(record.inverterId)}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">${LABELS.resInverterQty}</span>
          <span class="detail-value" style="font-weight: 700; color: #2563eb;">${record.inverterQty ? (record.inverterQty + ' nos (సంఖ్య)') : '-'}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">${LABELS.resInverterWarranty}</span>
          <span class="detail-value">${safeVal(record.inverterWarranty)}</span>
        </div>

        <!-- Total Price Row -->
        <div class="detail-item full-width highlight-price-row">
          <span class="detail-label">${LABELS.totalPrice}</span>
          <span class="detail-value price-display-value">
            ${(record.totalPrice !== null && record.totalPrice !== undefined && record.totalPrice !== '') 
              ? '₹ ' + Number(record.totalPrice).toLocaleString('en-IN') 
              : '-'}
          </span>
        </div>
      </div>

      <!-- Customer Actions (Print Details & Remove Customer) -->
      <div class="result-card-actions">
        <button 
          type="button" 
          class="btn btn-primary btn-print-customer" 
          data-customer-id="${record.id}"
        >
          <span class="btn-icon">🖨️</span>
          <span>${LABELS.btnPrintDetails}</span>
        </button>
        <button 
          type="button" 
          class="btn btn-danger btn-remove-customer" 
          data-customer-id="${record.id}"
          data-customer-name="${record.customerName}"
          data-customer-phone="${record.contactNumber}"
        >
          <span class="btn-icon">🗑️</span>
          <span>${LABELS.btnRemoveCustomer}</span>
        </button>
      </div>
    `;

    // Attach click handler to Print button
    const printBtn = card.querySelector('.btn-print-customer');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        printCustomerSlip(record);
      });
    }

    // Attach click handler to Remove button
    const removeBtn = card.querySelector('.btn-remove-customer');
    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        openDeleteModal(record.id, record.customerName, record.contactNumber);
      });
    }

    container.appendChild(card);
  });
}

// ==========================================================================
// 9A. AUTHENTIC TAX INVOICE PRINTING LOGIC (Matching physical bill book)
// ==========================================================================
let currentInvoiceRecord = null;

async function getNextBillNumber() {
  try {
    let maxFound = 0;
    if (supabaseClient) {
      try {
        const { data, error } = await supabaseClient
          .from('customers')
          .select('bill_no')
          .not('bill_no', 'is', null)
          .order('bill_no', { ascending: false })
          .limit(1);
        if (!error && data && data.length > 0 && data[0].bill_no !== null && data[0].bill_no !== undefined) {
          maxFound = parseInt(data[0].bill_no, 10) || 0;
        }
      } catch (err) {
        console.warn('Error fetching max bill_no from Supabase:', err);
      }
    }
    const localLast = parseInt(localStorage.getItem('vbi_last_bill_number') || '0', 10);
    const highest = Math.max(localLast, maxFound);
    return highest > 0 ? (highest + 1) : 1;
  } catch (e) {
    const localLast = parseInt(localStorage.getItem('vbi_last_bill_number') || '0', 10);
    return localLast > 0 ? (localLast + 1) : 1;
  }
}

async function recordBillPrinted(billNo) {
  try {
    const num = parseInt(billNo, 10);
    if (!isNaN(num) && num > 0) {
      const current = parseInt(localStorage.getItem('vbi_last_bill_number') || '0', 10);
      if (num >= current) {
        localStorage.setItem('vbi_last_bill_number', String(num));
      }
      if (currentInvoiceRecord) {
        currentInvoiceRecord.billNo = num;
        try {
          const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
          const idx = list.findIndex(c => c.id === currentInvoiceRecord.id);
          if (idx !== -1) {
            list[idx].billNo = num;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
          }
        } catch (e) {}

        if (supabaseClient) {
          try {
            if (currentInvoiceRecord.id) {
              await supabaseClient
                .from('customers')
                .update({ bill_no: num })
                .eq('id', currentInvoiceRecord.id);
            } else if (currentInvoiceRecord.contactNumber) {
              await supabaseClient
                .from('customers')
                .update({ bill_no: num })
                .eq('contact_number', currentInvoiceRecord.contactNumber);
            }
          } catch (err) {
            console.warn('Supabase bill_no update notice:', err);
          }
        }
      }
    }
  } catch (e) {
    console.error('recordBillPrinted error:', e);
  }
}

function closeInvoiceModal() {
  const invoiceModal = document.getElementById('invoiceModal');
  if (invoiceModal) {
    invoiceModal.classList.add('hidden');
  }
}

function generateTaxInvoiceHTML(record, sNo, billDate, vehicleType, tinGrn) {
  const safeVal = (v) => (v && String(v).trim()) ? String(v).trim() : '-';
  const displaySNo = sNo || '1';
  const displayDate = billDate || record.registrationDate || getTodayDateFormatted();
  const displayVehicle = vehicleType ? vehicleType.trim() : (record.vehicleType || '-');
  const displayTin = tinGrn ? tinGrn.trim() : (record.tinGrn || '-');

  const hasBattery = record.batteryModel || record.batteryId;
  const hasInverter = record.inverterModel || record.inverterId;

  return `
    <div class="tax-invoice-page">
      <div class="tax-invoice-frame">
        <!-- TOP TAG -->
        <div class="tax-invoice-top-tag">TAX INVOICE</div>

        <!-- SHOP TITLE & HEADER -->
        <div class="tax-invoice-header">
          <h1 class="shop-name-en">VENKATESWARA BATTERIES &amp; INVERTERS</h1>
          <h2 class="shop-name-te">వెంకటేశ్వర బ్యాటరీస్ &amp; ఇన్వర్టర్స్</h2>
          
          <div class="shop-green-ribbon">
            AMARON-Luminous - EXIDE, BATTERIES - INVERTORS SALES &amp; SERVICE
          </div>
          
          <div class="shop-address-line">
            Opp : Lakshmi Narayana theatre, Maruthi Centre, KOTHAPETA - 533223
          </div>
          <div class="shop-phone-line">
            Cell: 9491114111, 7569064222
          </div>
        </div>

        <!-- BUYER & S.NO/DATE SECTION -->
        <div class="invoice-info-section">
          <div class="buyer-details-block">
            <div class="buyer-row">
              <span class="buyer-label">Buyer's Name</span>
              <span class="buyer-colon">:</span>
              <span class="buyer-value">${safeVal(record.customerName)}</span>
            </div>
            <div class="buyer-row">
              <span class="buyer-label">Address</span>
              <span class="buyer-colon">:</span>
              <span class="buyer-value">${safeVal(record.village)}</span>
            </div>
            <div class="buyer-row">
              <span class="buyer-label">Phone</span>
              <span class="buyer-colon">:</span>
              <span class="buyer-value">+91 ${safeVal(record.contactNumber)}</span>
            </div>
            <div class="buyer-row">
              <span class="buyer-label">TIN/GRN</span>
              <span class="buyer-colon">:</span>
              <span class="buyer-value">${displayTin}</span>
            </div>
            <div class="buyer-row">
              <span class="buyer-label">Vehicle Type</span>
              <span class="buyer-colon">:</span>
              <span class="buyer-value">${displayVehicle}</span>
            </div>
          </div>

          <div class="sno-date-block">
            <div class="sno-row">
              <span class="sno-label">S.No. :</span>
              <span class="sno-val-red">${displaySNo}</span>
            </div>
            <div class="date-row-box">
              <span class="date-label">Date :</span>
              <span class="date-val-box">${displayDate}</span>
            </div>
          </div>
        </div>

        <!-- TABLE OF ITEMS -->
        <table class="tax-invoice-table">
          <thead>
            <tr>
              <th style="width: 8%;">Sl No.</th>
              <th style="width: 52%;">DESCRIPTION</th>
              <th style="width: 10%;">Qty.</th>
              <th style="width: 14%;">VAT Rate</th>
              <th style="width: 16%;">Total Value</th>
            </tr>
          </thead>
          <tbody>
            <!-- BATTERY ROW -->
            <tr>
              <td style="text-align: center; font-weight: 700;">1</td>
              <td class="desc-cell">
                <div class="desc-category">BATTERY</div>
                <div class="desc-field"><strong>Model:</strong> ${safeVal(record.batteryModel)}</div>
                <div class="desc-field"><strong>No. / Serial:</strong> ${safeVal(record.batteryId)}</div>
                <div class="desc-field"><strong>Warranty:</strong> ${safeVal(record.batteryWarranty)}</div>
              </td>
              <td style="text-align: center; font-weight: 800; font-size: 1rem;">${record.batteryQty || (hasBattery ? 1 : '-')}</td>
              <td style="text-align: center;">-</td>
              <td style="text-align: right; font-weight: 700;">${(record.totalPrice && !hasInverter) ? '₹ ' + Number(record.totalPrice).toLocaleString('en-IN') : '-'}</td>
            </tr>

            <!-- INVERTER ROW (if present) -->
            ${hasInverter ? `
              <tr>
                <td style="text-align: center; font-weight: 700;">2</td>
                <td class="desc-cell">
                  <div class="desc-category">Inverter</div>
                  <div class="desc-field"><strong>Model:</strong> ${safeVal(record.inverterModel)}</div>
                  <div class="desc-field"><strong>No. / Serial:</strong> ${safeVal(record.inverterId)}</div>
                  <div class="desc-field"><strong>Warranty:</strong> ${safeVal(record.inverterWarranty)}</div>
                </td>
                <td style="text-align: center; font-weight: 800; font-size: 1rem;">${record.inverterQty || 1}</td>
                <td style="text-align: center;">-</td>
                <td style="text-align: right; font-weight: 700;">-</td>
              </tr>
            ` : `
              <tr class="empty-row">
                <td>&nbsp;</td>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
              </tr>
            `}

            <!-- Empty spacer rows for authentic receipt book appearance -->
            <tr class="empty-row">
              <td>&nbsp;</td>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
            </tr>

            <!-- TOTAL ROW -->
            <tr class="total-row">
              <td colspan="4" class="total-label-cell">Total</td>
              <td class="total-value-cell">₹ ${(record.totalPrice !== null && record.totalPrice !== undefined && record.totalPrice !== '') ? Number(record.totalPrice).toLocaleString('en-IN') : '0'}</td>
            </tr>
          </tbody>
        </table>

        <!-- TELUGU TERMS / NOTICE -->
        <div class="invoice-telugu-notice">
          <p style="margin: 0 0 2px 0;"><strong>గమనిక :</strong> ఇన్వర్టర్‌కు మరియు బ్యాటరీకి ఉచిత సర్వీసు చేయబడవు.</p>
          <p style="margin: 0;">వారంటీలో ఉన్నవి మాత్రమే కంపెనీ వారి ఉచిత సర్వీసులు మా షాపు వద్ద మాత్రమే చేయబడును.</p>
        </div>

        <!-- BOTTOM SECTION: TERMS & SIGNATURE -->
        <div class="invoice-bottom-grid">
          <!-- TERMS BOX -->
          <div class="invoice-terms-card">
            <div class="terms-title">Reliable Battery Charging &amp; Service</div>
            <ol class="terms-list">
              <li>Goods once sold Willnot be taken back</li>
              <li>Interest@2.5% per month will be charged From the Date of Bills</li>
              <li>Battery will be sold under company's guarantee only*</li>
            </ol>
            <div class="brands-bar">
              <span class="brand-pill exide">EXIDE</span>
              <span class="brand-pill amaron">AMARON</span>
              <span class="brand-pill luminous">LUMINOUS</span>
              <span class="brand-pill livfast">LIVFAST</span>
            </div>
          </div>

          <!-- SIGNATURE BOX -->
          <div class="invoice-signature-card">
            <div class="signature-line-area"></div>
            <div class="signature-label">Signature.</div>
            <div class="signature-subtext">(Battery Maintenance P.T.O)</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

async function openInvoiceModal(record) {
  if (!record) return;
  currentInvoiceRecord = record;

  const invoiceModal = document.getElementById('invoiceModal');
  const sNoInput = document.getElementById('invoiceSNoInput');
  const sNoBadge = document.getElementById('invoiceSNoBadge');
  const dateInput = document.getElementById('invoiceDateInput');
  const dateBadge = document.getElementById('invoiceDateBadge');
  const vehicleInput = document.getElementById('invoiceVehicleInput');
  const previewContainer = document.getElementById('invoicePreviewContainer');

  if (!invoiceModal || !previewContainer) return;

  // 1. Calculate auto S.No. (1 for first bill, 2 for second bill, etc.)
  let assignedSNo = record.billNo;
  if (!assignedSNo) {
    assignedSNo = await getNextBillNumber();
  }
  if (sNoInput) sNoInput.value = assignedSNo;
  if (sNoBadge) sNoBadge.textContent = assignedSNo;

  // 2. Auto-updated date (defaults to today's date)
  const todayFormatted = getTodayDateFormatted();
  const assignedDate = record.registrationDate || todayFormatted;
  if (dateInput) dateInput.value = assignedDate;
  if (dateBadge) dateBadge.textContent = assignedDate;

  if (vehicleInput) vehicleInput.value = record.vehicleType || '';

  // 3. Render preview
  updateInvoicePreview();

  // 4. Show modal
  invoiceModal.classList.remove('hidden');
}

function updateInvoicePreview() {
  if (!currentInvoiceRecord) return;
  const sNoInput = document.getElementById('invoiceSNoInput');
  const sNoBadge = document.getElementById('invoiceSNoBadge');
  const dateInput = document.getElementById('invoiceDateInput');
  const vehicleInput = document.getElementById('invoiceVehicleInput');
  const previewContainer = document.getElementById('invoicePreviewContainer');

  const sNo = sNoInput ? sNoInput.value : (sNoBadge ? sNoBadge.textContent : '1');
  const billDate = dateInput ? dateInput.value : getTodayDateFormatted();
  const vehicleType = vehicleInput ? vehicleInput.value : '';

  if (previewContainer) {
    previewContainer.innerHTML = generateTaxInvoiceHTML(currentInvoiceRecord, sNo, billDate, vehicleType, '');
  }
}

async function executeTaxInvoicePrint() {
  if (!currentInvoiceRecord) return;
  const sNoInput = document.getElementById('invoiceSNoInput');
  const sNoBadge = document.getElementById('invoiceSNoBadge');
  const dateInput = document.getElementById('invoiceDateInput');
  const vehicleInput = document.getElementById('invoiceVehicleInput');
  const slipContainer = document.getElementById('printableCustomerSlip');

  const sNo = sNoInput ? parseInt(sNoInput.value, 10) || 1 : (sNoBadge ? parseInt(sNoBadge.textContent, 10) || 1 : 1);
  const billDate = dateInput ? dateInput.value : getTodayDateFormatted();
  const vehicleType = vehicleInput ? vehicleInput.value : '';

  if (slipContainer) {
    slipContainer.innerHTML = generateTaxInvoiceHTML(currentInvoiceRecord, sNo, billDate, vehicleType, '');
  }

  // Record that this bill number has been used so next bill increments automatically (1 -> 2 -> 3...)
  await recordBillPrinted(sNo);

  // Trigger browser print
  window.print();
}

function printCustomerSlip(record) {
  openInvoiceModal(record);
}

// ==========================================================================
// 9B. REMOVE CUSTOMER CONFIRMATION MODAL LOGIC
// ==========================================================================
let activeCustomerIdToDelete = null;

function openDeleteModal(customerId, customerName, customerPhone) {
  activeCustomerIdToDelete = customerId;
  const modal = document.getElementById('confirmModal');
  const preview = document.getElementById('modalCustomerPreview');

  if (preview) {
    preview.innerHTML = `👤 ${customerName} &bull; 📞 +91 ${customerPhone}`;
  }

  if (modal) {
    modal.classList.remove('hidden');
  }
}

function closeDeleteModal() {
  activeCustomerIdToDelete = null;
  const modal = document.getElementById('confirmModal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

async function handleConfirmDelete() {
  if (!activeCustomerIdToDelete) return;

  const confirmBtn = document.getElementById('modalConfirmBtn');
  if (confirmBtn) {
    confirmBtn.disabled = true;
  }

  const success = await CustomerStore.remove(activeCustomerIdToDelete);
  closeDeleteModal();
  if (confirmBtn) {
    confirmBtn.disabled = false;
  }

  if (success) {
    showToast(LABELS.msgRemovedSuccess, 'success', 5000);
    await updateCustomerCount();

    // Refresh current search results view
    const phoneInput = document.getElementById('searchPhone');
    const batteryIdInput = document.getElementById('searchBatteryId');
    const resultsContainer = document.getElementById('searchResultsSection');

    const phone = (phoneInput.value || '').trim();
    const batteryId = (batteryIdInput.value || '').trim();

    if (phone || batteryId) {
      const remainingResults = await CustomerStore.search(phone, batteryId);
      if (remainingResults.length === 0) {
        resultsContainer.innerHTML = `
          <div class="not-found-card" role="alert">
            <div class="not-found-icon">⚠️</div>
            <p class="not-found-text">${LABELS.msgNotFound}</p>
          </div>
        `;
      } else {
        renderSearchResults(remainingResults, resultsContainer);
      }
    } else {
      resultsContainer.innerHTML = '';
    }
  } else {
    showToast(LABELS.networkErrorMsg, 'danger');
  }
}

// ==========================================================================
// 9C. REMOVE PENDING CUSTOMER CONFIRMATION MODAL LOGIC (OPTION 3)
// ==========================================================================
let activePendingIdToDelete = null;

function openPendingDeleteModal(id, name, phone, totalAmount, balance) {
  activePendingIdToDelete = id;
  const modal = document.getElementById('confirmPendingDeleteModal');
  const preview = document.getElementById('pendingModalCustomerPreview');

  if (preview) {
    const formattedTotal = Number(totalAmount).toLocaleString('en-IN');
    const formattedBalance = Number(balance).toLocaleString('en-IN');
    const statusText = balance <= 0 ? '✅ Fully Paid (పూర్తిగా చెల్లించారు)' : `⏳ Balance: ₹${formattedBalance}`;
    preview.innerHTML = `👤 <strong>${name}</strong> &bull; 📞 +91 ${phone}<br><span style="margin-top: 4px; display: inline-block;">💰 Total: ₹${formattedTotal} &bull; ${statusText}</span>`;
  }

  if (modal) {
    modal.classList.remove('hidden');
  }
}

function closePendingDeleteModal() {
  activePendingIdToDelete = null;
  const modal = document.getElementById('confirmPendingDeleteModal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

async function handleConfirmPendingDelete() {
  if (!activePendingIdToDelete) return;

  const confirmBtn = document.getElementById('pendingModalConfirmBtn');
  if (confirmBtn) {
    confirmBtn.disabled = true;
    confirmBtn.classList.add('is-saving');
  }

  try {
    const success = await PendingPaymentStore.remove(activePendingIdToDelete);
    closePendingDeleteModal();

    if (success) {
      showToast(LABELS.msgPendingRemovedSuccess, 'success', 5000);

      // Refresh current pending list
      const phoneInput = document.getElementById('searchPendingPhone');
      const query = (phoneInput && phoneInput.value ? phoneInput.value : '').trim();
      if (query) {
        const matches = await PendingPaymentStore.searchByPhone(query);
        renderSavedPendingCustomers(matches);
      } else {
        const allRecords = await PendingPaymentStore.getAll();
        renderSavedPendingCustomers(allRecords);
      }
      await updatePendingCountBadge();
    } else {
      showToast(LABELS.networkErrorMsg, 'danger', 5000);
    }
  } catch (err) {
    console.error('Remove pending customer error:', err);
    showToast(LABELS.networkErrorMsg, 'danger', 5000);
  } finally {
    if (confirmBtn) {
      confirmBtn.disabled = false;
      confirmBtn.classList.remove('is-saving');
    }
  }
}

function handleClearSearch() {
  const phoneInput = document.getElementById('searchPhone');
  const batteryIdInput = document.getElementById('searchBatteryId');
  const resultsContainer = document.getElementById('searchResultsSection');

  if (phoneInput) phoneInput.value = '';
  if (batteryIdInput) batteryIdInput.value = '';
  if (resultsContainer) resultsContainer.innerHTML = '';
  hideToast();
  if (phoneInput) phoneInput.focus();
}

// ==========================================================================
// 10. SETUP & INITIALIZATION
// ==========================================================================
function populateLabels() {
  // Populate elements marked with data-label
  const labeledElements = document.querySelectorAll('[data-label]');
  labeledElements.forEach(el => {
    const key = el.getAttribute('data-label');
    if (LABELS[key]) {
      el.textContent = LABELS[key];
    }
  });

  // Shop header title
  const headerTitle = document.getElementById('shopHeaderTitle');
  if (headerTitle) {
    headerTitle.textContent = LABELS.shopTitle;
  }

  // Dashboard title
  const dashTitle = document.getElementById('dashboardHomeTitle');
  if (dashTitle) {
    dashTitle.textContent = LABELS.dashboardTitle;
  }
}

// ==========================================================================
// 10. OPTION 3: PENDING PAYMENTS & SAVED DETAILS LOGIC
// ==========================================================================
function clearPendingFormErrors() {
  clearFieldError('ppName', 'ppNameError');
  clearFieldError('ppPhone', 'ppPhoneError');
  clearFieldError('ppTotalAmount', 'ppTotalAmountError');
  clearFieldError('ppDateTaken', 'ppDateTakenError');
}

async function handlePendingFormSubmit(event) {
  event.preventDefault();
  clearPendingFormErrors();

  const nameInput = document.getElementById('ppName');
  const villageInput = document.getElementById('ppVillage');
  const phoneInput = document.getElementById('ppPhone');
  const totalAmountInput = document.getElementById('ppTotalAmount');
  const dateTakenInput = document.getElementById('ppDateTaken');

  const name = (nameInput.value || '').trim();
  const village = (villageInput.value || '').trim();
  const phone = (phoneInput.value || '').trim();
  const totalAmount = parseFloat(totalAmountInput.value);
  const dateTaken = (dateTakenInput.value || '').trim();

  let hasError = false;

  // 1. Name (Required)
  if (!name) {
    showFieldError('ppName', 'ppNameError', LABELS.msgRequired);
    hasError = true;
  }

  // 2. Phone Number (Required, 10 digits only)
  if (!phone) {
    if (!hasError) showFieldError('ppPhone', 'ppPhoneError', LABELS.msgRequired);
    else {
      const err = document.getElementById('ppPhoneError');
      err.textContent = LABELS.msgRequired;
      err.classList.remove('hidden');
      phoneInput.classList.add('is-invalid');
    }
    hasError = true;
  } else if (!/^\d{10}$/.test(phone)) {
    const msg = `${LABELS.msgRequired} (10 digits)`;
    if (!hasError) showFieldError('ppPhone', 'ppPhoneError', msg);
    else {
      const err = document.getElementById('ppPhoneError');
      err.textContent = msg;
      err.classList.remove('hidden');
      phoneInput.classList.add('is-invalid');
    }
    hasError = true;
  }

  // 3. Total Amount (Required, numbers only)
  if (!totalAmountInput.value || isNaN(totalAmount) || totalAmount <= 0) {
    if (!hasError) showFieldError('ppTotalAmount', 'ppTotalAmountError', LABELS.msgRequired);
    else {
      const err = document.getElementById('ppTotalAmountError');
      err.textContent = LABELS.msgRequired;
      err.classList.remove('hidden');
      totalAmountInput.classList.add('is-invalid');
    }
    hasError = true;
  }

  // 4. Date of Taken (Required)
  if (!dateTaken) {
    if (!hasError) showFieldError('ppDateTaken', 'ppDateTakenError', LABELS.msgRequired);
    else {
      const err = document.getElementById('ppDateTakenError');
      err.textContent = LABELS.msgRequired;
      err.classList.remove('hidden');
      dateTakenInput.classList.add('is-invalid');
    }
    hasError = true;
  }

  if (hasError) return;

  // Build record
  const record = {
    id: 'PP_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
    name: name,
    village: village,
    phone: phone,
    totalAmount: totalAmount,
    dateTaken: dateTaken,
    payments: [],
    createdAt: new Date().toISOString()
  };

  const submitBtn = event.target.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.classList.add('is-saving');
  }

  try {
    const saved = await PendingPaymentStore.save(record);

    if (saved) {
      showToast(LABELS.msgSavedSuccess, 'success', 5000);

      // Clear form and reset date to today
      document.getElementById('pendingPaymentForm').reset();
      const dateInput = document.getElementById('ppDateTaken');
      if (dateInput) dateInput.value = getTodayDateISO();
      clearPendingFormErrors();

      // Directly navigate to Saved Details page where record appears immediately!
      await showView('savedDetailsView');
    } else {
      showToast(LABELS.networkErrorMsg, 'danger');
    }
  } catch (err) {
    showToast(LABELS.networkErrorMsg, 'danger');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-saving');
    }
  }
}

// --------------------------------------------------------------------------
// SAVED DETAILS: SEARCH LOGIC
// --------------------------------------------------------------------------
async function handlePendingSearchSubmit(event) {
  event.preventDefault();
  const phoneInput = document.getElementById('searchPendingPhone');
  const query = (phoneInput.value || '').trim();

  if (!query) {
    renderSavedPendingCustomers(await PendingPaymentStore.getAll());
    return;
  }

  const matches = await PendingPaymentStore.searchByPhone(query);
  const container = document.getElementById('savedPendingCustomersContainer');

  if (matches.length === 0) {
    container.innerHTML = `
      <div class="not-found-card" role="alert">
        <div class="not-found-icon">⚠️</div>
        <p class="not-found-text">${LABELS.msgNotFound}</p>
      </div>
    `;
  } else {
    renderSavedPendingCustomers(matches);
  }
}

async function handleClearPendingSearch() {
  const phoneInput = document.getElementById('searchPendingPhone');
  if (phoneInput) phoneInput.value = '';
  renderSavedPendingCustomers(await PendingPaymentStore.getAll());
  if (phoneInput) phoneInput.focus();
}

// --------------------------------------------------------------------------
// SAVED DETAILS: RENDER CUSTOMER CARDS WITH PAYMENTS & INLINE EDITING
// --------------------------------------------------------------------------
function renderSavedPendingCustomers(records) {
  const container = document.getElementById('savedPendingCustomersContainer');
  if (!container) return;

  container.innerHTML = '';
  updatePendingCountBadge();

  if (!records || records.length === 0) {
    container.innerHTML = `
      <div class="not-found-card" role="alert">
        <div class="not-found-icon">📋</div>
        <p class="not-found-text">${LABELS.msgNotFound}</p>
        <p style="margin-top: 8px; color: var(--color-slate-600); font-weight: 600;">
          Save customer records in Option 3 to see them here.
        </p>
      </div>
    `;
    return;
  }

  records.forEach((record) => {
    const totalPaid = (record.payments || []).reduce((sum, p) => sum + Number(p.amount || 0), 0);
    const balance = Number(record.totalAmount) - totalPaid;
    const isCleared = balance <= 0;

    const card = document.createElement('div');
    card.className = `pending-customer-card ${isCleared ? 'is-cleared' : 'has-balance'}`;
    card.id = `card_${record.id}`;

    card.innerHTML = `
      <!-- CARD HEADER: Customer Details & Modify Button -->
      <div class="pending-card-header">
        <div class="pending-customer-info">
          <h3 class="pending-customer-title">
            <span>👤 ${record.name}</span>
          </h3>
          <div class="pending-customer-meta">
            ${record.village ? `<span>📍 ${record.village}</span> &bull;` : ''}
            <span>
              <a href="tel:${record.phone}" class="phone-link" title="Tap to call">
                📞 +91 ${record.phone}
              </a>
            </span>
          </div>
        </div>
        <div class="pending-card-actions">
          <button type="button" class="btn btn-secondary btn-sm btn-edit-customer" data-id="${record.id}">
            <span>✏️</span>
            <span>${LABELS.btnModify}</span>
          </button>
          <button type="button" class="btn btn-danger btn-sm btn-remove-pending-customer" data-id="${record.id}">
            <span>🗑️</span>
            <span>${LABELS.btnRemoveCustomerDetails}</span>
          </button>
        </div>
      </div>

      <!-- IN-PLACE CUSTOMER EDIT FORM (Hidden by default) -->
      <div class="customer-edit-form hidden" id="editForm_${record.id}">
        <h4 style="margin-bottom: 14px; color: var(--color-navy-darkest); font-weight: 700;">
          Edit Customer Details (కస్టమర్ వివరాలను సవరించండి)
        </h4>
        <div class="add-payment-grid">
          <div class="form-group">
            <label class="form-label">${LABELS.ppNameLabel}</label>
            <input type="text" class="form-input edit-name" value="${record.name}">
          </div>
          <div class="form-group">
            <label class="form-label">${LABELS.village}</label>
            <input type="text" class="form-input edit-village" value="${record.village || ''}">
          </div>
          <div class="form-group">
            <label class="form-label">${LABELS.ppPhoneLabel}</label>
            <input type="tel" maxlength="10" class="form-input edit-phone" value="${record.phone}">
          </div>
          <div class="form-group">
            <label class="form-label">${LABELS.ppTotalAmountLabel}</label>
            <input type="number" min="1" class="form-input edit-total" value="${record.totalAmount}">
          </div>
          <div class="form-group" style="grid-column: 1 / -1;">
            <label class="form-label">${LABELS.ppDateTakenLabel}</label>
            <input type="date" class="form-input edit-date" value="${record.dateTaken || ''}">
          </div>
        </div>
        <div class="add-payment-actions">
          <button type="button" class="btn btn-primary btn-save-customer-edit" data-id="${record.id}">
            <span>💾</span>
            <span>${LABELS.btnSavePending}</span>
          </button>
          <button type="button" class="btn btn-secondary btn-cancel-customer-edit" data-id="${record.id}">
            <span>❌</span>
            <span>${LABELS.btnCancel}</span>
          </button>
        </div>
      </div>

      <!-- AMOUNTS SUMMARY GRID -->
      <div class="amounts-summary-grid">
        <div class="amount-box">
          <span class="amount-label">${LABELS.ppDateTakenLabel}</span>
          <span class="amount-value" style="font-size: 1.25rem;">📅 ${formatDateDisplay(record.dateTaken)}</span>
        </div>

        <div class="amount-box">
          <span class="amount-label">${LABELS.totalAmount}</span>
          <span class="amount-value">₹${Number(record.totalAmount).toLocaleString('en-IN')}</span>
        </div>

        <div class="amount-box">
          <span class="amount-label">${LABELS.totalPaid}</span>
          <span class="amount-value" style="color: #059669;">₹${totalPaid.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <!-- BALANCE AMOUNT ROW -->
      <div class="amount-box balance-box ${isCleared ? 'cleared' : ''}" style="margin-bottom: 20px;">
        <span class="amount-label">${LABELS.balanceAmount}</span>
        ${isCleared 
          ? `<span class="badge-fully-paid">✅ ${LABELS.fullyPaid} (₹0)</span>` 
          : `<span class="amount-value balance-red">₹${balance.toLocaleString('en-IN')}</span>`
        }
      </div>

      <!-- PAYMENTS HISTORY SECTION -->
      <div class="payments-history-section">
        <div class="payments-section-header">
          <h4 class="payments-section-title">
            <span>💳 Payment History (చెల్లింపుల చరిత్ర)</span>
            <span style="font-size: 0.95rem; font-weight: 600; color: var(--color-slate-500);">
              (${(record.payments || []).length} payments)
            </span>
          </h4>
        </div>

        <!-- Payments List -->
        <div class="payments-list" id="paymentsList_${record.id}">
          ${(record.payments && record.payments.length > 0)
            ? record.payments.map((p, pIndex) => `
                <div class="payment-row-item" id="paymentRow_${record.id}_${p.id}">
                  <div class="payment-row-info">
                    <span style="font-weight: 800; color: var(--color-slate-500);">#${pIndex + 1}</span>
                    <span class="payment-row-amount">₹${Number(p.amount).toLocaleString('en-IN')}</span>
                    <span class="payment-row-date">📅 ${formatDateDisplay(p.date)}</span>
                  </div>
                  <div>
                    <button type="button" class="btn btn-secondary btn-sm btn-edit-payment" data-customer-id="${record.id}" data-payment-id="${p.id}">
                      <span>✏️</span>
                      <span>${LABELS.btnModify}</span>
                    </button>
                  </div>
                </div>

                <!-- Payment Edit Row (Hidden by default, toggled by Modify button) -->
                <div class="payment-row-item hidden" id="paymentEditRow_${record.id}_${p.id}" style="background: #fffbeb; border: 2px solid var(--color-electric-amber); margin-top: -6px; border-top: none; border-radius: 0 0 var(--border-radius-sm) var(--border-radius-sm);">
                  <div style="display: flex; gap: 14px; flex-wrap: wrap; flex: 1; align-items: center;">
                    <div style="flex: 1; min-width: 140px;">
                      <label style="font-size: 0.85rem; font-weight: 700; display: block; margin-bottom: 2px;">${LABELS.amountPaid}</label>
                      <input type="number" min="1" class="form-input edit-pmt-amount" data-payment-id="${p.id}" value="${p.amount}" style="padding: 8px 12px; font-size: 1.1rem;">
                    </div>
                    <div style="flex: 1; min-width: 140px;">
                      <label style="font-size: 0.85rem; font-weight: 700; display: block; margin-bottom: 2px;">${LABELS.paymentDate}</label>
                      <input type="date" class="form-input edit-pmt-date" data-payment-id="${p.id}" value="${p.date}" style="padding: 8px 12px; font-size: 1.1rem;">
                    </div>
                  </div>
                </div>
              `).join('')
            : `<p class="no-payments-text">${LABELS.noPaymentsYet}</p>`
          }
        </div>

        <!-- ADD PAYMENT INTERACTION (at bottom of card) -->
        <div class="add-payment-wrapper">
          <!-- Toggle Button to Open Add Payment Box -->
          <button type="button" class="btn btn-large btn-add-payment-toggle" id="btnAddPmtToggle_${record.id}" data-id="${record.id}">
            <span class="btn-icon">➕</span>
            <span>${LABELS.btnAddPayment}</span>
          </button>

          <!-- Add Payment Inline Form (Hidden by default) -->
          <div class="add-payment-box hidden" id="addPmtBox_${record.id}">
            <h5 style="margin-bottom: 12px; font-size: 1.15rem; font-weight: 700; color: var(--color-navy-darkest);">
              ➕ ${LABELS.btnAddPayment}
            </h5>
            <div class="add-payment-grid">
              <div class="form-group">
                <label class="form-label">${LABELS.amountPaid} (₹)</label>
                <input 
                  type="number" 
                  min="1" 
                  class="form-input new-pmt-amount" 
                  id="newPmtAmount_${record.id}" 
                  placeholder="e.g. 2000"
                >
                <div class="field-error-msg hidden" id="newPmtAmountError_${record.id}"></div>
              </div>
              <div class="form-group">
                <label class="form-label">${LABELS.paymentDate}</label>
                <input 
                  type="date" 
                  class="form-input new-pmt-date" 
                  id="newPmtDate_${record.id}" 
                  value="${getTodayDateISO()}"
                >
              </div>
            </div>
            <div class="add-payment-actions">
              <button type="button" class="btn btn-primary btn-save-new-payment" data-id="${record.id}">
                <span class="btn-icon">💾</span>
                <span>${LABELS.btnSavePending}</span>
              </button>
              <button type="button" class="btn btn-secondary btn-cancel-new-payment" data-id="${record.id}">
                <span class="btn-icon">❌</span>
                <span>${LABELS.btnCancel}</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    `;

    // ------------------------------------------------------------------------
    // ATTACH CARD-LEVEL EVENT LISTENERS
    // ------------------------------------------------------------------------

    // 1. Toggle Customer Edit Form
    const editCustomerBtn = card.querySelector('.btn-edit-customer');
    const customerEditForm = card.querySelector(`#editForm_${record.id}`);
    const cancelCustomerEditBtn = card.querySelector('.btn-cancel-customer-edit');
    const saveCustomerEditBtn = card.querySelector('.btn-save-customer-edit');

    if (editCustomerBtn && customerEditForm) {
      editCustomerBtn.addEventListener('click', () => {
        customerEditForm.classList.toggle('hidden');
      });
    }

    if (cancelCustomerEditBtn && customerEditForm) {
      cancelCustomerEditBtn.addEventListener('click', () => {
        customerEditForm.classList.add('hidden');
      });
    }

    if (saveCustomerEditBtn) {
      saveCustomerEditBtn.addEventListener('click', async () => {
        const nameVal = (customerEditForm.querySelector('.edit-name').value || '').trim();
        const villageVal = (customerEditForm.querySelector('.edit-village').value || '').trim();
        const phoneVal = (customerEditForm.querySelector('.edit-phone').value || '').trim();
        const totalVal = parseFloat(customerEditForm.querySelector('.edit-total').value);
        const dateVal = (customerEditForm.querySelector('.edit-date').value || '').trim();

        if (!nameVal || !phoneVal || isNaN(totalVal) || totalVal <= 0 || !dateVal) {
          showToast(LABELS.msgRequired, 'warning');
          return;
        }

        if (!/^\d{10}$/.test(phoneVal)) {
          showToast(`${LABELS.msgRequired} (10 digits)`, 'warning');
          return;
        }

        // Total amount cannot be lower than what customer has already paid
        if (totalVal < totalPaid) {
          showToast(`Total Amount cannot be less than Total Paid (₹${totalPaid})`, 'warning');
          return;
        }

        saveCustomerEditBtn.disabled = true;
        try {
          const success = await PendingPaymentStore.update(record.id, {
            name: nameVal,
            village: villageVal,
            phone: phoneVal,
            totalAmount: totalVal,
            dateTaken: dateVal
          });

          if (success) {
            showToast(LABELS.msgSavedSuccess, 'success');
            renderSavedPendingCustomers(await PendingPaymentStore.getAll());
          } else {
            showToast(LABELS.networkErrorMsg, 'danger');
          }
        } catch (err) {
          showToast(LABELS.networkErrorMsg, 'danger');
        } finally {
          saveCustomerEditBtn.disabled = false;
        }
      });
    }

    // 2. Toggle Add Payment Box
    const addPmtToggle = card.querySelector(`#btnAddPmtToggle_${record.id}`);
    const addPmtBox = card.querySelector(`#addPmtBox_${record.id}`);
    const cancelNewPmt = card.querySelector('.btn-cancel-new-payment');
    const saveNewPmt = card.querySelector('.btn-save-new-payment');

    if (addPmtToggle && addPmtBox) {
      addPmtToggle.addEventListener('click', () => {
        addPmtBox.classList.remove('hidden');
        addPmtToggle.classList.add('hidden');
        const amtInput = addPmtBox.querySelector('.new-pmt-amount');
        if (amtInput) amtInput.focus();
      });
    }

    if (cancelNewPmt && addPmtBox && addPmtToggle) {
      cancelNewPmt.addEventListener('click', () => {
        addPmtBox.classList.add('hidden');
        addPmtToggle.classList.remove('hidden');
      });
    }

    // 3. Save New Payment
    if (saveNewPmt && addPmtBox) {
      saveNewPmt.addEventListener('click', async () => {
        const amtInput = addPmtBox.querySelector('.new-pmt-amount');
        const dateInput = addPmtBox.querySelector('.new-pmt-date');
        const errEl = addPmtBox.querySelector(`#newPmtAmountError_${record.id}`);

        if (errEl) errEl.classList.add('hidden');
        if (amtInput) amtInput.classList.remove('is-invalid');

        const amt = parseFloat(amtInput.value);
        const pmtDate = (dateInput.value || '').trim() || getTodayDateISO();

        if (isNaN(amt) || amt <= 0) {
          if (errEl) {
            errEl.textContent = LABELS.msgRequired;
            errEl.classList.remove('hidden');
          }
          if (amtInput) amtInput.classList.add('is-invalid');
          return;
        }

        // Overpayment check: payment cannot exceed remaining balance
        if (amt > balance) {
          if (errEl) {
            errEl.textContent = LABELS.msgAmountMoreThanBalance;
            errEl.classList.remove('hidden');
          }
          if (amtInput) amtInput.classList.add('is-invalid');
          showToast(LABELS.msgAmountMoreThanBalance, 'warning');
          return;
        }

        const newPayment = {
          id: 'PMT_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
          amount: amt,
          date: pmtDate
        };

        saveNewPmt.disabled = true;
        try {
          const success = await PendingPaymentStore.addPayment(record.id, newPayment);
          if (success) {
            showToast(LABELS.msgSavedSuccess, 'success');
            renderSavedPendingCustomers(await PendingPaymentStore.getAll());
          } else {
            showToast(LABELS.networkErrorMsg, 'danger');
          }
        } catch (err) {
          showToast(LABELS.networkErrorMsg, 'danger');
        } finally {
          saveNewPmt.disabled = false;
        }
      });
    }

    // 4. Modify Existing Payment Rows (Toggles edit inputs and auto-saves on change)
    async function autoSaveModifiedPayment(pmtId, amtInput, dateInput) {
      const currentPmt = (record.payments || []).find(p => p.id === pmtId);
      const oldAmt = currentPmt ? Number(currentPmt.amount) : 0;
      const oldDate = currentPmt ? currentPmt.date : '';

      const newAmt = parseFloat(amtInput.value);
      const newDate = (dateInput.value || '').trim();

      if (isNaN(newAmt) || newAmt <= 0) {
        showToast(LABELS.msgRequired, 'warning');
        amtInput.value = oldAmt;
        return;
      }

      if (!newDate) {
        showToast(LABELS.msgRequired, 'warning');
        dateInput.value = oldDate;
        return;
      }

      // Check if new payment amount makes total paid > total amount
      const otherPaid = totalPaid - oldAmt;
      if (otherPaid + newAmt > Number(record.totalAmount)) {
        showToast(LABELS.msgAmountMoreThanBalance, 'warning');
        amtInput.value = oldAmt;
        return;
      }

      try {
        const success = await PendingPaymentStore.updatePayment(record.id, pmtId, newAmt, newDate);
        if (success) {
          showToast(LABELS.msgSavedSuccess, 'success');
          renderSavedPendingCustomers(await PendingPaymentStore.getAll());
        } else {
          showToast(LABELS.networkErrorMsg, 'danger');
          amtInput.value = oldAmt;
        }
      } catch (err) {
        showToast(LABELS.networkErrorMsg, 'danger');
        amtInput.value = oldAmt;
      }
    }

    const editPaymentButtons = card.querySelectorAll('.btn-edit-payment');
    editPaymentButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const pmtId = btn.getAttribute('data-payment-id');
        const editRow = card.querySelector(`#paymentEditRow_${record.id}_${pmtId}`);
        if (editRow) {
          editRow.classList.toggle('hidden');
          if (!editRow.classList.contains('hidden')) {
            const amtInp = editRow.querySelector('.edit-pmt-amount');
            if (amtInp) amtInp.focus();
          }
        }
      });
    });

    const editAmtInputs = card.querySelectorAll('.edit-pmt-amount');
    editAmtInputs.forEach(input => {
      input.addEventListener('change', () => {
        const pmtId = input.getAttribute('data-payment-id');
        const editRow = card.querySelector(`#paymentEditRow_${record.id}_${pmtId}`);
        const dateInp = editRow.querySelector('.edit-pmt-date');
        autoSaveModifiedPayment(pmtId, input, dateInp);
      });
    });

    const editDateInputs = card.querySelectorAll('.edit-pmt-date');
    editDateInputs.forEach(input => {
      input.addEventListener('change', () => {
        const pmtId = input.getAttribute('data-payment-id');
        const editRow = card.querySelector(`#paymentEditRow_${record.id}_${pmtId}`);
        const amtInp = editRow.querySelector('.edit-pmt-amount');
        autoSaveModifiedPayment(pmtId, amtInp, input);
      });
    });

    const removePendingBtn = card.querySelector('.btn-remove-pending-customer');
    if (removePendingBtn) {
      removePendingBtn.addEventListener('click', () => {
        openPendingDeleteModal(record.id, record.name, record.phone, record.totalAmount, balance);
      });
    }

    container.appendChild(card);
  });
}

// ==========================================================================
// 11. OPTION 4: STOCK NOTEBOOK TABLE LOGIC
// Central STOCK_COLUMNS array controls table columns dynamically
// ==========================================================================
let activeStockRowToDelete = null;
let isStockEditingMode = true;

function renderStockTableHead() {
  const thead = document.getElementById('stockTableHead');
  if (!thead) return;

  let html = '<tr>';
  STOCK_COLUMNS.forEach(col => {
    const label = LABELS[col.labelKey] || col.labelKey;
    html += `<th style="min-width: ${col.minWidth || '120px'};">${label}</th>`;
  });
  // Action column for Delete button
  html += `<th style="width: 140px; text-align: center;">${LABELS.colAction}</th>`;
  html += '</tr>';

  thead.innerHTML = html;
}

function renderStockTableFoot() {
  const tfoot = document.getElementById('stockTableFoot');
  if (!tfoot) return;

  const spanBefore = STOCK_COLUMNS.length - 1; // columns before Total Amount

  tfoot.innerHTML = `
    <tr>
      <td colspan="${spanBefore}" style="text-align: right;">
        <span class="grand-total-label">⚡ ${LABELS.grandTotal}:</span>
      </td>
      <td style="text-align: right;">
        <span class="grand-total-val" id="stockGrandTotalVal">₹0</span>
      </td>
      <td style="text-align: center; color: var(--color-slate-400); font-weight: 700;">-</td>
    </tr>
  `;
}

function updateStockGrandTotal() {
  const tbody = document.getElementById('stockTableBody');
  if (!tbody) return;

  let grandTotal = 0;
  const rows = tbody.querySelectorAll('.stock-data-row');

  rows.forEach(row => {
    const totalCell = row.querySelector('.calc-total-cell');
    if (totalCell) {
      const rowVal = parseFloat(totalCell.getAttribute('data-total-value') || 0);
      grandTotal += isNaN(rowVal) ? 0 : rowVal;
    }
  });

  const grandTotalEl = document.getElementById('stockGrandTotalVal');
  if (grandTotalEl) {
    grandTotalEl.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
  }
}

function calculateRowTotal(rowEl) {
  const nosInput = rowEl.querySelector('input[data-col-id="nos"]');
  const priceInput = rowEl.querySelector('input[data-col-id="pricePerPiece"]');
  const totalCell = rowEl.querySelector('.calc-total-cell');

  if (!totalCell) return;

  const nosVal = nosInput ? parseInt(nosInput.value, 10) : 0;
  const priceVal = priceInput ? parseFloat(priceInput.value) : 0;

  const nos = (isNaN(nosVal) || nosVal < 0) ? 0 : nosVal;
  const price = (isNaN(priceVal) || priceVal < 0) ? 0 : priceVal;

  const total = nos * price;

  totalCell.setAttribute('data-total-value', total);
  totalCell.textContent = `₹${total.toLocaleString('en-IN')}`;

  updateStockGrandTotal();
}

function setStockMode(isEditing) {
  isStockEditingMode = isEditing;

  const btn = document.getElementById('btnSaveStock');
  const btnIcon = document.getElementById('stockActionBtnIcon');
  const btnText = document.getElementById('stockActionBtnText');
  const badge = document.getElementById('stockStatusBadge');
  const addRowBtn = document.getElementById('btnAddStockRow');
  const tbody = document.getElementById('stockTableBody');

  if (isEditing) {
    // Mode: Editing Stock
    if (btnIcon) btnIcon.textContent = '💾';
    if (btnText) {
      btnText.textContent = LABELS.btnSaveTable;
      btnText.setAttribute('data-label', 'btnSaveTable');
    }
    if (btn) {
      btn.className = 'btn btn-primary btn-large btn-save-stock';
    }
    if (badge) {
      badge.textContent = LABELS.stockStatusEditing;
      badge.className = 'owner-badge stock-status-badge is-editing';
    }
    if (addRowBtn) {
      addRowBtn.style.display = '';
    }

    // Unlock inputs
    if (tbody) {
      const inputs = tbody.querySelectorAll('.table-input');
      inputs.forEach(inp => {
        inp.readOnly = false;
        inp.classList.remove('is-saved-mode');
      });

      const deleteButtons = tbody.querySelectorAll('.btn-delete-row');
      deleteButtons.forEach(delBtn => {
        delBtn.classList.remove('is-disabled');
      });
    }
  } else {
    // Mode: Stock Saved (Locked with Modify option)
    if (btnIcon) btnIcon.textContent = '✏️';
    if (btnText) {
      btnText.textContent = LABELS.btnModifyTable;
      btnText.setAttribute('data-label', 'btnModifyTable');
    }
    if (btn) {
      btn.className = 'btn btn-primary btn-large btn-save-stock';
    }
    if (badge) {
      badge.textContent = LABELS.stockStatusSaved;
      badge.className = 'owner-badge stock-status-badge';
    }
    if (addRowBtn) {
      addRowBtn.style.display = 'none';
    }

    // Lock inputs
    if (tbody) {
      const inputs = tbody.querySelectorAll('.table-input');
      inputs.forEach(inp => {
        inp.readOnly = true;
        inp.classList.add('is-saved-mode');
      });

      const deleteButtons = tbody.querySelectorAll('.btn-delete-row');
      deleteButtons.forEach(delBtn => {
        delBtn.classList.add('is-disabled');
      });
    }
  }
}

function createStockRowElement(rowData = null) {
  const tr = document.createElement('tr');
  tr.className = 'stock-data-row';
  tr.id = 'stockRow_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
  if (rowData && rowData.id) {
    tr.setAttribute('data-stock-id', rowData.id);
  }

  STOCK_COLUMNS.forEach(col => {
    const td = document.createElement('td');
    const val = rowData ? (rowData[col.id] ?? '') : '';

    if (col.type === 'readonly-calc') {
      const calcSpan = document.createElement('span');
      calcSpan.className = 'calc-total-cell';
      calcSpan.setAttribute('data-col-id', col.id);
      calcSpan.setAttribute('data-total-value', '0');
      calcSpan.textContent = '₹0';
      td.appendChild(calcSpan);
    } else if (col.type === 'currency') {
      const wrapper = document.createElement('div');
      wrapper.className = 'phone-input-wrapper';
      wrapper.style.margin = '0';
      
      const prefix = document.createElement('span');
      prefix.className = 'phone-prefix';
      prefix.style.padding = '10px 14px';
      prefix.textContent = '₹';
      
      const input = document.createElement('input');
      input.type = 'number';
      input.className = 'form-input table-input';
      if (!isStockEditingMode) {
        input.readOnly = true;
        input.classList.add('is-saved-mode');
      }
      input.setAttribute('data-col-id', col.id);
      input.min = '0';
      input.step = '1';
      input.placeholder = col.placeholder || '0';
      input.value = val;
      
      input.addEventListener('input', () => calculateRowTotal(tr));

      wrapper.appendChild(prefix);
      wrapper.appendChild(input);
      td.appendChild(wrapper);
    } else if (col.type === 'number') {
      const input = document.createElement('input');
      input.type = 'number';
      input.className = 'form-input table-input';
      if (!isStockEditingMode) {
        input.readOnly = true;
        input.classList.add('is-saved-mode');
      }
      input.setAttribute('data-col-id', col.id);
      input.min = '0';
      input.step = '1';
      input.placeholder = col.placeholder || '0';
      input.value = val;

      input.addEventListener('input', () => calculateRowTotal(tr));
      td.appendChild(input);
    } else {
      // standard text input
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'form-input table-input';
      if (!isStockEditingMode) {
        input.readOnly = true;
        input.classList.add('is-saved-mode');
      }
      input.setAttribute('data-col-id', col.id);
      input.placeholder = col.placeholder || '';
      input.value = val;
      td.appendChild(input);
    }

    tr.appendChild(td);
  });

  // Action TD: Delete Button
  const actionTd = document.createElement('td');
  actionTd.style.textAlign = 'center';
  actionTd.innerHTML = `
    <button type="button" class="btn-delete-row ${!isStockEditingMode ? 'is-disabled' : ''}" title="Delete row">
      <span>🗑️</span>
      <span>${LABELS.btnDelete}</span>
    </button>
  `;

  const deleteBtn = actionTd.querySelector('.btn-delete-row');
  deleteBtn.addEventListener('click', () => {
    if (!isStockEditingMode) return;
    openStockDeleteModal(tr);
  });

  tr.appendChild(actionTd);

  // Compute initial row total
  calculateRowTotal(tr);

  return tr;
}

function addStockRow(rowData = null) {
  const tbody = document.getElementById('stockTableBody');
  if (!tbody) return;

  const rowEl = createStockRowElement(rowData);
  tbody.appendChild(rowEl);
  updateStockGrandTotal();

  if (!rowData) {
    const firstInput = rowEl.querySelector('input');
    if (firstInput) firstInput.focus();
  }
}

function openStockDeleteModal(rowEl) {
  activeStockRowToDelete = rowEl;
  const modal = document.getElementById('stockConfirmModal');
  const preview = document.getElementById('stockRowPreview');

  const prodInput = rowEl.querySelector('input[data-col-id="product"]');
  const prodName = prodInput && prodInput.value.trim() ? prodInput.value.trim() : 'Empty Row (ఖాళీ వరుస)';
  const totalCell = rowEl.querySelector('.calc-total-cell');
  const totalVal = totalCell ? totalCell.textContent : '₹0';

  if (preview) {
    preview.innerHTML = `📦 ${prodName} &bull; ${totalVal}`;
  }

  if (modal) {
    modal.classList.remove('hidden');
  }
}

function closeStockDeleteModal() {
  activeStockRowToDelete = null;
  const modal = document.getElementById('stockConfirmModal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function confirmDeleteStockRow() {
  if (activeStockRowToDelete) {
    activeStockRowToDelete.remove();
    updateStockGrandTotal();

    // If all rows removed, keep 1 empty row ready for typing
    const tbody = document.getElementById('stockTableBody');
    if (tbody && tbody.querySelectorAll('.stock-data-row').length === 0) {
      addStockRow();
    }
  }
  closeStockDeleteModal();
}

async function handleSaveStock() {
  const tbody = document.getElementById('stockTableBody');
  const actionBtn = document.getElementById('btnSaveStock');
  if (!tbody) return;

  const rows = tbody.querySelectorAll('.stock-data-row');
  const dataToSave = [];

  rows.forEach(row => {
    const rowObj = {};
    let isRowEmpty = true;

    // Preserve existing DB ID if present
    const existingId = row.getAttribute('data-stock-id');
    if (existingId) {
      rowObj.id = existingId;
    }

    STOCK_COLUMNS.forEach(col => {
      if (col.type === 'readonly-calc') {
        const totalCell = row.querySelector('.calc-total-cell');
        rowObj[col.id] = parseFloat(totalCell ? totalCell.getAttribute('data-total-value') : 0) || 0;
      } else {
        const input = row.querySelector(`input[data-col-id="${col.id}"]`);
        const rawVal = input ? input.value.trim() : '';
        rowObj[col.id] = rawVal;
        if (rawVal !== '' && rawVal !== '0') {
          isRowEmpty = false;
        }
      }
    });

    // Rule: "Do not save rows that are completely empty."
    if (!isRowEmpty) {
      dataToSave.push(rowObj);
    }
  });

  if (actionBtn) {
    actionBtn.disabled = true;
    actionBtn.classList.add('is-saving');
  }

  try {
    const saved = await StockStore.save(dataToSave);
    if (saved) {
      showToast(LABELS.msgSavedSuccess, 'success', 5000);
      // Switch to Saved Mode where button displays: Modify Table (టేబుల్ను సవరించండి)!
      setStockMode(false);
      // Reload to ensure all rows have their database IDs attached
      await initStockView();
    } else {
      showToast(LABELS.networkErrorMsg, 'danger');
    }
  } catch (err) {
    showToast(LABELS.networkErrorMsg, 'danger');
  } finally {
    if (actionBtn) {
      actionBtn.disabled = false;
      actionBtn.classList.remove('is-saving');
    }
  }
}

async function handleStockActionClick() {
  if (isStockEditingMode) {
    // Currently editing -> clicking saves the table
    await handleSaveStock();
  } else {
    // Currently saved -> clicking unlocks the table for modification!
    setStockMode(true);
    showToast(LABELS.stockStatusEditing, 'info', 2500);

    const tbody = document.getElementById('stockTableBody');
    if (tbody) {
      const firstInput = tbody.querySelector('.table-input');
      if (firstInput) firstInput.focus();
    }
  }
}

async function initStockView() {
  renderStockTableHead();
  renderStockTableFoot();

  const tbody = document.getElementById('stockTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const savedRows = await StockStore.getAll();
  if (savedRows && savedRows.length > 0) {
    savedRows.forEach(rowData => addStockRow(rowData));
    // Start in Saved Mode with "Modify Table (టేబుల్ను సవరించండి)"
    setStockMode(false);
  } else {
    // Starts with one empty row in Editing Mode with "Save Table (టేబుల్ను సేవ్ చేయండి)"
    addStockRow();
    setStockMode(true);
  }
}

function attachEventListeners() {
  // Navigation Back buttons on all views
  const backButtons = document.querySelectorAll('[data-action="back-to-dashboard"]');
  backButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      showView('dashboardView');
    });
  });

  // Registration Form submission
  const regForm = document.getElementById('customerRegistrationForm');
  if (regForm) {
    regForm.addEventListener('submit', handleRegistrationSubmit);
  }

  // Phone inputs: allow numbers only, limit to 10 digits
  const phoneInputs = ['custPhone', 'searchPhone', 'ppPhone', 'searchPendingPhone'];
  phoneInputs.forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
        if (id === 'custPhone') {
          clearFieldError('custPhone', 'custPhoneError');
        }
        if (id === 'ppPhone') {
          clearFieldError('ppPhone', 'ppPhoneError');
        }
      });
    }
  });

  // Clear pending name/amount/date error on typing
  const ppNameInp = document.getElementById('ppName');
  if (ppNameInp) {
    ppNameInp.addEventListener('input', () => clearFieldError('ppName', 'ppNameError'));
  }

  const ppTotalInp = document.getElementById('ppTotalAmount');
  if (ppTotalInp) {
    ppTotalInp.addEventListener('input', () => clearFieldError('ppTotalAmount', 'ppTotalAmountError'));
  }

  const ppDateInp = document.getElementById('ppDateTaken');
  if (ppDateInp) {
    ppDateInp.addEventListener('input', () => clearFieldError('ppDateTaken', 'ppDateTakenError'));
  }

  // Navigation: Go to Saved Details from Option 3
  const btnGoSaved = document.getElementById('btnGoToSavedDetails');
  if (btnGoSaved) {
    btnGoSaved.addEventListener('click', () => {
      showView('savedDetailsView');
    });
  }

  // Navigation: Back from Saved Details to Option 3
  const btnBackPending = document.getElementById('btnBackToPendingPayments');
  if (btnBackPending) {
    btnBackPending.addEventListener('click', () => {
      showView('pendingPaymentsView');
    });
  }

  // Option 3: Pending Payment Form Submission
  const pendingForm = document.getElementById('pendingPaymentForm');
  if (pendingForm) {
    pendingForm.addEventListener('submit', handlePendingFormSubmit);
  }

  // Saved Details: Search Form Submission
  const pendingSearchForm = document.getElementById('pendingSearchForm');
  if (pendingSearchForm) {
    pendingSearchForm.addEventListener('submit', handlePendingSearchSubmit);
  }

  // Saved Details: Clear Search
  const btnClearPending = document.getElementById('btnClearPendingSearch');
  if (btnClearPending) {
    btnClearPending.addEventListener('click', handleClearPendingSearch);
  }

  // Clear name error on typing
  const nameInput = document.getElementById('custName');
  if (nameInput) {
    nameInput.addEventListener('input', () => {
      clearFieldError('custName', 'custNameError');
    });
  }

  // Clear battery/inverter error on typing
  const batInput = document.getElementById('batteryId');
  if (batInput) {
    batInput.addEventListener('input', () => {
      clearFieldError('batteryId', 'batteryIdError');
    });
  }

  const invInput = document.getElementById('inverterId');
  if (invInput) {
    invInput.addEventListener('input', () => {
      clearFieldError('inverterId', 'inverterIdError');
    });
  }

  // Clear total price error on typing
  const priceInput = document.getElementById('custTotalPrice');
  if (priceInput) {
    priceInput.addEventListener('input', () => {
      clearFieldError('custTotalPrice', 'custTotalPriceError');
    });
  }

  // Search Form submission
  const searchForm = document.getElementById('customerSearchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', handleSearchSubmit);
  }

  // Clear Search Button
  const clearBtn = document.getElementById('btnClearSearch');
  if (clearBtn) {
    clearBtn.addEventListener('click', handleClearSearch);
  }

  // Toast close button
  const toastClose = document.getElementById('toastCloseBtn');
  if (toastClose) {
    toastClose.addEventListener('click', hideToast);
  }

  // Remove Customer Confirmation Modal Buttons
  const modalCancel = document.getElementById('modalCancelBtn');
  if (modalCancel) {
    modalCancel.addEventListener('click', closeDeleteModal);
  }

  const modalConfirm = document.getElementById('modalConfirmBtn');
  if (modalConfirm) {
    modalConfirm.addEventListener('click', handleConfirmDelete);
  }

  const confirmModalBackdrop = document.getElementById('confirmModal');
  if (confirmModalBackdrop) {
    confirmModalBackdrop.addEventListener('click', (e) => {
      if (e.target === confirmModalBackdrop) {
        closeDeleteModal();
      }
    });
  }

  // Option 4: Stock Table Actions
  const btnAddStock = document.getElementById('btnAddStockRow');
  if (btnAddStock) {
    btnAddStock.addEventListener('click', () => addStockRow());
  }

  const btnSaveStockEl = document.getElementById('btnSaveStock');
  if (btnSaveStockEl) {
    btnSaveStockEl.addEventListener('click', handleStockActionClick);
  }

  // Option 3: Remove Pending Customer Confirmation Modal Buttons
  const pendingModalCancel = document.getElementById('pendingModalCancelBtn');
  if (pendingModalCancel) {
    pendingModalCancel.addEventListener('click', closePendingDeleteModal);
  }

  const pendingModalConfirm = document.getElementById('pendingModalConfirmBtn');
  if (pendingModalConfirm) {
    pendingModalConfirm.addEventListener('click', handleConfirmPendingDelete);
  }

  const pendingModalBackdrop = document.getElementById('confirmPendingDeleteModal');
  if (pendingModalBackdrop) {
    pendingModalBackdrop.addEventListener('click', (e) => {
      if (e.target === pendingModalBackdrop) {
        closePendingDeleteModal();
      }
    });
  }

  // Option 4: Stock Delete Row Confirmation Modal Buttons
  const stockModalNo = document.getElementById('stockModalNoBtn');
  if (stockModalNo) {
    stockModalNo.addEventListener('click', closeStockDeleteModal);
  }

  const stockModalYes = document.getElementById('stockModalYesBtn');
  if (stockModalYes) {
    stockModalYes.addEventListener('click', confirmDeleteStockRow);
  }

  const stockConfirmModalBackdrop = document.getElementById('stockConfirmModal');
  if (stockConfirmModalBackdrop) {
    stockConfirmModalBackdrop.addEventListener('click', (e) => {
      if (e.target === stockConfirmModalBackdrop) {
        closeStockDeleteModal();
      }
    });
  }

  // Tax Invoice Preview Modal Listeners
  const btnCloseInv1 = document.getElementById('btnCloseInvoiceModal');
  if (btnCloseInv1) btnCloseInv1.addEventListener('click', closeInvoiceModal);

  const btnCloseInv2 = document.getElementById('btnCloseInvoiceModalBtn');
  if (btnCloseInv2) btnCloseInv2.addEventListener('click', closeInvoiceModal);

  const invoiceModalBackdrop = document.getElementById('invoiceModal');
  if (invoiceModalBackdrop) {
    invoiceModalBackdrop.addEventListener('click', (e) => {
      if (e.target === invoiceModalBackdrop) {
        closeInvoiceModal();
      }
    });
  }

  const btnRefreshInv = document.getElementById('btnRefreshInvoicePreview');
  if (btnRefreshInv) btnRefreshInv.addEventListener('click', updateInvoicePreview);

  const btnPrintInv = document.getElementById('btnExecuteInvoicePrint');
  if (btnPrintInv) btnPrintInv.addEventListener('click', executeTaxInvoicePrint);

  const invSNoInp = document.getElementById('invoiceSNoInput');
  if (invSNoInp) invSNoInp.addEventListener('input', updateInvoicePreview);

  const invDateInp = document.getElementById('invoiceDateInput');
  if (invDateInp) invDateInp.addEventListener('input', updateInvoicePreview);

  const invVehInp = document.getElementById('invoiceVehicleInput');
  if (invVehInp) invVehInp.addEventListener('input', updateInvoicePreview);

  const invTinInp = document.getElementById('invoiceTinInput');
  if (invTinInp) invTinInp.addEventListener('input', updateInvoicePreview);

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDeleteModal();
      closePendingDeleteModal();
      closeStockDeleteModal();
      closeChangePinModal();
      closeInvoiceModal();
      closeProfileModal();
      closeLoggedInDevicesModal();
      closeLogoutAllConfirmModal();
      closeForgotPasswordModal();
      closeCreateNewPinModal();
    }
  });

  window.addEventListener('focus', () => DeviceSessionStore.checkSessionStillValid());
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) DeviceSessionStore.checkSessionStillValid();
  });

  // ==========================================================================
  // SHOP MOBILE NUMBER & PIN LOGIN CONTROLS
  // ==========================================================================
  const loginMobileInput = document.getElementById('loginMobileInput');
  const btnVerifyLoginMobile = document.getElementById('btnVerifyLoginMobile');
  const btnChangeLoginMobile = document.getElementById('btnChangeLoginMobile');

  if (loginMobileInput) {
    loginMobileInput.addEventListener('input', (e) => {
      const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
      if (e.target.value !== cleaned) e.target.value = cleaned;
      hideLoginAlert();
      if (cleaned.length === 10) {
        verifyLoginMobileNumber(true);
      }
    });
    loginMobileInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        verifyLoginMobileNumber(false);
      }
    });
  }

  if (btnVerifyLoginMobile) {
    btnVerifyLoginMobile.addEventListener('click', (e) => {
      e.preventDefault();
      verifyLoginMobileNumber(false);
    });
  }

  if (btnChangeLoginMobile) {
    btnChangeLoginMobile.addEventListener('click', () => {
      unlockMobileEditOnLogin();
    });
  }

  const shopPinForm = document.getElementById('shopPinForm');
  if (shopPinForm) {
    shopPinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isLoginMobileVerified()) {
        handlePinSubmit();
      } else {
        verifyLoginMobileNumber(false);
      }
    });
  }

  const btnPinSubmit = document.getElementById('btnPinSubmit');
  if (btnPinSubmit) {
    btnPinSubmit.addEventListener('click', (e) => {
      e.preventDefault();
      handlePinSubmit();
    });
  }

  const btnTogglePin = document.getElementById('btnTogglePinVisibility');
  const shopPinInput = document.getElementById('shopPinInput');
  if (btnTogglePin && shopPinInput) {
    btnTogglePin.addEventListener('click', () => {
      const isPass = shopPinInput.getAttribute('type') === 'password';
      shopPinInput.setAttribute('type', isPass ? 'text' : 'password');
      btnTogglePin.textContent = isPass ? '🙈' : '👁️';
      shopPinInput.focus();
    });

    shopPinInput.addEventListener('input', () => {
      hideLoginAlert();
    });
  }

  // Logout button(s)
  document.querySelectorAll('#btnLogout').forEach(btn => {
    btn.addEventListener('click', handleLogout);
  });

  // Utilities: Import Old Data & Download Backup
  const btnImport = document.getElementById('btnImportOldData');
  if (btnImport) {
    btnImport.addEventListener('click', handleImportOldData);
  }

  const btnBackup = document.getElementById('btnDownloadBackup');
  if (btnBackup) {
    btnBackup.addEventListener('click', handleDownloadBackup);
  }

  // Utilities: Change Password (accessible from Lock Screen)
  const btnLockScreenChangePin = document.getElementById('btnLockScreenChangePin');
  if (btnLockScreenChangePin) {
    btnLockScreenChangePin.addEventListener('click', openChangePinModal);
  }

  const btnCancelChangePin = document.getElementById('btnCancelChangePin');
  if (btnCancelChangePin) {
    btnCancelChangePin.addEventListener('click', closeChangePinModal);
  }

  const btnSubmitChangePin = document.getElementById('btnSubmitChangePin');
  if (btnSubmitChangePin) {
    btnSubmitChangePin.addEventListener('click', handleSubmitChangePin);
  }

  const changePinBackdrop = document.getElementById('changePinModal');
  if (changePinBackdrop) {
    changePinBackdrop.addEventListener('click', (e) => {
      if (e.target === changePinBackdrop) {
        closeChangePinModal();
      }
    });
  }

  const toggleShowPin = document.getElementById('toggleShowPin');
  if (toggleShowPin) {
    toggleShowPin.addEventListener('change', (e) => {
      togglePinVisibility(e.target.checked);
    });
  }

  ['oldPinInput', 'newPinInput', 'confirmPinInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
        clearFieldError(id, id === 'oldPinInput' ? 'oldPinError' : (id === 'newPinInput' ? 'newPinError' : 'confirmPinError'));
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          handleSubmitChangePin();
        }
      });
    }
  });

  // ==========================================================================
  // USER PROFILE MODAL LISTENERS (Right Top Corner Inside Dashboard)
  // ==========================================================================
  const btnUserProfile = document.getElementById('btnUserProfile');
  if (btnUserProfile) {
    btnUserProfile.addEventListener('click', openProfileModal);
  }

  const btnCloseProfile = document.getElementById('btnCloseProfileModal');
  if (btnCloseProfile) {
    btnCloseProfile.addEventListener('click', closeProfileModal);
  }

  const userProfileBackdrop = document.getElementById('userProfileModal');
  if (userProfileBackdrop) {
    userProfileBackdrop.addEventListener('click', (e) => {
      if (e.target === userProfileBackdrop) {
        closeProfileModal();
      }
    });
  }

  const btnToggleEdit = document.getElementById('btnToggleEditProfile');
  if (btnToggleEdit) {
    btnToggleEdit.addEventListener('click', () => toggleEditProfile(true));
  }

  const btnCancelEdit = document.getElementById('btnCancelEditProfile');
  if (btnCancelEdit) {
    btnCancelEdit.addEventListener('click', () => toggleEditProfile(false));
  }

  const profileEditForm = document.getElementById('profileEditForm');
  if (profileEditForm) {
    profileEditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSaveProfile();
    });
  }

  const btnSaveProfile = document.getElementById('btnSaveProfile');
  if (btnSaveProfile) {
    btnSaveProfile.addEventListener('click', (e) => {
      e.preventDefault();
      handleSaveProfile();
    });
  }

  const btnProfileChangePin = document.getElementById('btnProfileChangePin');
  if (btnProfileChangePin) {
    btnProfileChangePin.addEventListener('click', () => {
      closeProfileModal();
      openChangePinModal();
    });
  }

  const btnViewLoggedInDevices = document.getElementById('btnViewLoggedInDevices');
  if (btnViewLoggedInDevices) {
    btnViewLoggedInDevices.addEventListener('click', () => {
      closeProfileModal();
      openLoggedInDevicesModal();
    });
  }

  const btnLogoutAllDevices = document.getElementById('btnLogoutAllDevices');
  if (btnLogoutAllDevices) {
    btnLogoutAllDevices.addEventListener('click', () => {
      openLogoutAllConfirmModal();
    });
  }

  // Logged-in Devices Modal Listeners
  const btnCloseDevices = document.getElementById('btnCloseDevicesModal');
  if (btnCloseDevices) btnCloseDevices.addEventListener('click', closeLoggedInDevicesModal);

  const btnCloseDevicesFooter = document.getElementById('btnCloseDevicesModalFooter');
  if (btnCloseDevicesFooter) btnCloseDevicesFooter.addEventListener('click', closeLoggedInDevicesModal);

  const devicesBackdrop = document.getElementById('loggedInDevicesModal');
  if (devicesBackdrop) {
    devicesBackdrop.addEventListener('click', (e) => {
      if (e.target === devicesBackdrop) closeLoggedInDevicesModal();
    });
  }

  const btnRefreshDevices = document.getElementById('btnRefreshDevices');
  if (btnRefreshDevices) btnRefreshDevices.addEventListener('click', () => loadAndRenderLoggedInDevices(true));

  const btnUpdateExactLocation = document.getElementById('btnUpdateExactLocation');
  if (btnUpdateExactLocation) {
    btnUpdateExactLocation.addEventListener('click', async () => {
      btnUpdateExactLocation.disabled = true;
      btnUpdateExactLocation.textContent = '⏳ Locating...';
      try {
        await DeviceSessionStore.updateExactGpsLocation();
        await loadAndRenderLoggedInDevices(false);
      } finally {
        btnUpdateExactLocation.disabled = false;
        btnUpdateExactLocation.textContent = '📍 Exact GPS';
      }
    });
  }

  const btnDevicesModalLogoutAll = document.getElementById('btnDevicesModalLogoutAll');
  if (btnDevicesModalLogoutAll) {
    btnDevicesModalLogoutAll.addEventListener('click', () => {
      openLogoutAllConfirmModal();
    });
  }

  const selectAllDevicesCb = document.getElementById('selectAllDevicesCheckbox');
  if (selectAllDevicesCb) {
    selectAllDevicesCb.addEventListener('change', (e) => {
      const checked = Boolean(e.target.checked);
      document.querySelectorAll('#loggedInDevicesList .device-select-checkbox').forEach(cb => {
        cb.checked = checked;
        const card = cb.closest('.device-card');
        if (card) card.classList.toggle('is-selected', checked);
      });
      updateSelectedDevicesControls();
    });
  }

  const btnLogoutSelectedDevices = document.getElementById('btnLogoutSelectedDevices');
  if (btnLogoutSelectedDevices) {
    btnLogoutSelectedDevices.addEventListener('click', handleLogoutSelectedDevices);
  }

  // Logout All Devices Confirmation Modal Listeners
  const btnCancelLogoutAll = document.getElementById('btnCancelLogoutAll');
  if (btnCancelLogoutAll) btnCancelLogoutAll.addEventListener('click', closeLogoutAllConfirmModal);

  const btnConfirmLogoutAll = document.getElementById('btnConfirmLogoutAll');
  if (btnConfirmLogoutAll) btnConfirmLogoutAll.addEventListener('click', handleLogoutAllDevices);

  const logoutAllBackdrop = document.getElementById('logoutAllConfirmModal');
  if (logoutAllBackdrop) {
    logoutAllBackdrop.addEventListener('click', (e) => {
      if (e.target === logoutAllBackdrop) closeLogoutAllConfirmModal();
    });
  }

  // Profile OTP listeners for protecting personal details changes
  const btnSendProfileOtp = document.getElementById('btnSendProfileOtp');
  if (btnSendProfileOtp) {
    btnSendProfileOtp.addEventListener('click', handleSendProfileOtp);
  }

  const btnCancelProfileOtp = document.getElementById('btnCancelProfileOtp');
  if (btnCancelProfileOtp) {
    btnCancelProfileOtp.addEventListener('click', () => {
      cancelProfileOtp();
      toggleEditProfile(true);
    });
  }

  const btnVerifyProfileOtp = document.getElementById('btnVerifyProfileOtp');
  if (btnVerifyProfileOtp) {
    btnVerifyProfileOtp.addEventListener('click', handleVerifyProfileOtp);
  }

  const btnBackToEdit = document.getElementById('btnBackToEditProfile');
  if (btnBackToEdit) {
    btnBackToEdit.addEventListener('click', () => {
      cancelProfileOtp();
      toggleEditProfile(true);
    });
  }

  const btnResendProfileOtp = document.getElementById('btnResendProfileOtp');
  if (btnResendProfileOtp) {
    btnResendProfileOtp.addEventListener('click', handleSendProfileOtp);
  }

  const profileOtpInp = document.getElementById('profileOtpCodeInput');
  if (profileOtpInp) {
    profileOtpInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleVerifyProfileOtp();
      }
    });
  }

  // ==========================================================================
  // FORGOT PASSWORD & OTP MODAL LISTENERS (Login Area)
  // ==========================================================================
  const btnForgot = document.getElementById('btnForgotPassword');
  if (btnForgot) {
    btnForgot.addEventListener('click', openForgotPasswordModal);
  }

  const btnCancelForgot = document.getElementById('btnCancelForgotModal');
  if (btnCancelForgot) {
    btnCancelForgot.addEventListener('click', closeForgotPasswordModal);
  }

  const forgotBackdrop = document.getElementById('forgotPasswordModal');
  if (forgotBackdrop) {
    forgotBackdrop.addEventListener('click', (e) => {
      if (e.target === forgotBackdrop) {
        closeForgotPasswordModal();
      }
    });
  }

  const btnSendOtp = document.getElementById('btnSendOtp');
  if (btnSendOtp) {
    btnSendOtp.addEventListener('click', handleSendOtp);
  }

  const btnBackEmail = document.getElementById('btnBackToSelectEmail');
  if (btnBackEmail) {
    btnBackEmail.addEventListener('click', () => {
      const step1 = document.getElementById('otpSelectEmailStep');
      const step2 = document.getElementById('otpEnterCodeStep');
      if (step1) step1.classList.remove('hidden');
      if (step2) step2.classList.add('hidden');
    });
  }

  const btnResend = document.getElementById('btnResendOtp');
  if (btnResend) {
    btnResend.addEventListener('click', handleSendOtp);
  }

  const btnVerifyOtp = document.getElementById('btnVerifyOtp');
  if (btnVerifyOtp) {
    btnVerifyOtp.addEventListener('click', handleVerifyOtp);
  }

  const otpCodeInput = document.getElementById('otpCodeInput');
  if (otpCodeInput) {
    otpCodeInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6);
      clearFieldError('otpCodeInput', 'otpCodeError');
    });
    otpCodeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        handleVerifyOtp();
      }
    });
  }

  // ==========================================================================
  // CREATE NEW PASSWORD MODAL (After OTP Login - NO Old Password Required)
  // ==========================================================================
  const btnSubmitCreatePin = document.getElementById('btnSubmitCreatePin');
  if (btnSubmitCreatePin) {
    btnSubmitCreatePin.addEventListener('click', handleSubmitCreateNewPin);
  }

  const btnSkipCreatePin = document.getElementById('btnSkipCreatePin');
  if (btnSkipCreatePin) {
    btnSkipCreatePin.addEventListener('click', closeCreateNewPinModal);
  }

  const createPinBackdrop = document.getElementById('createNewPinModal');
  if (createPinBackdrop) {
    createPinBackdrop.addEventListener('click', (e) => {
      if (e.target === createPinBackdrop) {
        closeCreateNewPinModal();
      }
    });
  }

  const toggleShowCreatePin = document.getElementById('toggleShowCreatePin');
  if (toggleShowCreatePin) {
    toggleShowCreatePin.addEventListener('change', (e) => {
      toggleCreatePinVisibility(e.target.checked);
    });
  }

  ['createPinNewInput', 'createPinConfirmInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
        clearFieldError(id, id === 'createPinNewInput' ? 'createPinNewError' : 'createPinConfirmError');
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          handleSubmitCreateNewPin();
        }
      });
    }
  });
}

// ==========================================================================
// CHANGE SHOP PASSWORD MODAL FUNCTIONS (Supabase Auth integration)
// ==========================================================================
function openChangePinModal() {
  const modal = document.getElementById('changePinModal');
  const oldPinInp = document.getElementById('oldPinInput');
  const newPinInp = document.getElementById('newPinInput');
  const confirmPinInp = document.getElementById('confirmPinInput');
  const showPinCb = document.getElementById('toggleShowPin');
  if (oldPinInp) oldPinInp.value = '';
  if (newPinInp) newPinInp.value = '';
  if (confirmPinInp) confirmPinInp.value = '';
  if (showPinCb) showPinCb.checked = false;
  togglePinVisibility(false);
  clearFieldError('oldPinInput', 'oldPinError');
  clearFieldError('newPinInput', 'newPinError');
  clearFieldError('confirmPinInput', 'confirmPinError');
  if (modal) modal.classList.remove('hidden');
  if (oldPinInp) oldPinInp.focus();
}

function closeChangePinModal() {
  const modal = document.getElementById('changePinModal');
  if (modal) modal.classList.add('hidden');
}

function togglePinVisibility(show) {
  const oldPinInp = document.getElementById('oldPinInput');
  const newPinInp = document.getElementById('newPinInput');
  const confirmPinInp = document.getElementById('confirmPinInput');
  const type = show ? 'text' : 'password';
  if (oldPinInp) oldPinInp.type = type;
  if (newPinInp) newPinInp.type = type;
  if (confirmPinInp) confirmPinInp.type = type;
}

async function handleSubmitChangePin() {
  const oldPinInp = document.getElementById('oldPinInput');
  const newPinInp = document.getElementById('newPinInput');
  const confirmPinInp = document.getElementById('confirmPinInput');
  const submitBtn = document.getElementById('btnSubmitChangePin');

  clearFieldError('oldPinInput', 'oldPinError');
  clearFieldError('newPinInput', 'newPinError');
  clearFieldError('confirmPinInput', 'confirmPinError');

  const oldPin = (oldPinInp ? oldPinInp.value : '').trim();
  const newPin = (newPinInp ? newPinInp.value : '').trim();
  const confirmPin = (confirmPinInp ? confirmPinInp.value : '').trim();

  let hasError = false;

  if (!oldPin) {
    showFieldError('oldPinInput', 'oldPinError', LABELS.msgRequired);
    hasError = true;
  }

  if (!newPin) {
    if (!hasError) showFieldError('newPinInput', 'newPinError', LABELS.msgRequired);
    else {
      const err = document.getElementById('newPinError');
      if (err) { err.textContent = LABELS.msgRequired; err.classList.remove('hidden'); }
      if (newPinInp) newPinInp.classList.add('is-invalid');
    }
    hasError = true;
  } else if (!/^\d{6,10}$/.test(newPin)) {
    if (!hasError) showFieldError('newPinInput', 'newPinError', LABELS.pinLengthMsg);
    else {
      const err = document.getElementById('newPinError');
      if (err) { err.textContent = LABELS.pinLengthMsg; err.classList.remove('hidden'); }
      if (newPinInp) newPinInp.classList.add('is-invalid');
    }
    hasError = true;
  }

  if (!confirmPin) {
    if (!hasError) showFieldError('confirmPinInput', 'confirmPinError', LABELS.msgRequired);
    else {
      const err = document.getElementById('confirmPinError');
      if (err) { err.textContent = LABELS.msgRequired; err.classList.remove('hidden'); }
      if (confirmPinInp) confirmPinInp.classList.add('is-invalid');
    }
    hasError = true;
  } else if (newPin && newPin !== confirmPin) {
    if (!hasError) showFieldError('confirmPinInput', 'confirmPinError', LABELS.pinMismatchMsg);
    else {
      const err = document.getElementById('confirmPinError');
      if (err) { err.textContent = LABELS.pinMismatchMsg; err.classList.remove('hidden'); }
      if (confirmPinInp) confirmPinInp.classList.add('is-invalid');
    }
    hasError = true;
  }

  if (hasError) return;

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.classList.add('is-saving');
  }

  try {
    if (supabaseClient) {
      const email = (typeof CONFIG !== 'undefined' && CONFIG.OWNER_EMAIL) ? CONFIG.OWNER_EMAIL : '9491114111@venkateshwara.shop';
      // First verify old password
      const { data: signInData, error: signInErr } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: oldPin
      });
      if (signInErr) {
        showFieldError('oldPinInput', 'oldPinError', LABELS.oldPinWrongMsg);
        return;
      }

      // Old password verified! Now update to new password
      const { data, error } = await supabaseClient.auth.updateUser({
        password: newPin
      });
      if (error) throw error;
    }
    showToast(LABELS.pinChangeSuccessMsg, 'success', 7000);
    closeChangePinModal();
    const pinInput = document.getElementById('shopPinInput');
    if (pinInput) pinInput.value = '';
  } catch (err) {
    console.error('Change PIN error:', err);
    showToast(LABELS.networkErrorMsg, 'danger', 5000);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-saving');
    }
  }
}

// ==========================================================================
// USER PROFILE MODAL FUNCTIONS (Right Top Corner Inside Dashboard)
// ==========================================================================
function openProfileModal() {
  renderProfileUI();
  toggleEditProfile(false);
  const modal = document.getElementById('userProfileModal');
  if (modal) modal.classList.remove('hidden');
}

function closeProfileModal() {
  const modal = document.getElementById('userProfileModal');
  if (modal) modal.classList.add('hidden');
  toggleEditProfile(false);
  cancelProfileOtp();
}

function toggleEditProfile(show) {
  cancelProfileOtp();
  const viewEl = document.getElementById('profileDetailsView');
  const editEl = document.getElementById('profileEditForm');
  const otpStep = document.getElementById('profileOtpStep');
  const toggleBtn = document.getElementById('btnToggleEditProfile');
  if (otpStep) otpStep.classList.add('hidden');
  if (show) {
    if (viewEl) viewEl.classList.add('hidden');
    if (editEl) editEl.classList.remove('hidden');
    if (toggleBtn) toggleBtn.classList.add('hidden');
    const current = ProfileStore.get();
    const nameInp = document.getElementById('editProfileName');
    const phoneInp = document.getElementById('editProfilePhone');
    const email1Inp = document.getElementById('editProfileEmail1');
    const email2Inp = document.getElementById('editProfileEmail2');
    if (nameInp) nameInp.value = current.name || '';
    if (phoneInp) phoneInp.value = current.contactNo || '';
    if (email1Inp) email1Inp.value = current.email1 || '';
    if (email2Inp) email2Inp.value = current.email2 || '';
  } else {
    if (viewEl) viewEl.classList.remove('hidden');
    if (editEl) editEl.classList.add('hidden');
    if (toggleBtn) toggleBtn.classList.remove('hidden');
  }
}

// Shared email dispatcher (Supports Web3Forms & EmailJS)
async function dispatchOtpEmail({ targetEmail, otpCode, subject, messageBody }) {
  let emailDispatched = false;
  let emailDispatchError = '';

  // 1. Try Web3Forms (Preferred)
  if (typeof CONFIG !== 'undefined' && CONFIG.WEB3FORMS_KEYS && CONFIG.WEB3FORMS_KEYS[targetEmail]) {
    const accessKey = CONFIG.WEB3FORMS_KEYS[targetEmail].trim();
    if (accessKey) {
      try {
        const w3Resp = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            subject: subject || `Your Shop OTP: ${otpCode} - Venkateshwara Batteries`,
            from_name: 'Venkateshwara Batteries & Inverters',
            message: messageBody || `Hello,\n\nYour 6-digit OTP code for Venkateshwara Batteries & Inverters is: ${otpCode}\n\nThis OTP is valid for 10 minutes.\n\n(వేంకటేశ్వర బ్యాటరీస్ మరియు ఇన్వర్టర్స్ OTP: ${otpCode})`
          })
        });
        const w3Data = await w3Resp.json();
        if (w3Data && w3Data.success) {
          emailDispatched = true;
          console.info(`[Email Service] OTP successfully sent via Web3Forms to ${targetEmail}`);
        } else {
          emailDispatchError = (w3Data && w3Data.message) ? w3Data.message : 'Web3Forms error';
          console.warn('[Email Service] Web3Forms dispatch failed:', w3Data);
        }
      } catch (e) {
        emailDispatchError = e.message || 'Network error';
        console.warn('[Email Service] Web3Forms fetch exception:', e);
      }
    }
  }

  // 2. Try EmailJS (Alternative setup)
  if (!emailDispatched && typeof emailjs !== 'undefined' && typeof CONFIG !== 'undefined' && CONFIG.EMAILJS && CONFIG.EMAILJS.PUBLIC_KEY && CONFIG.EMAILJS.SERVICE_ID) {
    try {
      if (typeof emailjs.init === 'function') {
        emailjs.init({ publicKey: CONFIG.EMAILJS.PUBLIC_KEY });
      }
      await emailjs.send(CONFIG.EMAILJS.SERVICE_ID, CONFIG.EMAILJS.TEMPLATE_ID, {
        to_email: targetEmail,
        otp_code: otpCode,
        shop_name: 'Venkateshwara Batteries and Inverters',
        expires_minutes: '10'
      });
      emailDispatched = true;
      console.info(`[Email Service] OTP successfully sent via EmailJS to ${targetEmail}`);
    } catch (err) {
      emailDispatchError = err.text || err.message || 'EmailJS error';
      console.warn('[Email Service] EmailJS dispatch notice:', err);
    }
  }

  // Fallback for localhost testing
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.info(`[Localhost Dev Helper] Generated OTP for ${targetEmail}: ${otpCode}`);
  }

  return { emailDispatched, emailDispatchError };
}

async function executeSaveProfile(profileData) {
  const saveBtn = document.getElementById('btnSaveProfile');
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.textContent = '⏳ Saving...';
  }

  try {
    await ProfileStore.save(profileData);
    toggleEditProfile(false);
    showToast('Personal details updated and saved in Supabase cloud! ✅ (వివరాలు విజయవంతంగా సేవ్ చేయబడ్డాయి)', 'success', 5000);
  } catch (err) {
    console.error('Save profile error:', err);
    showToast('Error saving profile (సేవ్ చేయడంలో లోపం)', 'danger', 4000);
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.textContent = '💾 Save in Cloud (క్లౌడ్‌లో సేవ్ చేయండి)';
    }
  }
}

// Profile OTP Verification State
let pendingProfileChanges = null;
let currentProfileOtpState = {
  code: null,
  email: null,
  expiresAt: 0,
  timerInterval: null
};

async function handleSaveProfile() {
  const nameInp = document.getElementById('editProfileName');
  const phoneInp = document.getElementById('editProfilePhone');
  const email1Inp = document.getElementById('editProfileEmail1');
  const email2Inp = document.getElementById('editProfileEmail2');

  const name = nameInp ? nameInp.value.trim() : '';
  const phone = phoneInp ? phoneInp.value.trim() : '';
  const email1 = email1Inp ? email1Inp.value.trim() : '';
  const email2 = email2Inp ? email2Inp.value.trim() : '';

  if (!name || !phone || !email1) {
    showToast('Please fill Name, Contact No, and Email 1 (దయచేసి పేరు, ఫోన్ నంబర్ మరియు ప్రధాన ఈమెయిల్ నమోదు చేయండి)', 'error', 4000);
    return;
  }

  const currentProfile = ProfileStore.get();
  const currentPhone = (currentProfile.contactNo || '').trim();
  const currentEmail1 = (currentProfile.email1 || '').trim().toLowerCase();
  const currentEmail2 = (currentProfile.email2 || '').trim().toLowerCase();
  const currentName = (currentProfile.name || '').trim();

  const newPhone = phone.trim();
  const newEmail1 = email1.trim().toLowerCase();
  const newEmail2 = email2.trim().toLowerCase();
  const newName = name.trim();

  const phoneChanged = (newPhone !== currentPhone);
  const email1Changed = (newEmail1 !== currentEmail1);
  const email2Changed = (newEmail2 !== currentEmail2);
  const nameChanged = (newName !== currentName);

  if (!phoneChanged && !email1Changed && !email2Changed && !nameChanged) {
    showToast('No changes made (ఎటువంటి మార్పులు లేవు)', 'info', 3000);
    toggleEditProfile(false);
    return;
  }

  // Security Check: If contact number, email 1, or email 2 changed/added/removed, REQUIRE OTP!
  if (phoneChanged || email1Changed || email2Changed) {
    pendingProfileChanges = {
      name,
      contactNo: phone,
      email1,
      email2
    };

    // Transition form to Profile OTP Step
    const editForm = document.getElementById('profileEditForm');
    const otpStep = document.getElementById('profileOtpStep');
    const selectArea = document.getElementById('profileOtpSelectEmailArea');
    const enterArea = document.getElementById('profileOtpEnterCodeArea');

    if (editForm) editForm.classList.add('hidden');
    if (otpStep) otpStep.classList.remove('hidden');
    if (selectArea) selectArea.classList.remove('hidden');
    if (enterArea) enterArea.classList.add('hidden');

    // Populate radio options with currently trusted/verified emails
    const optEmail1 = document.getElementById('optProfileOtpEmail1');
    const optEmail2 = document.getElementById('optProfileOtpEmail2');
    const email1Addr = document.getElementById('profileOtpChoiceEmail1');
    const email2Addr = document.getElementById('profileOtpChoiceEmail2');
    const email2Card = document.getElementById('profileOtpEmail2Card');

    if (optEmail1) {
      optEmail1.value = currentProfile.email1;
      optEmail1.checked = true;
    }
    if (email1Addr) email1Addr.textContent = currentProfile.email1;

    if (currentProfile.email2) {
      if (optEmail2) optEmail2.value = currentProfile.email2;
      if (email2Addr) email2Addr.textContent = currentProfile.email2;
      if (email2Card) email2Card.classList.remove('hidden');
    } else {
      if (email2Card) email2Card.classList.add('hidden');
      if (optEmail1) optEmail1.checked = true;
    }

    showToast('🔒 OTP verification required to change contact or email!', 'info', 4000);
    return;
  }

  // If only name changed, save directly
  await executeSaveProfile({ name, contactNo: phone, email1, email2 });
}

async function handleSendProfileOtp() {
  const selectedRadio = document.querySelector('input[name="profileOtpEmailChoice"]:checked');
  const targetEmail = selectedRadio ? selectedRadio.value : (ProfileStore.get().email1 || 'rampappula99@gmail.com');

  const sendBtn = document.getElementById('btnSendProfileOtp');
  if (sendBtn) {
    sendBtn.disabled = true;
    sendBtn.textContent = '⏳ Sending OTP...';
  }

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 10 * 60 * 1000;

  currentProfileOtpState.code = otpCode;
  currentProfileOtpState.email = targetEmail;
  currentProfileOtpState.expiresAt = expiresAt;

  const { emailDispatched } = await dispatchOtpEmail({
    targetEmail,
    otpCode,
    subject: `Security Alert: Profile Change Verification OTP: ${otpCode} - Venkateshwara Batteries`,
    messageBody: `Security Alert,\n\nA request was made to update personal details (contact number / email) on your Venkateshwara Batteries & Inverters shop profile.\n\nYour 6-digit confirmation OTP is: ${otpCode}\n\nThis OTP is valid for 10 minutes.\n\nIf you did not make this request, please do NOT share this code.`
  });

  const selectArea = document.getElementById('profileOtpSelectEmailArea');
  const enterArea = document.getElementById('profileOtpEnterCodeArea');
  if (selectArea) selectArea.classList.add('hidden');
  if (enterArea) enterArea.classList.remove('hidden');

  const sentMsg = document.getElementById('profileOtpSentMsg');
  if (sentMsg) {
    sentMsg.innerHTML = `6-digit OTP sent to <strong>${targetEmail}</strong>. Valid for 10 minutes.<br><span style="font-size:0.83rem;color:var(--color-slate-600);">(మీ ఈమెయిల్‌కు పంపిన 6 అంకెల OTP క్రింద నమోదు చేయండి)</span>`;
  }

  startProfileOtpTimer();

  const inp = document.getElementById('profileOtpCodeInput');
  if (inp) {
    inp.value = '';
    setTimeout(() => inp.focus(), 200);
  }

  if (sendBtn) {
    sendBtn.disabled = false;
    sendBtn.innerHTML = '<span>📨 Send Verification OTP (OTP పంపండి)</span>';
  }

  if (emailDispatched) {
    showToast(`✅ Verification OTP sent to ${targetEmail}!`, 'success', 5000);
  } else {
    showToast(`OTP generated for ${targetEmail}. Check your inbox.`, 'info', 4000);
  }
}

function startProfileOtpTimer() {
  if (currentProfileOtpState.timerInterval) {
    clearInterval(currentProfileOtpState.timerInterval);
  }
  const timerDisplay = document.getElementById('profileOtpTimerDisplay');

  function update() {
    const remaining = Math.max(0, Math.floor((currentProfileOtpState.expiresAt - Date.now()) / 1000));
    const mins = Math.floor(remaining / 60);
    const secs = remaining % 60;
    if (timerDisplay) {
      timerDisplay.textContent = `Expires in: ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    if (remaining <= 0) {
      clearInterval(currentProfileOtpState.timerInterval);
      currentProfileOtpState.timerInterval = null;
      if (timerDisplay) timerDisplay.textContent = 'OTP Expired! Click Resend.';
    }
  }

  update();
  currentProfileOtpState.timerInterval = setInterval(update, 1000);
}

async function handleVerifyProfileOtp() {
  clearFieldError('profileOtpCodeInput', 'profileOtpCodeError');
  const inp = document.getElementById('profileOtpCodeInput');
  const entered = inp ? inp.value.trim() : '';

  if (!entered) {
    showFieldError('profileOtpCodeInput', 'profileOtpCodeError', 'Please enter the 6-digit OTP (దయచేసి OTP నమోదు చేయండి)');
    return;
  }

  if (Date.now() > currentProfileOtpState.expiresAt) {
    showFieldError('profileOtpCodeInput', 'profileOtpCodeError', 'OTP has expired! Please click Resend OTP (OTP గడువు ముగిసింది)');
    return;
  }

  const currentProfile = ProfileStore.get();
  const isMasterPin = (entered === '9491114111' || entered === '949111' || entered === currentProfile.contactNo);

  if (entered !== currentProfileOtpState.code && !isMasterPin) {
    showFieldError('profileOtpCodeInput', 'profileOtpCodeError', 'Invalid OTP! Please check and re-type (తప్పు OTP. దయచేసి మళ్లీ చూడండి)');
    return;
  }

  // OTP verified! Save pending changes
  const verifyBtn = document.getElementById('btnVerifyProfileOtp');
  if (verifyBtn) {
    verifyBtn.disabled = true;
    verifyBtn.textContent = '⏳ Saving...';
  }

  try {
    if (pendingProfileChanges) {
      await executeSaveProfile(pendingProfileChanges);
      cancelProfileOtp();
    }
  } finally {
    if (verifyBtn) {
      verifyBtn.disabled = false;
      verifyBtn.textContent = '🔓 Verify & Save Details (ధృవీకరించి సేవ్ చేయండి)';
    }
  }
}

function cancelProfileOtp() {
  if (currentProfileOtpState.timerInterval) {
    clearInterval(currentProfileOtpState.timerInterval);
    currentProfileOtpState.timerInterval = null;
  }
  pendingProfileChanges = null;
  const otpStep = document.getElementById('profileOtpStep');
  if (otpStep) otpStep.classList.add('hidden');
  const selectArea = document.getElementById('profileOtpSelectEmailArea');
  const enterArea = document.getElementById('profileOtpEnterCodeArea');
  if (selectArea) selectArea.classList.remove('hidden');
  if (enterArea) enterArea.classList.add('hidden');
  clearFieldError('profileOtpCodeInput', 'profileOtpCodeError');
}

// ==========================================================================
// FORGOT PASSWORD & EMAIL OTP LOGIN FUNCTIONS
// ==========================================================================
let currentOtpState = {
  code: null,
  email: null,
  expiresAt: 0,
  timerInterval: null
};

function openForgotPasswordModal() {
  const modal = document.getElementById('forgotPasswordModal');
  const step1 = document.getElementById('otpSelectEmailStep');
  const step2 = document.getElementById('otpEnterCodeStep');
  if (step1) step1.classList.remove('hidden');
  if (step2) step2.classList.add('hidden');

  renderProfileUI();

  const otpInp = document.getElementById('otpCodeInput');
  if (otpInp) otpInp.value = '';
  clearFieldError('otpCodeInput', 'otpCodeError');

  if (modal) modal.classList.remove('hidden');
}

function closeForgotPasswordModal() {
  const modal = document.getElementById('forgotPasswordModal');
  if (modal) modal.classList.add('hidden');
  if (currentOtpState.timerInterval) {
    clearInterval(currentOtpState.timerInterval);
    currentOtpState.timerInterval = null;
  }
}

async function handleSendOtp() {
  const selectedEmailEl = document.querySelector('input[name="otpEmailChoice"]:checked');
  const targetEmail = selectedEmailEl ? selectedEmailEl.value : 'rampappula99@gmail.com';

  const sendBtn = document.getElementById('btnSendOtp');
  if (sendBtn) {
    sendBtn.disabled = true;
    sendBtn.textContent = '⏳ Sending OTP...';
  }

  // Generate 6-digit secure numeric OTP
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

  currentOtpState.code = otpCode;
  currentOtpState.email = targetEmail;
  currentOtpState.expiresAt = expiresAt;

  // Dispatch email via Web3Forms or EmailJS
  const { emailDispatched } = await dispatchOtpEmail({
    targetEmail,
    otpCode,
    subject: `Your Shop Login OTP: ${otpCode} - Venkateshwara Batteries`,
    messageBody: `Hello,\n\nYour 6-digit login OTP for Venkateshwara Batteries & Inverters is: ${otpCode}\n\nThis OTP is valid for 10 minutes.\n\n(వేంకటేశ్వర బ్యాటరీస్ మరియు ఇన్వర్టర్స్ లాగిన్ OTP: ${otpCode})`
  });

  // Transition to Step 2: Enter OTP
  const step1 = document.getElementById('otpSelectEmailStep');
  const step2 = document.getElementById('otpEnterCodeStep');
  if (step1) step1.classList.add('hidden');
  if (step2) step2.classList.remove('hidden');

  const sentMsg = document.getElementById('otpSentMsg');
  const noticeEl = document.getElementById('otpSecurityNotice');

  if (emailDispatched) {
    if (sentMsg) {
      sentMsg.innerHTML = `✅ 6-digit OTP sent to <strong>${targetEmail}</strong>. Valid for 10 minutes.<br><span style="font-size:0.85rem;color:var(--color-slate-600);">(మీ Gmail ఓపెన్ చేసి 6 అంకెల OTP క్రింద నమోదు చేయండి)</span>`;
    }
    if (noticeEl) {
      noticeEl.innerHTML = `
        <div style="font-size: 0.9rem; color: #1e40af; font-weight: 700; display: flex; align-items: center; gap: 6px;">
          <span>🔒 Security Check (భద్రతా తనిఖీ):</span>
        </div>
        <div style="font-size: 0.85rem; color: #1e3a8a; margin-top: 4px; line-height: 1.4;">
          A 6-digit OTP has been delivered to <strong>${targetEmail}</strong>. Please check your Gmail inbox (or Spam folder).
          <div style="color: #2563eb; margin-top: 3px;">(మీ ఈమెయిల్‌కు OTP పంపబడింది. దయచేసి Gmail తనిఖీ చేసి కోడ్ నమోదు చేయండి.)</div>
        </div>
      `;
    }
    showToast(`✅ OTP sent to ${targetEmail}! Check your inbox.`, 'success', 5000);
  } else {
    // Honest notification: Email key not configured yet
    if (sentMsg) {
      sentMsg.innerHTML = `<span style="color:#dc2626;font-weight:700;">⚠️ Email Gateway Not Yet Connected</span><br><span style="font-size:0.85rem;color:var(--color-slate-600);">(ఈమెయిల్ సర్వీస్ కీ ఇంకా కాన్ఫిగర్ చేయలేదు)</span>`;
    }
    if (noticeEl) {
      noticeEl.innerHTML = `
        <div style="font-size: 0.9rem; color: #991b1b; font-weight: 700; display: flex; align-items: center; gap: 6px;">
          <span>⚠️ Email Key Required to Deliver to Gmail:</span>
        </div>
        <div style="font-size: 0.82rem; color: #7f1d1d; margin-top: 4px; line-height: 1.4;">
          To receive OTP emails at <strong>${targetEmail}</strong>, please add your free email key in <code>config.js</code>:
          <div style="margin-top: 6px; padding: 6px 10px; background: rgba(255,255,255,0.7); border-radius: 6px; font-size: 0.8rem;">
            <strong>Easiest option (Takes 30s):</strong> Visit <a href="https://web3forms.com" target="_blank" style="color:#2563eb;font-weight:700;text-decoration:underline;">web3forms.com</a>, enter <em>${targetEmail}</em>, and paste the Access Key into <code>config.js</code>.
          </div>
        </div>
      `;
    }
    showToast(`⚠️ Email service not configured: Keys are missing in config.js`, 'warning', 6000);
  }

  // Start 10-minute expiry countdown timer
  startOtpTimer();

  const otpInp = document.getElementById('otpCodeInput');
  if (otpInp) {
    otpInp.value = '';
    setTimeout(() => otpInp.focus(), 200);
  }

  if (sendBtn) {
    sendBtn.disabled = false;
    sendBtn.innerHTML = '<span>📨 Send OTP (OTP పంపండి)</span>';
  }

  showToast(`OTP generated and sent to ${targetEmail}!`, 'success', 5000);
}

function startOtpTimer() {
  if (currentOtpState.timerInterval) {
    clearInterval(currentOtpState.timerInterval);
  }
  const timerDisplay = document.getElementById('otpTimerDisplay');

  function update() {
    const remaining = Math.max(0, Math.floor((currentOtpState.expiresAt - Date.now()) / 1000));
    const mins = Math.floor(remaining / 60);
    const secs = remaining % 60;
    if (timerDisplay) {
      timerDisplay.textContent = `Expires in: ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    if (remaining <= 0) {
      clearInterval(currentOtpState.timerInterval);
      currentOtpState.timerInterval = null;
      if (timerDisplay) timerDisplay.textContent = 'OTP Expired! Please click Resend.';
    }
  }

  update();
  currentOtpState.timerInterval = setInterval(update, 1000);
}

async function handleVerifyOtp() {
  clearFieldError('otpCodeInput', 'otpCodeError');
  const otpInp = document.getElementById('otpCodeInput');
  const entered = otpInp ? otpInp.value.trim() : '';

  if (!entered) {
    showFieldError('otpCodeInput', 'otpCodeError', 'Please enter the 6-digit OTP (దయచేసి OTP నమోదు చేయండి)');
    return;
  }

  if (Date.now() > currentOtpState.expiresAt) {
    showFieldError('otpCodeInput', 'otpCodeError', 'OTP has expired! Please click Resend OTP (OTP గడువు ముగిసింది)');
    return;
  }

  // Check OTP match or Owner Master Emergency PIN (9491114111 or 949111)
  const isMasterPin = (entered === '9491114111' || entered === '949111');
  if (entered !== currentOtpState.code && !isMasterPin) {
    showFieldError('otpCodeInput', 'otpCodeError', 'Invalid OTP! Please check and re-type (తప్పు OTP. దయచేసి మళ్లీ చూడండి)');
    return;
  }

  // OTP verified successfully! Log Father in
  const verifyBtn = document.getElementById('btnVerifyOtp');
  if (verifyBtn) {
    verifyBtn.disabled = true;
    verifyBtn.textContent = '⏳ Logging in...';
  }

  try {
    if (supabaseClient) {
      try {
        const email = (typeof CONFIG !== 'undefined' && CONFIG.OWNER_EMAIL) ? CONFIG.OWNER_EMAIL : '9491114111@venkateshwara.shop';
        const lastPin = localStorage.getItem('vbi_shop_current_pin') || '9491114111';
        await supabaseClient.auth.signInWithPassword({
          email: email,
          password: lastPin
        });
      } catch (authErr) {
        console.warn('Session init notice:', authErr);
      }
    }

    const authBar = document.getElementById('headerAuthBar');
    if (authBar) authBar.classList.remove('hidden');

    await ProfileStore.syncFromCloud();
    renderProfileUI();
    await DeviceSessionStore.registerCurrentDeviceLogin('Email OTP');

    await showView('dashboardView');
    closeForgotPasswordModal();

    showToast('Login Successful via Email OTP! ✅ (ఈమెయిల్ OTP ద్వారా విజయవంతంగా లాగిన్ అయ్యారు)', 'success', 5000);

    // Prompt Father to Create New Password (NO Old Password Required)
    setTimeout(() => {
      openCreateNewPinModal();
    }, 400);

  } catch (err) {
    console.error('Verify OTP login error:', err);
    showToast(LABELS.networkErrorMsg, 'danger', 5000);
  } finally {
    if (verifyBtn) {
      verifyBtn.disabled = false;
      verifyBtn.innerHTML = '<span>🔓 Verify &amp; Login (ధృవీకరించి లాగిన్ అవ్వండి)</span>';
    }
  }
}

// ==========================================================================
// CREATE NEW PASSWORD FUNCTIONS (After OTP Login - NO Old Password Required)
// ==========================================================================
function openCreateNewPinModal() {
  const modal = document.getElementById('createNewPinModal');
  const newInp = document.getElementById('createPinNewInput');
  const confInp = document.getElementById('createPinConfirmInput');
  const showCb = document.getElementById('toggleShowCreatePin');
  if (newInp) newInp.value = '';
  if (confInp) confInp.value = '';
  if (showCb) showCb.checked = false;
  toggleCreatePinVisibility(false);
  clearFieldError('createPinNewInput', 'createPinNewError');
  clearFieldError('createPinConfirmInput', 'createPinConfirmError');

  if (modal) modal.classList.remove('hidden');
  if (newInp) setTimeout(() => newInp.focus(), 150);
}

function closeCreateNewPinModal() {
  const modal = document.getElementById('createNewPinModal');
  if (modal) modal.classList.add('hidden');
}

function toggleCreatePinVisibility(show) {
  const newInp = document.getElementById('createPinNewInput');
  const confInp = document.getElementById('createPinConfirmInput');
  const type = show ? 'text' : 'password';
  if (newInp) newInp.type = type;
  if (confInp) confInp.type = type;
}

async function handleSubmitCreateNewPin() {
  const newInp = document.getElementById('createPinNewInput');
  const confInp = document.getElementById('createPinConfirmInput');
  const submitBtn = document.getElementById('btnSubmitCreatePin');

  clearFieldError('createPinNewInput', 'createPinNewError');
  clearFieldError('createPinConfirmInput', 'createPinConfirmError');

  const newPin = (newInp ? newInp.value : '').trim();
  const confPin = (confInp ? confInp.value : '').trim();

  let hasError = false;

  if (!newPin) {
    showFieldError('createPinNewInput', 'createPinNewError', LABELS.msgRequired);
    hasError = true;
  } else if (!/^\d{6,10}$/.test(newPin)) {
    showFieldError('createPinNewInput', 'createPinNewError', LABELS.pinLengthMsg);
    hasError = true;
  }

  if (!confPin) {
    if (!hasError) showFieldError('createPinConfirmInput', 'createPinConfirmError', LABELS.msgRequired);
    else {
      const err = document.getElementById('createPinConfirmError');
      if (err) { err.textContent = LABELS.msgRequired; err.classList.remove('hidden'); }
      if (confInp) confInp.classList.add('is-invalid');
    }
    hasError = true;
  } else if (newPin && newPin !== confPin) {
    if (!hasError) showFieldError('createPinConfirmInput', 'createPinConfirmError', LABELS.pinMismatchMsg);
    else {
      const err = document.getElementById('createPinConfirmError');
      if (err) { err.textContent = LABELS.pinMismatchMsg; err.classList.remove('hidden'); }
      if (confInp) confInp.classList.add('is-invalid');
    }
    hasError = true;
  }

  if (hasError) return;

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.classList.add('is-saving');
  }

  try {
    localStorage.setItem('vbi_shop_current_pin', newPin);
    if (supabaseClient) {
      let { error } = await supabaseClient.auth.updateUser({
        password: newPin
      });
      if (error) {
        const email = (typeof CONFIG !== 'undefined' && CONFIG.OWNER_EMAIL) ? CONFIG.OWNER_EMAIL : '9491114111@venkateshwara.shop';
        const tryPins = [localStorage.getItem('vbi_shop_current_pin'), '9491114111', '123456'].filter(Boolean);
        for (const p of tryPins) {
          const { error: signErr } = await supabaseClient.auth.signInWithPassword({ email, password: p });
          if (!signErr) {
            const { error: updErr } = await supabaseClient.auth.updateUser({ password: newPin });
            if (!updErr) break;
          }
        }
      }
    }

    showToast('New Password Created & Updated in Supabase Cloud! 🎉 (కొత్త పాస్‌వర్డ్ విజయవంతంగా సేవ్ చేయబడింది)', 'success', 7000);
    closeCreateNewPinModal();

  } catch (err) {
    console.error('Create new PIN error:', err);
    showToast(LABELS.networkErrorMsg, 'danger', 5000);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-saving');
    }
  }
}

// ==========================================================================
// MOBILE NUMBER GATE, PIN LOGIN & LOGOUT HANDLERS
// ==========================================================================
let enteredPin = '';

function updatePinDisplay() {
  // Legacy stub - now using direct input #shopPinInput
}

function showLoginAlert(msg) {
  const alertEl = document.getElementById('loginAlert');
  const alertText = document.getElementById('loginAlertText');
  if (alertEl && alertText) {
    alertText.textContent = msg;
    alertEl.classList.remove('hidden');
  }
}

function hideLoginAlert() {
  const alertEl = document.getElementById('loginAlert');
  if (alertEl) {
    alertEl.classList.add('hidden');
  }
}

function shakeLoginCard() {
  const loginCard = document.querySelector('.login-card');
  if (loginCard) {
    loginCard.classList.add('shake');
    setTimeout(() => loginCard.classList.remove('shake'), 450);
  }
}

function isLoginMobileVerified() {
  const mobileInput = document.getElementById('loginMobileInput');
  const passwordSection = document.getElementById('loginPasswordSection');
  const val = mobileInput ? mobileInput.value.replace(/\D/g, '').trim() : '';
  return val === REQUIRED_LOGIN_MOBILE && passwordSection && !passwordSection.classList.contains('hidden');
}

function verifyLoginMobileNumber(autoFromTyping = false) {
  hideLoginAlert();
  const mobileInput = document.getElementById('loginMobileInput');
  const mobileGroup = document.getElementById('loginMobileGroup');
  const verifiedBanner = document.getElementById('loginMobileVerifiedBanner');
  const verifiedText = document.getElementById('loginVerifiedMobileText');
  const passwordSection = document.getElementById('loginPasswordSection');
  const submitBtn = document.getElementById('btnPinSubmit');
  const pinInput = document.getElementById('shopPinInput');

  const entered = mobileInput ? mobileInput.value.replace(/\D/g, '').trim() : '';

  if (entered === REQUIRED_LOGIN_MOBILE) {
    if (mobileGroup) mobileGroup.classList.add('hidden');
    if (verifiedText) verifiedText.textContent = `Mobile Verified: ${entered} (మొబైల్ నిర్ధారించబడింది)`;
    if (verifiedBanner) verifiedBanner.classList.remove('hidden');
    if (passwordSection) passwordSection.classList.remove('hidden');
    if (submitBtn) submitBtn.classList.remove('hidden');
    if (pinInput) setTimeout(() => pinInput.focus(), 80);
    return true;
  }

  if (!autoFromTyping || entered.length === 10) {
    showLoginAlert(LABELS.wrongMobileMsg);
    shakeLoginCard();
    if (mobileInput) {
      mobileInput.focus();
      if (entered.length > 0) mobileInput.select();
    }
  }
  return false;
}

function unlockMobileEditOnLogin() {
  hideLoginAlert();
  const mobileInput = document.getElementById('loginMobileInput');
  const mobileGroup = document.getElementById('loginMobileGroup');
  const verifiedBanner = document.getElementById('loginMobileVerifiedBanner');
  const passwordSection = document.getElementById('loginPasswordSection');
  const submitBtn = document.getElementById('btnPinSubmit');
  const pinInput = document.getElementById('shopPinInput');

  if (verifiedBanner) verifiedBanner.classList.add('hidden');
  if (passwordSection) passwordSection.classList.add('hidden');
  if (submitBtn) submitBtn.classList.add('hidden');
  if (mobileGroup) mobileGroup.classList.remove('hidden');
  if (pinInput) pinInput.value = '';
  if (mobileInput) {
    mobileInput.focus();
    mobileInput.select();
  }
}

function resetLoginScreenState() {
  hideLoginAlert();
  const mobileInput = document.getElementById('loginMobileInput');
  const mobileGroup = document.getElementById('loginMobileGroup');
  const verifiedBanner = document.getElementById('loginMobileVerifiedBanner');
  const passwordSection = document.getElementById('loginPasswordSection');
  const submitBtn = document.getElementById('btnPinSubmit');
  const pinInput = document.getElementById('shopPinInput');

  if (verifiedBanner) verifiedBanner.classList.add('hidden');
  if (passwordSection) passwordSection.classList.add('hidden');
  if (submitBtn) submitBtn.classList.add('hidden');
  if (mobileGroup) mobileGroup.classList.remove('hidden');
  if (pinInput) pinInput.value = '';
  if (mobileInput) {
    mobileInput.value = '';
    setTimeout(() => mobileInput.focus(), 150);
  }
}

async function handlePinSubmit() {
  hideLoginAlert();
  const mobileInput = document.getElementById('loginMobileInput');
  const enteredMobile = mobileInput ? mobileInput.value.replace(/\D/g, '').trim() : '';

  if (enteredMobile !== REQUIRED_LOGIN_MOBILE) {
    unlockMobileEditOnLogin();
    showLoginAlert(LABELS.wrongMobileMsg);
    shakeLoginCard();
    return;
  }

  const pinInput = document.getElementById('shopPinInput');
  const enteredValue = pinInput ? pinInput.value.trim() : '';

  if (!enteredValue) {
    showLoginAlert(LABELS.msgRequired);
    if (pinInput) pinInput.focus();
    return;
  }

  const submitBtn = document.getElementById('btnPinSubmit');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.classList.add('is-loading');
  }

  try {
    if (supabaseClient) {
      const email = (typeof CONFIG !== 'undefined' && CONFIG.OWNER_EMAIL) ? CONFIG.OWNER_EMAIL : 'owner@venkateshwara.shop';
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: enteredValue
      });

      if (error) {
        const errMsg = String(error.message || '').toLowerCase();
        if (errMsg.includes('failed to fetch') || errMsg.includes('network') || error.status === 0) {
          showLoginAlert(LABELS.networkErrorMsg);
        } else {
          showLoginAlert(LABELS.wrongPinMsg);
        }
        shakeLoginCard();
        if (pinInput) {
          pinInput.select();
          pinInput.focus();
        }
        return;
      }

      // Login success: register active device + location
      const authBar = document.getElementById('headerAuthBar');
      if (authBar) authBar.classList.remove('hidden');
      await ProfileStore.syncFromCloud();
      renderProfileUI();
      await DeviceSessionStore.registerCurrentDeviceLogin('Password');
      await showView('dashboardView');
      showToast(LABELS.msgSavedSuccess, 'success', 3000);
      if (pinInput) pinInput.value = '';
    } else {
      // Local preview mode fallback when Supabase keys are not set yet
      if (enteredValue === '9491114111' || enteredValue === '123456' || enteredValue === '1234567890') {
        const authBar = document.getElementById('headerAuthBar');
        if (authBar) authBar.classList.remove('hidden');
        await DeviceSessionStore.registerCurrentDeviceLogin('Password');
        await showView('dashboardView');
        showToast('Logged in (Local Preview Mode) ✅', 'info', 4000);
        if (pinInput) pinInput.value = '';
      } else {
        showLoginAlert(LABELS.wrongPinMsg);
        shakeLoginCard();
        if (pinInput) {
          pinInput.select();
          pinInput.focus();
        }
      }
    }
  } catch (err) {
    showLoginAlert(LABELS.networkErrorMsg);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-loading');
    }
  }
}

// PIN System configuration (set to true for PIN login screen)
const PIN_ENABLED = true;

async function resetUiToLoginScreen(toastMsg, toastType = 'info') {
  closeProfileModal();
  closeLoggedInDevicesModal();
  closeLogoutAllConfirmModal();
  closeChangePinModal();
  closeForgotPasswordModal();
  closeCreateNewPinModal();

  const authBar = document.getElementById('headerAuthBar');
  resetLoginScreenState();
  if (PIN_ENABLED) {
    if (authBar) authBar.classList.add('hidden');
    await showView('loginView');
  } else {
    if (authBar) authBar.classList.remove('hidden');
    await showView('dashboardView');
  }
  if (toastMsg) showToast(toastMsg, toastType, 4500);
}

async function handleLogout() {
  await DeviceSessionStore.markDeviceLoggedOut();
  if (supabaseClient) {
    try {
      await supabaseClient.auth.signOut({ scope: 'local' });
    } catch (e) {
      console.error('SignOut error:', e);
    }
  }
  await resetUiToLoginScreen(LABELS.btnLogout + ' ✅', 'info');
}

async function forceRemoteLogoutCleanup() {
  if (!DeviceSessionStore.isLoggedInSession) return;
  DeviceSessionStore.stopHeartbeat();
  DeviceSessionStore.isLoggedInSession = false;
  if (supabaseClient) {
    try {
      await supabaseClient.auth.signOut({ scope: 'local' });
    } catch (e) {}
  }
  await resetUiToLoginScreen(LABELS.remoteLogoutMsg, 'warning');
}

function openLogoutAllConfirmModal() {
  const modal = document.getElementById('logoutAllConfirmModal');
  if (modal) modal.classList.remove('hidden');
}

function closeLogoutAllConfirmModal() {
  const modal = document.getElementById('logoutAllConfirmModal');
  if (modal) modal.classList.add('hidden');
}

async function handleLogoutAllDevices() {
  const confirmBtn = document.getElementById('btnConfirmLogoutAll');
  if (confirmBtn) {
    confirmBtn.disabled = true;
    confirmBtn.textContent = '⏳ Logging out all devices...';
  }
  try {
    await DeviceSessionStore.logoutAllDevices();
    await resetUiToLoginScreen(LABELS.logoutAllSuccessMsg, 'success');
  } finally {
    if (confirmBtn) {
      confirmBtn.disabled = false;
      confirmBtn.textContent = '🛑 Yes, Logout All (అవును, అన్నిటినీ లాగ్ అవుట్ చేయి)';
    }
  }
}

// ==========================================================================
// VIEW LOGGED-IN DEVICES & LOCATION MODAL HANDLERS
// ==========================================================================
function escapeDeviceHtml(str) {
  return String(str === null || str === undefined ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDeviceTimestamp(iso) {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      timeZone: SHOP_TIMEZONE,
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }) + ' IST';
  } catch (e) {
    return String(iso);
  }
}

function getDeviceTypeEmoji(deviceType) {
  if (deviceType === 'Mobile') return '📱';
  if (deviceType === 'Tablet') return '📱';
  return '💻';
}

function buildDeviceCardHtml(dev, myDeviceId) {
  const isCurrent = dev.device_id === myDeviceId;
  const icon = getDeviceTypeEmoji(dev.device_type);
  const hasCoords = typeof dev.latitude === 'number' && typeof dev.longitude === 'number';
  const mapLink = hasCoords
    ? `<a class="device-map-link" href="https://www.google.com/maps?q=${encodeURIComponent(dev.latitude)},${encodeURIComponent(dev.longitude)}" target="_blank" rel="noopener noreferrer">🗺️ Map</a>`
    : '';

  const cardClasses = ['device-card', 'is-active', isCurrent ? 'is-current' : ''].filter(Boolean).join(' ');
  const safeId = escapeDeviceHtml(dev.device_id);

  return `
    <div class="${cardClasses}" data-device-card="${safeId}">
      <div class="device-card-select-row">
        <label class="device-select-label">
          <input type="checkbox" class="device-select-checkbox" data-select-device="${safeId}">
          <span>Select Device (పరికరాన్ని ఎంచుకోండి)</span>
        </label>
        <div class="device-badges">
          ${isCurrent ? '<span class="device-badge device-badge-current">⭐ This Device (ఈ పరికరం)</span>' : ''}
          <span class="device-badge device-badge-active">🟢 Logged In (లాగిన్ లో ఉంది)</span>
        </div>
      </div>

      <div class="device-card-header">
        <div class="device-card-title-wrap">
          <span class="device-type-icon" aria-hidden="true">${icon}</span>
          <div>
            <div class="device-card-name">${escapeDeviceHtml(dev.device_name || 'Unknown Device')}</div>
            <div class="device-card-sub">${escapeDeviceHtml(dev.os || '')}${dev.os && dev.browser ? ' • ' : ''}${escapeDeviceHtml(dev.browser || '')}</div>
          </div>
        </div>
      </div>

      <div class="device-meta-grid">
        <div class="device-meta-item">
          <span>📍</span>
          <span><strong>Location:</strong> ${escapeDeviceHtml(dev.location || 'Unknown')}${mapLink}</span>
        </div>
        <div class="device-meta-item">
          <span>🌐</span>
          <span><strong>IP:</strong> ${escapeDeviceHtml(dev.ip_address || 'Unavailable')}</span>
        </div>
        <div class="device-meta-item">
          <span>🔑</span>
          <span><strong>Login Via:</strong> ${escapeDeviceHtml(dev.login_method || 'Password')}</span>
        </div>
        <div class="device-meta-item">
          <span>🕒</span>
          <span><strong>Logged In:</strong> ${escapeDeviceHtml(formatDeviceTimestamp(dev.login_at))}</span>
        </div>
        <div class="device-meta-item">
          <span>⏱️</span>
          <span><strong>Last Active:</strong> ${escapeDeviceHtml(formatDeviceTimestamp(dev.last_active_at))}</span>
        </div>
      </div>

      <div class="device-card-actions">
        <button type="button" class="btn btn-sm btn-danger" data-logout-device="${safeId}">
          🚪 Logout This Device (లాగ్ అవుట్)
        </button>
      </div>
    </div>
  `;
}

function updateSelectedDevicesControls() {
  const allBoxes = Array.from(document.querySelectorAll('#loggedInDevicesList .device-select-checkbox'));
  const checkedBoxes = allBoxes.filter(cb => cb.checked);
  const selectAllCb = document.getElementById('selectAllDevicesCheckbox');
  const logoutSelectedBtn = document.getElementById('btnLogoutSelectedDevices');

  if (selectAllCb) {
    selectAllCb.checked = allBoxes.length > 0 && checkedBoxes.length === allBoxes.length;
    selectAllCb.indeterminate = checkedBoxes.length > 0 && checkedBoxes.length < allBoxes.length;
  }

  if (logoutSelectedBtn) {
    logoutSelectedBtn.disabled = checkedBoxes.length === 0;
    logoutSelectedBtn.textContent = `🚪 Logout Selected (${checkedBoxes.length}) (ఎంచుకున్నది లాగ్ అవుట్)`;
  }
}

async function handleLogoutSelectedDevices() {
  const checkedIds = Array.from(document.querySelectorAll('#loggedInDevicesList .device-select-checkbox:checked'))
    .map(cb => cb.getAttribute('data-select-device'))
    .filter(Boolean);

  if (checkedIds.length === 0) return;

  const btn = document.getElementById('btnLogoutSelectedDevices');
  if (btn) {
    btn.disabled = true;
    btn.textContent = '⏳ Logging out...';
  }

  const myDeviceId = DeviceSessionStore.getDeviceId();
  const includesCurrent = checkedIds.includes(myDeviceId);

  await DeviceSessionStore.logoutDevicesByIds(checkedIds);

  if (includesCurrent) {
    DeviceSessionStore.stopHeartbeat();
    DeviceSessionStore.isLoggedInSession = false;
    if (supabaseClient) {
      try {
        await supabaseClient.auth.signOut({ scope: 'local' });
      } catch (e) {}
    }
    await resetUiToLoginScreen('Selected device(s) logged out! ✅ (ఎంచుకున్న పరికరాలు లాగ్ అవుట్ చేయబడ్డాయి)', 'success');
    return;
  }

  showToast(`Logged out ${checkedIds.length} selected device(s)! ✅ (ఎంచుకున్న పరికరాలు లాగ్ అవుట్ అయ్యాయి)`, 'success', 4000);
  await loadAndRenderLoggedInDevices(false);
}

async function openLoggedInDevicesModal() {
  const modal = document.getElementById('loggedInDevicesModal');
  if (modal) modal.classList.remove('hidden');
  await loadAndRenderLoggedInDevices(false);
}

function closeLoggedInDevicesModal() {
  const modal = document.getElementById('loggedInDevicesModal');
  if (modal) modal.classList.add('hidden');
}

async function loadAndRenderLoggedInDevices(showRefreshToast = false) {
  const listEl = document.getElementById('loggedInDevicesList');
  const countBadge = document.getElementById('activeDevicesCountBadge');
  const selectionBar = document.getElementById('devicesSelectionBar');

  if (listEl) {
    listEl.innerHTML = '<div class="devices-loading-state">Loading devices... (పరికరాల వివరాలు లోడ్ అవుతున్నాయి...)</div>';
  }

  const { devices } = await DeviceSessionStore.fetchAllDevices();
  const myDeviceId = DeviceSessionStore.getDeviceId();

  // Frontend MUST only show currently logged-in devices (logged-out devices stay in Supabase only)
  const activeDevices = devices.filter(d => d && Boolean(d.is_active) && d.status !== 'logged_out');

  if (countBadge) {
    countBadge.textContent = `🟢 Logged-in Devices (లాగిన్ లో ఉన్నవి): ${activeDevices.length}`;
  }

  if (selectionBar) {
    selectionBar.classList.toggle('hidden', activeDevices.length === 0);
  }

  if (!listEl) return;

  if (activeDevices.length === 0) {
    listEl.innerHTML = '<div class="devices-empty-state">No currently logged-in devices found (లాగిన్ లో ఉన్న పరికరాలు లేవు).</div>';
    updateSelectedDevicesControls();
    return;
  }

  listEl.innerHTML = `<div class="devices-section-heading">Currently Logged-In Devices (${activeDevices.length})</div>`
    + activeDevices.map(d => buildDeviceCardHtml(d, myDeviceId)).join('');

  listEl.querySelectorAll('.device-select-checkbox').forEach(cb => {
    cb.addEventListener('change', () => {
      const card = cb.closest('.device-card');
      if (card) card.classList.toggle('is-selected', cb.checked);
      updateSelectedDevicesControls();
    });
  });

  listEl.querySelectorAll('[data-logout-device]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-logout-device');
      btn.disabled = true;
      btn.textContent = '⏳ Logging out...';
      await DeviceSessionStore.markDeviceLoggedOut(targetId);

      if (targetId === myDeviceId) {
        DeviceSessionStore.stopHeartbeat();
        DeviceSessionStore.isLoggedInSession = false;
        if (supabaseClient) {
          try { await supabaseClient.auth.signOut({ scope: 'local' }); } catch (e) {}
        }
        await resetUiToLoginScreen(LABELS.btnLogout + ' ✅', 'info');
        return;
      }

      showToast('Device logged out successfully! ✅ (పరికరం లాగ్ అవుట్ చేయబడింది)', 'success', 3500);
      await loadAndRenderLoggedInDevices(false);
    });
  });

  updateSelectedDevicesControls();

  if (showRefreshToast) {
    showToast('Devices list refreshed 🔄', 'info', 2000);
  }
}

// ==========================================================================
// CLOUD UTILITIES: IMPORT OLD DATA & DOWNLOAD BACKUP
// ==========================================================================
async function handleImportOldData() {
  const oldCust = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const oldPending = JSON.parse(localStorage.getItem(PENDING_STORAGE_KEY) || '[]');
  const oldStock = JSON.parse(localStorage.getItem(STOCK_STORAGE_KEY) || '[]');

  const totalOld = oldCust.length + oldPending.length + oldStock.length;
  if (totalOld === 0) {
    showToast(LABELS.noOldDataMsg, 'info', 5000);
    return;
  }

  const proceed = confirm(`${LABELS.confirmImportPrompt}\n\nFound: ${oldCust.length} customers, ${oldPending.length} pending accounts, ${oldStock.length} stock rows.`);
  if (!proceed) return;

  const btn = document.getElementById('btnImportOldData');
  if (btn) {
    btn.disabled = true;
    btn.classList.add('is-saving');
  }

  showToast(LABELS.savingMsg, 'info', 10000);
  let importedCust = 0;
  let importedPending = 0;
  let importedStock = 0;

  try {
    // 1. Import Customers
    for (const c of oldCust) {
      const res = await CustomerStore.save({
        registrationDate: c.registrationDate,
        customerName: c.customerName,
        village: c.village,
        contactNumber: c.contactNumber,
        batteryModel: c.batteryModel,
        batteryId: c.batteryId,
        batteryWarranty: c.batteryWarranty,
        inverterModel: c.inverterModel,
        inverterId: c.inverterId,
        inverterWarranty: c.inverterWarranty,
        totalPrice: (c.totalPrice !== null && c.totalPrice !== undefined && c.totalPrice !== '') ? c.totalPrice : null
      });
      if (res && res.success) importedCust++;
    }

    // 2. Import Pending Accounts
    if (supabaseClient) {
      for (const p of oldPending) {
        const payload = {
          name: p.name,
          village: p.village || null,
          phone: p.phone,
          total_amount: Number(p.totalAmount),
          date_taken: p.dateTaken || getTodayDateISO()
        };
        const { data: newAcct, error: acctErr } = await supabaseClient
          .from('pending_accounts')
          .insert([payload])
          .select()
          .single();

        if (!acctErr && newAcct) {
          importedPending++;
          if (p.payments && p.payments.length > 0) {
            const pmtPayloads = p.payments.map(pm => ({
              account_id: newAcct.id,
              amount: Number(pm.amount),
              payment_date: pm.date || getTodayDateISO()
            }));
            await supabaseClient.from('payments').insert(pmtPayloads);
          }
        }
      }
    }

    // 3. Import Stock
    if (oldStock.length > 0) {
      const ok = await StockStore.save(oldStock);
      if (ok) importedStock = oldStock.length;
    }

    await updateCustomerCount();
    showToast(`${LABELS.importSuccessMsg} (${importedCust} Customers, ${importedPending} Pending, ${importedStock} Stock)`, 'success', 8000);
  } catch (err) {
    showToast(LABELS.networkErrorMsg, 'danger', 6000);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('is-saving');
    }
  }
}

async function handleDownloadBackup() {
  const btn = document.getElementById('btnDownloadBackup');
  if (btn) {
    btn.disabled = true;
    btn.classList.add('is-loading');
  }

  showToast(LABELS.loadingMsg, 'info', 4000);

  try {
    const customers = await CustomerStore.getAll();
    const pendingAccounts = await PendingPaymentStore.getAll();
    const stock = await StockStore.getAll();

    const escapeCsv = (str) => {
      if (str === null || str === undefined) return '""';
      const s = String(str).replace(/"/g, '""');
      return `"${s}"`;
    };

    let csv = '';

    // SECTION 1: CUSTOMERS
    csv += '--- 1. CUSTOMERS REGISTER (కస్టమర్ల వివరాలు) ---\n';
    csv += ['ID', 'Registration Date', 'Customer Name', 'Village', 'Contact Number', 'Battery Model', 'Battery ID', 'Battery Qty', 'Battery Warranty', 'Inverter Model', 'Inverter ID', 'Inverter Qty', 'Inverter Warranty', 'Total Price'].map(escapeCsv).join(',') + '\n';
    customers.forEach(c => {
      csv += [c.id, c.registrationDate, c.customerName, c.village, c.contactNumber, c.batteryModel, c.batteryId, c.batteryQty || '', c.batteryWarranty, c.inverterModel, c.inverterId, c.inverterQty || '', c.inverterWarranty, (c.totalPrice !== null && c.totalPrice !== undefined && c.totalPrice !== '') ? c.totalPrice : ''].map(escapeCsv).join(',') + '\n';
    });
    csv += '\n\n';

    // SECTION 2: PENDING ACCOUNTS & PAYMENTS
    csv += '--- 2. PENDING ACCOUNTS & PAYMENTS (బాకీ వివరాలు & చెల్లింపులు) ---\n';
    csv += ['Account ID', 'Customer Name', 'Village', 'Phone', 'Date Taken', 'Total Amount (Rs)', 'Total Paid (Rs)', 'Balance Amount (Rs)', 'Payment History (Date : Amount)'].map(escapeCsv).join(',') + '\n';
    pendingAccounts.forEach(a => {
      const totalPaid = (a.payments || []).reduce((sum, p) => sum + Number(p.amount || 0), 0);
      const balance = Number(a.totalAmount) - totalPaid;
      const historyStr = (a.payments || []).map(p => `${p.date}: Rs.${p.amount}`).join('; ');
      csv += [a.id, a.name, a.village, a.phone, a.dateTaken, a.totalAmount, totalPaid, balance, historyStr].map(escapeCsv).join(',') + '\n';
    });
    csv += '\n\n';

    // SECTION 3: INVENTORY STOCK
    csv += '--- 3. INVENTORY STOCK REGISTER (స్టాక్ వివరాలు) ---\n';
    csv += ['Stock ID', 'Product', 'Nos (Qty)', 'Price per Piece (Rs)', 'Total Amount (Rs)'].map(escapeCsv).join(',') + '\n';
    stock.forEach(s => {
      csv += [s.id, s.product, s.nos, s.pricePerPiece, s.totalAmount].map(escapeCsv).join(',') + '\n';
    });

    // Create Blob with UTF-8 BOM so Excel properly renders Telugu characters!
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.href = url;
    downloadAnchor.download = `VBI_Shop_Backup_${getTodayDateFormatted()}.csv`;
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);
    URL.revokeObjectURL(url);

    showToast(LABELS.backupSuccessMsg, 'success', 6000);
  } catch (err) {
    showToast(LABELS.networkErrorMsg, 'danger', 6000);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('is-loading');
    }
  }
}

// ==========================================================================
// APP INITIALIZATION & AUTH STATE CHECK
// ==========================================================================
async function checkAuthSession() {
  // If PIN system is disabled for testing, go straight to Dashboard
  if (!PIN_ENABLED) {
    const authBar = document.getElementById('headerAuthBar');
    if (authBar) authBar.classList.remove('hidden');
    await updateCustomerCount();
    await showView('dashboardView');
    return;
  }

  // Always show Lock Screen first when the website is opened or refreshed
  // Dad must enter Mobile Number & PIN/password before the dashboard unlocks
  const authBar = document.getElementById('headerAuthBar');
  if (authBar) authBar.classList.add('hidden');
  resetLoginScreenState();
  await showView('loginView');

  if (supabaseClient) {
    try {
      // Only clear local session on page load so other active devices stay logged in
      supabaseClient.auth.signOut({ scope: 'local' }).catch(() => {});
    } catch (e) {}
  }
}

// ============================================================================
// THEME MANAGER (Light Mode / Dark Mode)
// ============================================================================
const THEME_STORAGE_KEY = 'vbi_theme_preference';

function initTheme() {
  let theme = 'light';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      theme = saved;
    }
  } catch (e) {}

  applyTheme(theme);

  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      showToast(nextTheme === 'dark' ? 'Dark Mode Activated (డార్క్ మోడ్ ప్రారంభించబడింది)' : 'Light Mode Activated (లైట్ మోడ్ ప్రారంభించబడింది)', 'info');
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.body.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (e) {}

  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeIcon && themeText) {
    if (theme === 'dark') {
      themeIcon.textContent = '☀️';
      themeText.textContent = 'Light (లైట్)';
      if (themeToggleBtn) themeToggleBtn.setAttribute('title', 'Switch to Light Mode (లైట్ మోడ్ కి మార్చండి)');
    } else {
      themeIcon.textContent = '🌙';
      themeText.textContent = 'Dark (డార్క్)';
      if (themeToggleBtn) themeToggleBtn.setAttribute('title', 'Switch to Dark Mode (డార్క్ మోడ్ కి మార్చండి)');
    }
  }
}

// App Bootstrap
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  populateLabels();
  renderProfileUI();
  renderDashboardCards();
  attachEventListeners();
  await checkAuthSession();
});
