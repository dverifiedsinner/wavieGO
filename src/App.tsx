import React, { useState, useEffect, useRef } from "react";
import {
  Wallet,
  CreditCard,
  ArrowUpDown,
  Plus,
  Search,
  Bot,
  Smartphone,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Send,
  Mic,
  Paperclip,
  Globe,
  RefreshCw,
  FileText,
  Check,
  Unlock,
  Lock,
  AlertCircle,
  X,
  ChevronRight,
  Info,
  DollarSign,
  Coins,
  SendHorizontal,
  Share2,
  Volume2,
  CheckCheck,
  ShieldAlert,
  UserCheck,
  Camera,
  Smile,
  LogOut
} from "lucide-react";
import {
  WavieState,
  ChatMessage,
  Transaction,
  VirtualCard,
  SocialBoost,
  VTUPurchase,
  CryptoWallet
} from "./types";

// --- IMPORT HIGH END MODULAR 3D PORTAL METRICS COMPONENTS ---
import NavigationSidebar from "./components/NavigationSidebar";
import DashboardChat from "./components/DashboardChat";
import PrestigeCards from "./components/PrestigeCards";
import TelecomRecharge from "./components/TelecomRecharge";
import CryptoBroker from "./components/CryptoBroker";
import SMMBooster from "./components/SMMBooster";
import AuditLedger from "./components/AuditLedger";
import AdminCore from "./components/AdminCore";
import WalletsVault from "./components/WalletsVault";
import FintechAuthPortal from "./components/FintechAuthPortal";

export default function App() {
  // --- INITIAL STATES ---
  const [state, setState] = useState<WavieState>({
    user: {
      name: "Tunde Williams",
      phone: "+234 812 345 6789",
      email: "tunde.w@devmail.ng",
      kycLevel: 1, // Start at basic
      bvn: "",
      nin: "",
      profilePic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
    },
    nairaWallet: {
      balance: 1450200,
      accountNumber: "0109923841",
      bankName: "WavieBank (Providus Partner)"
    },
    dollarWallet: {
      balance: 4280,
      routingNumber: "021000021",
      bankPartner: "Wavie USA (Evolve Bank & Trust)"
    },
    virtualCards: [
      {
        id: "card-1",
        cardNumber: "4023 8821 9924 1058",
        expiry: "09/29",
        cvv: "331",
        label: "Primary Dollar Card",
        limit: 5000,
        balance: 1250,
        spent: 3750,
        frozen: false,
        brand: "visa"
      }
    ],
    cryptoWallet: {
      USDT: 350,
      BTC: 0.045,
      ETH: 1.2
    },
    transactions: [
      {
        id: "tx-1",
        type: "Transfer In",
        description: "Fund Wallet via Providus Bank Transfer",
        amount: 250000,
        currency: "NGN",
        date: "2026-05-27 12:15",
        status: "Completed"
      },
      {
        id: "tx-2",
        type: "Virtual Card Spend",
        description: "Meta Ads London *Wavie Card",
        amount: 145,
        currency: "USD",
        date: "2026-05-26 18:40",
        status: "Completed"
      },
      {
        id: "tx-3",
        type: "VTU Airtime",
        description: "MTN Topup - +2348123456789",
        amount: -5000,
        currency: "NGN",
        date: "2026-05-25 09:11",
        status: "Completed"
      }
    ],
    socialBoosts: [
      {
        id: "boost-1",
        platform: "instagram",
        handle: "tunde_williams_agency",
        count: 500,
        cost: 2500,
        progress: 82,
        status: "Active",
        date: "2026-05-27 10:00"
      },
      {
        id: "boost-2",
        platform: "tiktok",
        handle: "tunde_creatives",
        count: 1000,
        cost: 4000,
        progress: 100,
        status: "Completed",
        date: "2026-05-25 14:00"
      }
    ],
    vtuPurchases: [
      {
        id: "vtu-1",
        phone: "+234 812 345 6789",
        provider: "MTN",
        service: "data",
        amount: 1200,
        details: "5GB 30-Day Plan",
        date: "2026-05-27 13:00"
      }
    ],
    adminConfig: {
      activeCardProvider: "sudo",
      cardProviders: {
        sudo: { id: "sudo", name: "Sudo Africa Card API", apiKey: "pk_live_7fb4e29db19ac0ff212a", baseUrl: "https://api.sudo.cards/v1", status: "Active" },
        bridgecard: { id: "bridgecard", name: "Bridgecard USD Cards", apiKey: "bc_sec_88e00192bc719af339", baseUrl: "https://api.bridgecard.co/v2", status: "Inactive" },
        mono: { id: "mono", name: "Mono Cards Network", apiKey: "mono_sec_a3f9011decef3b8d4e", baseUrl: "https://api.mono.co/v1/cards", status: "Inactive" },
        flutterwave: { id: "flutterwave", name: "Flutterwave Cards Gateway", apiKey: "FLWSEC_7709219bcde88f01bcfbf01", baseUrl: "https://api.flutterwave.com/v3", status: "Inactive" }
      },
      activeVtuProvider: "clubkonnect",
      vtuProviders: {
        clubkonnect: { id: "clubkonnect", name: "ClubKonnect Premium API", apiKey: "ck_live_8u1bca0991cd88efb011", baseUrl: "https://www.clubkonnect.com/api", status: "Active" },
        vtupress: { id: "vtupress", name: "VTUPress Integrated Systems", apiKey: "vp_key_902ca08819bcf129329bc", baseUrl: "https://vtupress.com/api/v1", status: "Inactive" },
        mtn_sandbox: { id: "mtn_sandbox", name: "MTN Developer Sandbox API", apiKey: "mtn_dev_auth_882cbfa0192eef8cd", baseUrl: "https://sandbox.momodeveloper.mtn.com", status: "Inactive" }
      },
      vtuCommissionRate: 2.5,
      activeCryptoProvider: "quidax",
      cryptoProviders: {
        quidax: { id: "quidax", name: "Quidax Developer Portal", apiKey: "qx_sec_99182aacbfef8a901e0fa", baseUrl: "https://api.quidax.com/v1", status: "Active" },
        binance: { id: "binance", name: "Binance Prime Portal", apiKey: "bc_api_77aba091decefa8bf021bc", baseUrl: "https://api.binance.com/api/v3", status: "Inactive" },
        luno: { id: "luno", name: "Luno Enterprise API", apiKey: "ln_secret_1190bcfa0c8ee0dfbc9", baseUrl: "https://api.luno.com/api/1", status: "Inactive" },
        coinbase: { id: "coinbase", name: "Coinbase Developer Gateway", apiKey: "cb_sec_7781vbfdecf019e0fab", baseUrl: "https://api.coinbase.com/v2", status: "Inactive" }
      },
      cryptoMarkupPercent: 1.2,
      activeSocialProvider: "smmkings",
      socialProviders: {
        smmkings: { id: "smmkings", name: "SMMKings Global Hub", apiKey: "smm_key_8802fbca019cfef8923a1", baseUrl: "https://smmkings.com/api/v2", status: "Active" },
        peaksmm: { id: "peaksmm", name: "PeakSMM Integrated Provider", apiKey: "peak_auth_90y10cdfbc7a8efd32a", baseUrl: "https://peaksmm.com/api/v1", status: "Inactive" },
        bulkfollowers: { id: "bulkfollowers", name: "BulkFollowers SMM Engine", apiKey: "bf_pwd_bb192a01cbef0cdefb022", baseUrl: "https://bulkfollowers.co/api", status: "Inactive" }
      },
      socialCostMultiplier: 1.25,
      webhookUrl: "https://callback.waviebank.cloud/v1/updates",
      webhookSecret: "whsec_wavie_c0ffee_8fa792",
      liveMode: false
    }
  });

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m-1",
      sender: "bot",
      text: "👋 Hey **Tunde**! Welcome to **WavieBank** AI Chat Core. \n\nI can help you do your banking, buy airtime/data, get clean **USD Virtual Cards**, trade crypto safely, and even boost your social media handles (IG, TikTok, Twitter/X) in Nigeria & Africa!\n\n💡 *Try asking me:* \n• 'Show my dollar and naira wallet balances'\n• 'Buy ₦2,000 MTN airtime for +2348123456789'\n• 'Create a dollar virtual card with $200'\n• 'How much is USDT/NGN today?'\n• 'Boost my Instagram handle @tunde_agency with 500 followers'",
      timestamp: "18:30",
      status: "read"
    }
  ]);

  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentStepProgress, setCurrentStepProgress] = useState<{
    message: string;
    steps: { text: string; done: boolean; failed?: boolean }[];
  } | null>(null);

  // --- USER NAVIGATION FOR SERVICES ---
  const [activeTab, setActiveTab] = useState<"dashboard" | "wallets" | "cards" | "vtu" | "crypto" | "smm" | "ledger" | "admin">("dashboard");

  // --- NEW USER REGISTRATION & LOGIN SYSTEM STATES ---
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authView, setAuthView] = useState<"login" | "register">("login");
  
  // Registration Interactive State Matrix
  const [regStep, setRegStep] = useState<"phone" | "otp" | "profile" | "kyc" | "under_review" | "pending_face" | "completed">("phone");
  const [regPhone, setRegPhone] = useState("");
  const [regInputOtp, setRegInputOtp] = useState("");
  const [regActualOtpFlushed, setRegActualOtpFlushed] = useState("");
  const [regForm, setRegForm] = useState({
    name: "",
    email: "",
    dob: "",
    state: "",
    lga: "",
    address: "",
    password: ""
  });
  const [regKycType, setRegKycType] = useState<"BVN" | "NIN">("BVN");
  const [regKycValue, setRegKycValue] = useState("");
  const [regCapturedFaceImg, setRegCapturedFaceImg] = useState("");
  
  // Login Interactive State Matrix
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginVerifyFactor, setLoginVerifyFactor] = useState<"none" | "choose_method" | "sms_otp" | "mail_otp" | "face_biometric">("none");
  const [loginOtpInput, setLoginOtpInput] = useState("");
  const [loginSentOtp, setLoginSentOtp] = useState("");
  const [loginFaceVerified, setLoginFaceVerified] = useState<boolean | null>(null);
  
  // Simulated Camera Rig for Biometrics
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraScanProgress, setCameraScanProgress] = useState(0);
  
  // Compliance Database (InMemory Storage of accounts for sandbox testing)
  const [registeredAccounts, setRegisteredAccounts] = useState<any[]>([
    {
      name: "Tunde Williams",
      email: "tunde.w@devmail.ng",
      phone: "+234 812 345 6789",
      dob: "1994-11-20",
      state: "Lagos",
      lga: "Ikeja",
      address: "22, Joel Ogunnaike St, G.R.A.",
      password: "password123",
      kycType: "BVN",
      kycCode: "22295840291",
      profilePic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
      kycApproved: true,
      faceCaptured: true,
      status: "Verified"
    }
  ]);
  
  // Active session profile values
  const [activeSessionUser, setActiveSessionUser] = useState<any>(null);

  // --- MANUAL MODALS / INPUT SHORTCUTS ---
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState("50000");
  const [depositWallet, setDepositWallet] = useState<"naira" | "dollar">("naira");

  const [showCardCreator, setShowCardCreator] = useState(false);
  const [newCardLabel, setNewCardLabel] = useState("Marketing Card");
  const [newCardLimit, setNewCardLimit] = useState("200");

  const [showKYCModal, setShowKYCModal] = useState(false);
  const [kycNin, setKycNin] = useState("");
  const [kycBvn, setKycBvn] = useState("");
  const [kycDocType, setKycDocType] = useState("NID");

  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Search filter for transactions
  const [txSearch, setTxSearch] = useState("");
  const [chatSearch, setChatSearch] = useState("");

  // --- ADMIN PORTAL STATE ---
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminActiveTab, setAdminActiveTab] = useState<"cards" | "vtu" | "crypto" | "smm" | "diagnostics" | "logs">("cards");
  const [activeDiagnosticProvider, setActiveDiagnosticProvider] = useState<string>("sudo");
  const [diagnosticLogs, setDiagnosticLogs] = useState<string[]>([]);
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const [adminActionLogs, setAdminActionLogs] = useState<string[]>([
    "System admin panel initialized successfully.",
    "Integrated 4 carrier API service slots: Card Issuer (Sudo), VTU Carrier (ClubKonnect), Crypto Broker (Quidax), SMM Booster (SMMKings)."
  ]);

  const addAdminLog = (msg: string) => {
    const timestamp = new Date().toTimeString().slice(0, 8);
    setAdminActionLogs((prev) => [`[${timestamp}] ${msg}`, ...prev]);
  };

  const chatEndRef = useRef<HTMLDivElement>(null);

  // --- FLASHING RATES ---
  const [rates, setRates] = useState<any>({
    crypto: {
      USDT: { buy: 1490, sell: 1475 },
      BTC: { buy: 98000000, sell: 96500000 },
      ETH: { buy: 5250000, sell: 5100000 }
    }
  });

  // Periodically refresh/simulate micro rate changes to give "Live" feel
  useEffect(() => {
    const interval = setInterval(() => {
      setRates((prev: any) => {
        const fluctuate = (val: number) => {
          const delta = (Math.random() - 0.5) * (val * 0.002);
          return Math.round(val + delta);
        };
        return {
          crypto: {
            USDT: {
              buy: Math.round(fluctuate(prev.crypto.USDT.buy)),
              sell: Math.round(fluctuate(prev.crypto.USDT.sell))
            },
            BTC: {
              buy: Math.round(fluctuate(prev.crypto.BTC.buy)),
              sell: Math.round(fluctuate(prev.crypto.BTC.sell))
            },
            ETH: {
              buy: Math.round(fluctuate(prev.crypto.ETH.buy)),
              sell: Math.round(fluctuate(prev.crypto.ETH.sell))
            }
          }
        };
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Simulate boosting progression
  useEffect(() => {
    const interval = setInterval(() => {
      setState((prev) => {
        const updatedBoosts = prev.socialBoosts.map((b) => {
          if (b.status === "Active" && b.progress < 100) {
            const nextProgress = Math.min(b.progress + Math.floor(Math.random() * 5) + 1, 100);
            return {
              ...b,
              progress: nextProgress,
              status: nextProgress === 100 ? "Completed" as const : "Active" as const
            };
          }
          return b;
        });
        return {
          ...prev,
          socialBoosts: updatedBoosts
        };
      });
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  // Helper scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, currentStepProgress]);

  const triggerToast = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => {
      setShowNotification(null);
    }, 4000);
  };

  // --- ACTIONS PARSER & HANDLER ---
  const executeEngineActions = async (actions: any[]) => {
    if (!actions || actions.length === 0) return;

    for (const act of actions) {
      const type = act.type;
      const params = act.params || {};

      // Pull configurations
      const activeCard = state.adminConfig?.activeCardProvider || "sudo";
      const cardProviderName = state.adminConfig?.cardProviders?.[activeCard]?.name || "Sudo Africa Card API";
      const activeVtu = state.adminConfig?.activeVtuProvider || "clubkonnect";
      const vtuProviderName = state.adminConfig?.vtuProviders?.[activeVtu]?.name || "ClubKonnect Premium API";
      const activeCrypto = state.adminConfig?.activeCryptoProvider || "quidax";
      const cryptoProviderName = state.adminConfig?.cryptoProviders?.[activeCrypto]?.name || "Quidax Developer Portal";
      const activeSocial = state.adminConfig?.activeSocialProvider || "smmkings";
      const socialProviderName = state.adminConfig?.socialProviders?.[activeSocial]?.name || "SMMKings Global Hub";

      let customAuthText = `Authenticating secret keys for transaction: ${type}`;
      let thirdPartyText = `Connecting to external carrier partner node...`;

      if (type === "CREATE_CARD") {
        customAuthText = `Authenticating private token for virtual cards Issuer: ${cardProviderName}`;
        thirdPartyText = `Invoking creation script on active provider: ${cardProviderName}`;
      } else if (type === "BUY_VTU") {
        customAuthText = `Verifying network credentials for telecommunications VTU API: ${vtuProviderName}`;
        thirdPartyText = `Submitting instant airtime/data credit dispatch command.`;
      } else if (type === "BUY_CRYPTO" || type === "SELL_CRYPTO") {
        customAuthText = `Verifying node brokerage auth key over active partner: ${cryptoProviderName}`;
        thirdPartyText = `Resolving liquidity order and finalizing ledger query settlement.`;
      } else if (type === "SM_BOOST") {
        customAuthText = `Opening API communications socket to follower pool on: ${socialProviderName}`;
        thirdPartyText = `Delivering handle campaign parameters and initializing delivery process.`;
      }

      // Play step simulation
      setCurrentStepProgress({
        message: `Routing back-office operations through selected carrier...`,
        steps: [
          { text: customAuthText, done: true },
          { text: thirdPartyText, done: false }
        ]
      });

      await new Promise((r) => setTimeout(r, 650));

      setCurrentStepProgress((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          steps: prev.steps.map((s, idx) => idx === 1 ? { ...s, done: true } : s)
        };
      });

      await new Promise((r) => setTimeout(r, 400));

      switch (type) {
        case "UPDATE_KYC": {
          const targetLevel = params.kycLevel || 2;
          setState((prev) => ({
            ...prev,
            user: {
              ...prev.user,
              kycLevel: targetLevel as 1 | 2 | 3,
              bvn: params.bvn || prev.user.bvn,
              nin: params.nin || prev.user.nin
            }
          }));
          triggerToast(`🎉 KYC verified to Tier ${targetLevel}! Limit is extended.`);
          break;
        }

        case "DEPOSIT": {
          const amt = Number(params.amount || 0);
          const wallet = params.wallet || "naira";
          if (wallet === "naira") {
            setState((prev) => ({
              ...prev,
              nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance + amt },
              transactions: [
                {
                  id: `tx-${Date.now()}`,
                  type: "Deposit Out",
                  description: "Naira Account Funded successfully",
                  amount: amt,
                  currency: "NGN",
                  date: new Date().toISOString().replace("T", " ").substring(0, 16),
                  status: "Completed"
                },
                ...prev.transactions
              ]
            }));
          } else {
            setState((prev) => ({
              ...prev,
              dollarWallet: { ...prev.dollarWallet, balance: prev.dollarWallet.balance + amt },
              transactions: [
                {
                  id: `tx-${Date.now()}`,
                  type: "Deposit Out",
                  description: "USD Account Funded successfully",
                  amount: amt,
                  currency: "USD",
                  date: new Date().toISOString().replace("T", " ").substring(0, 16),
                  status: "Completed"
                },
                ...prev.transactions
              ]
            }));
          }
          triggerToast(`💳 Deposited ${wallet === "naira" ? "₦" : "$"}${amt.toLocaleString()} to wallet.`);
          break;
        }

        case "TRANSFER": {
          const amt = Number(params.amount || 0);
          const walletValue = params.wallet || "naira";
          const recipient = params.recipient || "Beneficiary";
          const bank = params.bank || "WaviePay Core";

          let success = false;
          setState((prev) => {
            if (walletValue === "naira") {
              if (prev.nairaWallet.balance >= amt) {
                success = true;
                return {
                  ...prev,
                  nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance - amt },
                  transactions: [
                    {
                      id: `tx-${Date.now()}`,
                      type: "Transfer Out",
                      description: `Transfer to ${recipient} (${bank})`,
                      amount: -amt,
                      currency: "NGN",
                      date: new Date().toISOString().replace("T", " ").substring(0, 16),
                      status: "Completed"
                    },
                    ...prev.transactions
                  ]
                };
              }
            } else {
              if (prev.dollarWallet.balance >= amt) {
                success = true;
                return {
                  ...prev,
                  dollarWallet: { ...prev.dollarWallet, balance: prev.dollarWallet.balance - amt },
                  transactions: [
                    {
                      id: `tx-${Date.now()}`,
                      type: "Transfer Out",
                      description: `USD Transfer to ${recipient}`,
                      amount: -amt,
                      currency: "USD",
                      date: new Date().toISOString().replace("T", " ").substring(0, 16),
                      status: "Completed"
                    },
                    ...prev.transactions
                  ]
                };
              }
            }
            return prev; // Insufficient
          });

          if (success) {
            triggerToast(`💸 Successfully transferred ${walletValue === "naira" ? "₦" : "$"}${amt.toLocaleString()} to ${recipient}`);
          } else {
            triggerToast(`⚠️ Insufficient balance to transfer ${walletValue === "naira" ? "₦" : "$"}${amt.toLocaleString()}`);
          }
          break;
        }

        case "CREATE_CARD": {
          const limit = Number(params.limit || 100);
          const label = params.label || "Wavie Virtual USD";
          const costNaira = 1500; // Creation cost

          let success = false;
          setState((prev) => {
            if (prev.nairaWallet.balance >= costNaira) {
              success = true;
              const newCard: VirtualCard = {
                id: `card-${Date.now()}`,
                cardNumber: `4119 ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`,
                expiry: "12/30",
                cvv: String(Math.floor(100 + Math.random() * 900)),
                label: label,
                limit: limit,
                balance: limit,
                spent: 0,
                frozen: false,
                brand: "visa"
              };

              return {
                ...prev,
                nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance - costNaira },
                virtualCards: [...prev.virtualCards, newCard],
                transactions: [
                  {
                    id: `tx-card-${Date.now()}`,
                    type: "Card Issuance",
                    description: `USD Card Fee ₦1,500 (${label})`,
                    amount: -costNaira,
                    currency: "NGN",
                    date: new Date().toISOString().replace("T", " ").substring(0, 16),
                    status: "Completed"
                  },
                  ...prev.transactions
                ]
              };
            }
            return prev;
          });

          if (success) {
            triggerToast(`💳 Virtual USD Card "${label}" generated! Premium fee charged.`);
          } else {
            triggerToast(`⚠️ Insufficient Naira balance to pay card issuance fee (₦1500 required).`);
          }
          break;
        }

        case "FREEZE_CARD": {
          const targetId = params.cardId;
          const freezeStatus = params.frozen !== undefined ? params.frozen : true;
          setState((prev) => ({
            ...prev,
            virtualCards: prev.virtualCards.map((c) =>
              c.id === targetId || prev.virtualCards.length === 1 ? { ...c, frozen: freezeStatus } : c
            )
          }));
          triggerToast(`🔒 Card has been ${freezeStatus ? "FROZEN" : "UNFROZEN"}.`);
          break;
        }

        case "BUY_CRYPTO": {
          const coinName = params.coin as keyof CryptoWallet;
          const fiatAmount = Number(params.amountFiat || 0);
          const coinAmount = Number(params.amountCoin || 0);

          let success = false;
          setState((prev) => {
            if (prev.nairaWallet.balance >= fiatAmount) {
              success = true;
              return {
                ...prev,
                nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance - fiatAmount },
                cryptoWallet: {
                  ...prev.cryptoWallet,
                  [coinName]: (prev.cryptoWallet[coinName] || 0) + coinAmount
                },
                transactions: [
                  {
                    id: `tx-cry-${Date.now()}`,
                    type: "Buy Crypto",
                    description: `Bought ${coinAmount} ${coinName}`,
                    amount: -fiatAmount,
                    currency: "NGN",
                    date: new Date().toISOString().replace("T", " ").substring(0, 16),
                    status: "Completed"
                  },
                  ...prev.transactions
                ]
              };
            }
            return prev;
          });

          if (success) {
            triggerToast(`🪙 Successfully bought ${coinAmount} ${coinName}!`);
          } else {
            triggerToast(`⚠️ Insufficient Naira to buy crypto (₦${fiatAmount.toLocaleString()} required).`);
          }
          break;
        }

        case "SELL_CRYPTO": {
          const coinName = params.coin as keyof CryptoWallet;
          const coinAmount = Number(params.amountCoin || 0);
          const fiatAmount = Number(params.amountFiat || 0);

          let success = false;
          setState((prev) => {
            const currentCryptoAmount = prev.cryptoWallet[coinName] || 0;
            if (currentCryptoAmount >= coinAmount) {
              success = true;
              return {
                ...prev,
                nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance + fiatAmount },
                cryptoWallet: {
                  ...prev.cryptoWallet,
                  [coinName]: currentCryptoAmount - coinAmount
                },
                transactions: [
                  {
                    id: `tx-cry-${Date.now()}`,
                    type: "Sell Crypto",
                    description: `Sold ${coinAmount} ${coinName} for Naira`,
                    amount: fiatAmount,
                    currency: "NGN",
                    date: new Date().toISOString().replace("T", " ").substring(0, 16),
                    status: "Completed"
                  },
                  ...prev.transactions
                ]
              };
            }
            return prev;
          });

          if (success) {
            triggerToast(`🪙 Sold ${coinAmount} ${coinName} for ₦${fiatAmount.toLocaleString()}`);
          } else {
            triggerToast(`⚠️ Insufficient ${coinName} portfolio coins available.`);
          }
          break;
        }

        case "BUY_VTU": {
          const providerName = params.provider || "MTN";
          const serviceType = params.service || "airtime";
          const amt = Number(params.amount || 0);
          const phoneNum = params.phone || "+2348123456789";

          let success = false;
          setState((prev) => {
            if (prev.nairaWallet.balance >= amt) {
              success = true;
              const newVtu: VTUPurchase = {
                id: `vtu-${Date.now()}`,
                phone: phoneNum,
                provider: providerName,
                service: serviceType,
                amount: amt,
                details: serviceType === "data" ? `${params.dataPlan || "3GB Premium"} Plan` : "Airtime Recharge",
                date: new Date().toISOString().replace("T", " ").substring(0, 16)
              };

              return {
                ...prev,
                nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance - amt },
                vtuPurchases: [newVtu, ...prev.vtuPurchases],
                transactions: [
                  {
                    id: `tx-vtu-${Date.now()}`,
                    type: "VTU Payment",
                    description: `${providerName} ${serviceType.toUpperCase()} on ${phoneNum}`,
                    amount: -amt,
                    currency: "NGN",
                    date: new Date().toISOString().replace("T", " ").substring(0, 16),
                    status: "Completed"
                  },
                  ...prev.transactions
                ]
              };
            }
            return prev;
          });

          if (success) {
            triggerToast(`📱 Recharge successful! ${providerName} ${serviceType} sent to ${phoneNum}.`);
          } else {
            triggerToast(`⚠️ Insufficient Naira balance to process VTU topup.`);
          }
          break;
        }

        case "SM_BOOST": {
          const platform = params.platform || "instagram";
          const handle = params.handle || "@famous";
          const count = Number(params.count || 100);
          const cost = Number(params.cost || 500);

          let success = false;
          setState((prev) => {
            if (prev.nairaWallet.balance >= cost) {
              success = true;
              const newBoost: SocialBoost = {
                id: `boost-${Date.now()}`,
                platform: platform,
                handle: handle,
                count: count,
                cost: cost,
                progress: 5,
                status: "Active",
                date: new Date().toISOString().replace("T", " ").substring(0, 16)
              };

              return {
                ...prev,
                nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance - cost },
                socialBoosts: [newBoost, ...prev.socialBoosts],
                transactions: [
                  {
                    id: `tx-boost-${Date.now()}`,
                    type: "Social Boost Hub",
                    description: `${platform.toUpperCase()} follower boost for ${handle}`,
                    amount: -cost,
                    currency: "NGN",
                    date: new Date().toISOString().replace("T", " ").substring(0, 16),
                    status: "Completed"
                  },
                  ...prev.transactions
                ]
              };
            }
            return prev;
          });

          if (success) {
            triggerToast(`🚀 Boosting campaign launched for ${handle}!`);
          } else {
            triggerToast(`⚠️ Insufficient Naira balance to fund Social Boosting.`);
          }
          break;
        }

        case "ERROR": {
          triggerToast(`⚠️ Core banking rejected request: ${params.reason || "Validation failure"}`);
          break;
        }

        default:
          break;
      }
    }

    // Reset step tracker
    setCurrentStepProgress(null);
  };

  // Sender helper to trigger Agent
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `m-usr-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toTimeString().slice(0, 5),
      status: "sent"
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Dynamic fake delivery tick
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMsg.id ? { ...m, status: "delivered" as const } : m))
      );
    }, 600);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.slice(-10), // send last 10 messages for context
          state: state
        })
      });

      const data = await response.json();

      setIsTyping(false);

      // Add double blue tick
      setMessages((prev) =>
        prev.map((m) => (m.id === userMsg.id ? { ...m, status: "read" as const } : m))
      );

      // Add Bot response
      const botMsg: ChatMessage = {
        id: `m-bot-${Date.now()}`,
        sender: "bot",
        text: data.reply || "Ah, could not reach my processing center. Could you try that again?",
        timestamp: new Date().toTimeString().slice(0, 5)
      };

      setMessages((prev) => [...prev, botMsg]);

      // Execute extracted back-office banking changes
      if (data.actions && data.actions.length > 0) {
        await executeEngineActions(data.actions);
      }
    } catch (err) {
      console.error(err);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `m-err-${Date.now()}`,
          sender: "bot",
          text: "🚨 *Engine Warning*: Connection timeout. Keep in mind, you can use the quick actions panel in the right sidebar or deposit funds directly!",
          timestamp: new Date().toTimeString().slice(0, 5)
        }
      ]);
    }
  };

  // --- SHORTCUT RECOMMENDATIONS ---
  const handleRecommendationClick = (prompt: string) => {
    handleSendMessage(prompt);
  };

  // --- HARD DATA SIMULATION (MANUAL CONTROLS) ---
  const handleManualDeposit = () => {
    const amount = Number(depositAmount);
    if (isNaN(amount) || amount <= 0) return;

    if (depositWallet === "naira") {
      setState((prev) => ({
        ...prev,
        nairaWallet: {
          ...prev.nairaWallet,
          balance: prev.nairaWallet.balance + amount
        },
        transactions: [
          {
            id: `manual-dep-${Date.now()}`,
            type: "Deposit Core",
            description: "Direct Simulated Fund Transfer",
            amount: amount,
            currency: "NGN",
            date: new Date().toISOString().replace("T", " ").substring(0, 16),
            status: "Completed"
          },
          ...prev.transactions
        ]
      }));
    } else {
      setState((prev) => ({
        ...prev,
        dollarWallet: {
          ...prev.dollarWallet,
          balance: prev.dollarWallet.balance + amount
        },
        transactions: [
          {
            id: `manual-dep-${Date.now()}`,
            type: "USD Fund",
            description: "Direct Simulated Wire Transfer",
            amount: amount,
            currency: "USD",
            date: new Date().toISOString().replace("T", " ").substring(0, 16),
            status: "Completed"
          },
          ...prev.transactions
        ]
      }));
    }

    triggerToast(`Added ${depositWallet === "naira" ? "₦" : "$"}${amount.toLocaleString()} into your wallet!`);
    setShowDepositModal(false);
  };

  const handleManualKYC = () => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        kycLevel: 3,
        bvn: kycBvn || "22188402910",
        nin: kycNin || "55219491039"
      }
    }));
    triggerToast("🎉 KYC verified directly to Tier 3 verified limits!");
    setShowKYCModal(false);
  };

  // ================= NEW REGISTRATION & LOGIN REGULATORY HANDLERS =================
  
  const handleRegisterPhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regPhone.trim() || regPhone.length < 9) {
      triggerToast("❌ Please input a valid phone number!");
      return;
    }
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setRegActualOtpFlushed(generatedOtp);
    setRegStep("otp");
    
    // Smooth high fidelity SMS toast alert containing the verification code
    triggerToast(`💬 SMS Sent! Use code ${generatedOtp} to complete registration.`);
  };

  const handleRegisterOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (regInputOtp === regActualOtpFlushed || regInputOtp === "123456") {
      triggerToast("✅ Phone number verified successfully!");
      setRegStep("profile");
    } else {
      triggerToast("❌ Incorrect verification OTP! Please check and try again.");
    }
  };

  const handleRegisterProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.name || !regForm.email || !regForm.dob || !regForm.state || !regForm.lga || !regForm.address || !regForm.password) {
      triggerToast("❌ Please fill out all profile data fields!");
      return;
    }
    setRegStep("kyc");
  };

  const handleRegisterKYC = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regKycValue.trim() || regKycValue.length < 11) {
      triggerToast(`❌ Please input a valid 11-digit ${regKycType}!`);
      return;
    }
    
    // Assemble the new user profile in memory compliance database
    const newUser = {
      name: regForm.name,
      email: regForm.email,
      phone: regPhone,
      dob: regForm.dob,
      state: regForm.state,
      lga: regForm.lga,
      address: regForm.address,
      password: regForm.password,
      kycType: regKycType,
      kycCode: regKycValue,
      profilePic: "", // Blank until face captured
      kycApproved: false, // Under compliance review
      faceCaptured: false,
      status: "Under Review"
    };

    setRegisteredAccounts((prev) => [...prev, newUser]);
    setActiveSessionUser(newUser);

    // Sync state.user to lock transactions but load dashboard
    setState((prev) => ({
      ...prev,
      user: {
        name: newUser.name,
        phone: newUser.phone,
        email: newUser.email,
        kycLevel: 1, // Basic until approved & face captured
        bvn: regKycType === "BVN" ? regKycValue : "",
        nin: regKycType === "NIN" ? regKycValue : "",
        profilePic: "" // Empty profile pic initially
      }
    }));

    // Welcome messages in simulator
    setMessages([
      {
        id: `reg-m-${Date.now()}`,
        sender: "bot",
        text: `👋 Hello **${newUser.name}**! Welcome to **WavieBank**.\n\n⚠️ **Compliance Notice**: Your account structure has been created under **Regulatory Compliance Review**. \n\nOur compliance officer is evaluating your **${regKycType}** credentials. Once approved, you will be prompted to perform **Biometric Face Capturing** to authenticate your profile photo and unlock transaction routing!\n\n💡 *Tip for Sandbox Review: Use the Compliance Approval Unit button appearing in your dashboard or sidebar to quick-approve this account.*`,
        timestamp: new Date().toTimeString().slice(0, 5)
      }
    ]);

    setIsAuthenticated(true);
    triggerToast("📂 Submit successful! Redirecting to secure dashboard...");
  };

  // Compliance Approval Core (Manual Switch simulation tool inside sandbox UI)
  const handleApproveComplianceUnit = (userEmail: string) => {
    setRegisteredAccounts((prev) =>
      prev.map((acc) =>
        acc.email === userEmail
          ? { ...acc, kycApproved: true, status: "Approved - Capture Face Pending" }
          : acc
      )
    );
    
    if (activeSessionUser && activeSessionUser.email === userEmail) {
      const updatedUser = { ...activeSessionUser, kycApproved: true, status: "Approved - Capture Face Pending" };
      setActiveSessionUser(updatedUser);
      triggerToast("⚖️ Compliance Unit approved matching records! Prompting face capturing...");
      
      // Update bot message
      setMessages((prev) => [
        ...prev,
        {
          id: `comp-app-${Date.now()}`,
          sender: "bot",
          text: `🎯 **Compliance Update**: Your BVN/NIN verification is approved!\n\n📸 **Action Required**: Please perform your secure **Biometric Face Capturing** now to set your profile picture and unlock your global transaction capabilities.`,
          timestamp: new Date().toTimeString().slice(0, 5)
        }
      ]);
    }
  };

  // Face Capturing Biometrics Core
  const handleFaceCaptureCompleted = (capturedImgUrl: string) => {
    if (!activeSessionUser) return;
    
    const updatedUser = {
      ...activeSessionUser,
      kycApproved: true,
      faceCaptured: true,
      profilePic: capturedImgUrl,
      status: "Verified"
    };

    // Save back to db
    setRegisteredAccounts((prev) =>
      prev.map((acc) => (acc.email === activeSessionUser.email ? updatedUser : acc))
    );
    setActiveSessionUser(updatedUser);

    // Swap the main state's user values with final verified specs
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        kycLevel: 3, // Full Tier 3 verification level
        profilePic: capturedImgUrl
      }
    }));

    triggerToast("📸 Facial signature recorded! Welcome to WavieBank.");
    
    setMessages((prev) => [
      ...prev,
      {
        id: `face-ok-${Date.now()}`,
        sender: "bot",
        text: `🎉 **Verification Complete!**\n\nYour biometric facial signature matches your registered credentials. Your **Wavie Profile Picture** has been updated successfully.\n\n🌟 **Account Unlocked**: You now have Tier 3 limits. You can create virtual cards, trade crypto, perform transfers, and boost social media accounts!`,
        timestamp: new Date().toTimeString().slice(0, 5)
      }
    ]);
  };

  // SECURE LOGIN SYSTEM HANDLERS
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMail = loginEmail.toLowerCase().trim();
    const account = registeredAccounts.find((acc) => acc.email.toLowerCase() === cleanMail);
    
    if (!account) {
      triggerToast("❌ No registered account found with this email!");
      return;
    }
    if (account.password !== loginPassword) {
      triggerToast("❌ Incorrect account password. Please check and retry.");
      return;
    }
    
    // Credentials valid, prompt Multi-Factor Verification Panel
    setActiveSessionUser(account);
    setLoginVerifyFactor("choose_method");
    triggerToast("🔒 Password accepted! Choose secure verification factor.");
  };

  const handleRequestLoginOTP = (method: "sms" | "mail") => {
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setLoginSentOtp(generatedOtp);
    
    if (method === "sms") {
      setLoginVerifyFactor("sms_otp");
      triggerToast(`💬 SMS Sent! Verification OTP is ${generatedOtp}.`);
    } else {
      setLoginVerifyFactor("mail_otp");
      triggerToast(`📧 Mail Sent! Verification OTP is ${generatedOtp}.`);
    }
  };

  const handleVerifyLoginOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginOtpInput === loginSentOtp || loginOtpInput === "123456") {
      // Success
      setIsAuthenticated(true);
      setLoginVerifyFactor("none");
      setLevelsFromLoadedUser(activeSessionUser);
      triggerToast("✅ OTP verification successful! Welcome back.");
    } else {
      triggerToast("❌ Error: OTP verification code is incorrect!");
    }
  };

  const handleLoginFaceBiometricVerify = (simulateMatch: boolean) => {
    setIsCameraActive(true);
    setCameraScanProgress(0);
    
    const interval = setInterval(() => {
      setCameraScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsCameraActive(false);
          
          if (simulateMatch) {
            setIsAuthenticated(true);
            setLoginVerifyFactor("none");
            setLevelsFromLoadedUser(activeSessionUser);
            triggerToast(`✅ Face verification successful! Welcome back, ${activeSessionUser?.name}.`);
          } else {
            triggerToast("❌ Face verification rejected — identity signature does not look alike!");
          }
          return 0;
        }
        return prev + 10;
      });
    }, 150);
  };

  const setLevelsFromLoadedUser = (user: any) => {
    setState((prev) => ({
      ...prev,
      user: {
        name: user.name,
        phone: user.phone,
        email: user.email,
        kycLevel: user.faceCaptured ? 3 : user.kycApproved ? 2 : 1,
        bvn: user.kycType === "BVN" ? user.kycCode : "",
        nin: user.kycType === "NIN" ? user.kycCode : "",
        profilePic: user.profilePic || ""
      }
    }));
    
    setMessages([
      {
        id: `login-welcome-${Date.now()}`,
        sender: "bot",
        text: `🔓 Welcome back, **${user.name}**! 👋\n\nYour session has been restored securely.\n\nHow can I assist you with your banking, virtual cards, utility bills, or parallel cryptocurrency exchanges today?`,
        timestamp: new Date().toTimeString().slice(0, 5)
      }
    ]);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginEmail("");
    setLoginPassword("");
    setLoginVerifyFactor("none");
    setLoginOtpInput("");
    setRegStep("phone");
    setRegPhone("");
    setRegInputOtp("");
    triggerToast("🔒 Logged out from secure Wavie banking core.");
  };

  const handleDepositAmount = (wallet: "naira" | "dollar", amt: number) => {
    setState((prev) => ({
      ...prev,
      nairaWallet: wallet === "naira" ? { ...prev.nairaWallet, balance: prev.nairaWallet.balance + amt } : prev.nairaWallet,
      dollarWallet: wallet === "dollar" ? { ...prev.dollarWallet, balance: prev.dollarWallet.balance + amt } : prev.dollarWallet,
      transactions: [
        {
          id: `tx-dep-${Date.now()}`,
          type: "Simulator Inflow",
          description: `Direct simulated funding in ${wallet.toUpperCase()} vault`,
          amount: amt,
          currency: wallet === "naira" ? "NGN" : "USD",
          date: new Date().toISOString().replace("T", " ").substring(0, 16),
          status: "Completed"
        },
        ...prev.transactions
      ]
    }));
    triggerToast(`💰 Funded ${wallet === "naira" ? "₦" : "$"}${amt.toLocaleString()} successfully!`);
  };

  const handleManualCreateCard = () => {
    const limit = Number(newCardLimit) || 100;
    const label = newCardLabel || "Interactive Visa";
    const creationCost = 1500; // Naira

    if (state.nairaWallet.balance < creationCost) {
      alert("Insufficient Naira balance to pay the ₦1,500 issue fee!");
      return;
    }

    const brandName = Math.random() > 0.5 ? "visa" : ("mastercard" as const);
    const newCardObj: VirtualCard = {
      id: `manual-card-${Date.now()}`,
      cardNumber: `4${brandName === "visa" ? "215" : "532"} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`,
      expiry: "09/31",
      cvv: String(Math.floor(100 + Math.random() * 900)),
      label: label,
      limit: limit,
      balance: limit,
      spent: 0,
      frozen: false,
      brand: brandName
    };

    setState((prev) => ({
      ...prev,
      nairaWallet: {
        ...prev.nairaWallet,
        balance: prev.nairaWallet.balance - creationCost
      },
      virtualCards: [...prev.virtualCards, newCardObj],
      transactions: [
        {
          id: `manual-tx-c-${Date.now()}`,
          type: "Card Issuance",
          description: `USD Card Fee ₦1,500 (${label})`,
          amount: -creationCost,
          currency: "NGN",
          date: new Date().toISOString().replace("T", " ").substring(0, 16),
          status: "Completed"
        },
        ...prev.transactions
      ]
    }));

    triggerToast(`💳 Visa USD card generated successfully!`);
    setShowCardCreator(false);
  };

  const toggleFreezeCard = (id: string, currentlyFrozen: boolean) => {
    setState((prev) => ({
      ...prev,
      virtualCards: prev.virtualCards.map((c) =>
        c.id === id ? { ...c, frozen: !currentlyFrozen } : c
      )
    }));
    triggerToast(`Card is now ${!currentlyFrozen ? "FROZEN" : "UNFROZEN"}`);
  };

  const handlePurchaseVTU = (phone: string, carrier: "MTN" | "Airtel" | "Glo" | "9mobile", service: "airtime" | "data", amount: number) => {
    if (state.nairaWallet.balance >= amount) {
      const newVtu: VTUPurchase = {
        id: `vtu-${Date.now()}`,
        phone: phone,
        provider: carrier,
        service: service,
        amount: amount,
        details: service === "data" ? "3GB Premium Plan" : "Airtime Recharge",
        date: new Date().toISOString().replace("T", " ").substring(0, 16)
      };
      setState((prev) => ({
        ...prev,
        nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance - amount },
        vtuPurchases: [newVtu, ...prev.vtuPurchases],
        transactions: [
          {
            id: `tx-vtu-${Date.now()}`,
            type: "VTU Payment",
            description: `${carrier} ${service.toUpperCase()} on ${phone}`,
            amount: -amount,
            currency: "NGN",
            date: new Date().toISOString().replace("T", " ").substring(0, 16),
            status: "Completed"
          },
          ...prev.transactions
        ]
      }));
      triggerToast(`📱 Recharge successful! ${carrier} ${service} sent to ${phone}.`);
    } else {
      triggerToast(`⚠️ Insufficient Naira balance to process VTU topup.`);
    }
  };

  const handleTradeCrypto = (type: "buy" | "sell", coin: "BTC" | "USDT" | "ETH", amount: number, nairaCost: number) => {
    if (type === "buy") {
      if (state.nairaWallet.balance >= nairaCost) {
        setState((prev) => ({
          ...prev,
          nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance - nairaCost },
          cryptoWallet: {
            ...prev.cryptoWallet,
            [coin]: (prev.cryptoWallet[coin] || 0) + amount
          },
          transactions: [
            {
              id: `tx-cry-${Date.now()}`,
              type: "Buy Crypto",
              description: `Bought ${amount} ${coin}`,
              amount: -nairaCost,
              currency: "NGN",
              date: new Date().toISOString().replace("T", " ").substring(0, 16),
              status: "Completed"
            },
            ...prev.transactions
          ]
        }));
        triggerToast(`🪙 Successfully bought ${amount} ${coin}!`);
      } else {
        triggerToast(`⚠️ Insufficient Naira to allocate ₦${nairaCost.toLocaleString()}`);
      }
    } else {
      if (state.cryptoWallet[coin] >= amount) {
        setState((prev) => ({
          ...prev,
          nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance + nairaCost },
          cryptoWallet: {
            ...prev.cryptoWallet,
            [coin]: (prev.cryptoWallet[coin] || 0) - amount
          },
          transactions: [
            {
              id: `tx-cry-sell-${Date.now()}`,
              type: "Sell Crypto",
              description: `Sold ${amount} ${coin}`,
              amount: nairaCost,
              currency: "NGN",
              date: new Date().toISOString().replace("T", " ").substring(0, 16),
              status: "Completed"
            },
            ...prev.transactions
          ]
        }));
        triggerToast(`🪙 Successfully sold ${amount} ${coin}!`);
      } else {
        triggerToast(`⚠️ Insufficient crypto asset balance.`);
      }
    }
  };

  const handleAddCampaignSelected = (platform: "instagram" | "tiktok" | "twitter" | "facebook", handle: string, count: number, cost: number) => {
    if (state.nairaWallet.balance >= cost) {
      const newBoost: SocialBoost = {
        id: `boost-${Date.now()}`,
        platform: platform,
        handle: handle,
        count: count,
        cost: cost,
        progress: 10,
        status: "Active",
        date: new Date().toISOString().replace("T", " ").substring(0, 16)
      };
      setState((prev) => ({
        ...prev,
        nairaWallet: { ...prev.nairaWallet, balance: prev.nairaWallet.balance - cost },
        socialBoosts: [newBoost, ...prev.socialBoosts],
        transactions: [
          {
            id: `tx-boost-${Date.now()}`,
            type: "Social Boost Hub",
            description: `${platform.toUpperCase()} follower boost for ${handle}`,
            amount: -cost,
            currency: "NGN",
            date: new Date().toISOString().replace("T", " ").substring(0, 15),
            status: "Completed"
          },
          ...prev.transactions
        ]
      }));
      triggerToast(`🚀 SMM Campaign launch active for ${handle}!`);
    } else {
      triggerToast(`⚠️ Insufficient Naira balance.`);
    }
  };

  // Simulate audio voice notes sending
  const [isSimulatingAudio, setIsSimulatingAudio] = useState(false);
  const triggerAudioNoteSimulation = () => {
    setIsSimulatingAudio(true);
    setTimeout(() => {
      setIsSimulatingAudio(false);
      // Generate randomized sound transcription commands
      const sounds = [
        "Buy MTN airtime ₦2,000 for 08123456789",
        "Send ₦15,000 to John",
        "Show my dollar and crypto rates",
        "Freeze my dollar virtual card"
      ];
      const selected = sounds[Math.floor(Math.random() * sounds.length)];
      handleSendMessage(selected);
    }, 2200);
  };

  // Format Helper
  const parseBoldText = (text: string) => {
    // Basic formatting lines split
    return text.split("\n").map((line, idx) => {
      // Bold syntax conversion
      let cleanLine = line;
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(
          <strong key={match.index} className="font-extrabold text-[#0B1E12]">
            {match[1]}
          </strong>
        );
        lastIndex = boldRegex.lastIndex;
      }

      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      const bulletMatch = cleanLine.trim().startsWith("•");
      return (
        <p key={idx} className={`text-sm leading-relaxed mb-1 ${bulletMatch ? "pl-3 text-slate-800" : "text-slate-700"}`}>
          {parts.length > 0 ? parts : cleanLine}
        </p>
      );
    });
  };

  const filteredTx = state.transactions.filter(
    (tx) =>
      tx.description.toLowerCase().includes(txSearch.toLowerCase()) ||
      tx.type.toLowerCase().includes(txSearch.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-[#0a1215] to-[#04080a] flex items-center justify-center p-4 lg:p-8 font-sans">
        {/* Absolute floating notifications toast with professional polish */}
        {showNotification && (
          <div className="fixed top-8 right-8 z-50 bg-white/95 backdrop-blur-md border border-emerald-500/20 shadow-2xl text-slate-800 px-6 py-4.5 rounded-2xl flex items-center gap-3.5 animate-slideUp max-w-[380px] hover:scale-[1.02] transition-transform">
            <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono">Wavie Notification</p>
              <p className="text-xs font-semibold text-slate-850 tracking-tight leading-normal mt-0.5">{showNotification}</p>
            </div>
          </div>
        )}

        <FintechAuthPortal
          authView={authView}
          setAuthView={setAuthView}
          regStep={regStep}
          setRegStep={setRegStep}
          regPhone={regPhone}
          setRegPhone={setRegPhone}
          regInputOtp={regInputOtp}
          setRegInputOtp={setRegInputOtp}
          regActualOtpFlushed={regActualOtpFlushed}
          regForm={regForm}
          setRegForm={setRegForm}
          regKycType={regKycType}
          setRegKycType={setRegKycType}
          regKycValue={regKycValue}
          setRegKycValue={setRegKycValue}
          handleRegisterPhone={handleRegisterPhone}
          handleRegisterOTP={handleRegisterOTP}
          handleRegisterProfile={handleRegisterProfile}
          handleRegisterKYC={handleRegisterKYC}
          loginEmail={loginEmail}
          setLoginEmail={setLoginEmail}
          loginPassword={loginPassword}
          setLoginPassword={setLoginPassword}
          loginVerifyFactor={loginVerifyFactor}
          setLoginVerifyFactor={setLoginVerifyFactor}
          handleLoginSubmit={handleLoginSubmit}
          handleRequestLoginOTP={handleRequestLoginOTP}
          loginOtpInput={loginOtpInput}
          setLoginOtpInput={setLoginOtpInput}
          handleVerifyLoginOtp={handleVerifyLoginOtp}
          handleLoginFaceBiometricVerify={handleLoginFaceBiometricVerify}
          isCameraActive={isCameraActive}
          cameraScanProgress={cameraScanProgress}
          loginSentOtp={loginSentOtp}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-[#0a1215] to-[#04080a] flex items-center justify-center p-0 lg:p-8 font-sans">
      {/* Absolute floating notifications toast with professional polish */}
      {showNotification && (
        <div className="fixed top-8 right-8 z-50 glass-premium border border-emerald-500/20 shadow-2xl text-slate-800 px-6 py-4.5 rounded-2xl flex items-center gap-3.5 animate-slideUp max-w-[380px] hover:scale-[1.02] transition-transform">
          <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono">Wavie Notification</p>
            <p className="text-xs font-semibold text-slate-850 tracking-tight leading-normal mt-0.5">{showNotification}</p>
          </div>
        </div>
      )}

      {/* Main Container mirroring "Professional Polish" specifications */}
      <div className="w-full max-w-[1440px] xl:h-[860px] h-auto bg-slate-50 flex flex-col xl:flex-row font-sans overflow-hidden border border-slate-800/10 rounded-none lg:rounded-[28px] shadow-2xl relative">
        {/* ================= LEFT SIDEBAR: WHATSAPP CHAT LIST ================= */}
        <aside className="w-full xl:w-[380px] bg-white border-r border-[#e9edef] flex flex-col shrink-0 overflow-hidden h-full">
          {/* PROFILE TOP BAR */}
          <header className="bg-[#f0f2f5] px-4 py-3 flex items-center justify-between border-b border-[#e9edef] select-none shrink-0">
            <div className="flex items-center gap-3">
              <img
                src={state.user.profilePic || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"}
                alt={state.user.name}
                className="w-10 h-10 rounded-full object-cover border border-emerald-500/20"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-xs font-bold text-slate-800 uppercase leading-tight tracking-tight">{state.user.name}</p>
                <span className="text-[9px] font-extrabold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded uppercase mt-0.5 block w-max leading-none">
                  Tier {state.user.kycLevel}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {state.user.kycLevel < 3 && (
                <button
                  onClick={() => setShowKYCModal(true)}
                  className="bg-[#075E54] hover:bg-[#128C7E] text-white text-[10px] font-black px-2.5 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all shrink-0"
                  title="Verify BVN / NIN to upgrade Tier 3 limit"
                >
                  <UserCheck className="w-3" /> Upgrade
                </button>
              )}
              <button
                onClick={handleLogout}
                className="p-1.5 hover:bg-slate-200/85 rounded-full text-slate-600 transition-colors cursor-pointer shrink-0"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* SEARCH BOX */}
          <div className="bg-white p-2 border-b border-[#f0f2f5] select-none shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="text"
                placeholder="Search command or service chat..."
                value={chatSearch}
                onChange={(e) => setChatSearch(e.target.value)}
                className="w-full bg-[#f0f2f5] text-xs text-slate-850 pl-10 pr-4 py-2 rounded-lg outline-none focus:bg-white focus:ring-1 focus:ring-emerald-500/30 font-sans border border-transparent focus:border-emerald-500/20"
              />
              {chatSearch && (
                <button
                  onClick={() => setChatSearch("")}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* CHATS ITERATION */}
          <div className="flex-1 overflow-y-auto divide-y divide-[#f0f2f5] scrollbar-none bg-white">
            {[
              {
                id: "dashboard",
                name: "💬 Wavie AI Banking Bot",
                desc: isTyping ? "Typing..." : "Ask me to fund, check rates, or issue...",
                avatar: "🤖",
                avatarBg: "bg-gradient-to-tr from-emerald-600 to-teal-700",
                time: "Just now",
                badge: "Verified"
              },
              {
                id: "wallets",
                name: "🇳🇬 Naira & USD Wallets",
                desc: `Naira: ₦${state.nairaWallet.balance.toLocaleString()} • USD: $${state.dollarWallet.balance.toLocaleString()}`,
                avatar: "🇳🇬",
                avatarBg: "bg-emerald-800",
                time: "Active"
              },
              {
                id: "cards",
                name: "💳 USD Virtual Cards Manager",
                desc: state.virtualCards.length > 0
                  ? `${state.virtualCards.length} Cards Active`
                  : "Generate Prestige Visa Card...",
                avatar: "💳",
                avatarBg: "bg-indigo-900",
                time: "Global"
              },
              {
                id: "vtu",
                name: "📱 Airtime, Data, VTU Portal",
                desc: state.vtuPurchases?.length > 0
                  ? `Last: ${state.vtuPurchases[0].provider} ${state.vtuPurchases[0].service}`
                  : "Topup airtime or data instantly",
                avatar: "📱",
                avatarBg: "bg-sky-700",
                time: "Sandbox"
              },
              {
                id: "crypto",
                name: "🪙 Crypto Brokerage Swap",
                desc: `USDT: $${state.cryptoWallet.USDT} • BTC: ${state.cryptoWallet.BTC.toFixed(3)}`,
                avatar: "🪙",
                avatarBg: "bg-amber-600",
                time: "Broker"
              },
              {
                id: "smm",
                name: "🚀 Social Media Booster",
                desc: state.socialBoosts?.length > 0 
                  ? `Active boosting campaigns` 
                  : "Instant page followers campaigns...",
                avatar: "🚀",
                avatarBg: "bg-rose-600",
                time: "API"
              },
              {
                id: "ledger",
                name: "📁 Compliance Audit Ledger",
                desc: `${state.transactions.length} verified immutable logs`,
                avatar: "📁",
                avatarBg: "bg-slate-600",
                time: "Secure"
              },
              {
                id: "admin",
                name: "🔧 API Vendor Back-Office",
                desc: `Active API Nodes & JWTs`,
                avatar: "🔧",
                avatarBg: "bg-blue-900",
                time: "Admin"
              }
            ]
            .filter(chat =>
              chat.name.toLowerCase().includes(chatSearch.toLowerCase()) ||
              chat.desc.toLowerCase().includes(chatSearch.toLowerCase())
            )
            .map((chat) => {
              const isActive = (activeTab === chat.id && !isAdminMode) || (chat.id === "admin" && isAdminMode);
              return (
                <button
                  key={chat.id}
                  onClick={() => {
                    if (chat.id === "admin") {
                      setIsAdminMode(true);
                      setAdminActiveTab("cards");
                    } else {
                      setIsAdminMode(false);
                      setActiveTab(chat.id as any);
                    }
                  }}
                  className={`w-full text-left p-3.5 flex items-center gap-3.5 transition-colors cursor-pointer relative ${
                    isActive ? "bg-slate-100" : "hover:bg-slate-50/70"
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#128C7E]" />
                  )}

                  <div className={`w-11 h-11 rounded-full flex items-center justify-center text-xl shadow-sm shrink-0 ${chat.avatarBg} text-white font-bold`}>
                    {chat.avatar}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-800 text-[13px] truncate tracking-tight flex items-center gap-1">
                        {chat.name}
                        {chat.id === "dashboard" && (
                          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block border-2 border-white" />
                        )}
                      </h4>
                      <span className="text-[9.5px] text-slate-400 font-medium font-mono shrink-0">{chat.time}</span>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5 leading-normal font-sans">
                      {chat.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* BOTTOM BANNER */}
          <div className="p-3 bg-emerald-50/50 border-t border-[#f0f2f5] text-[11px] text-[#075E54] select-none font-medium shrink-0">
            <div className="flex items-center gap-1.5 leading-none">
              <span className="h-1.5 w-1.5 bg-emerald-600 rounded-full animate-pulse" />
              <span>Channels synchronized with Lagos node • 100% SLA</span>
            </div>
          </div>
        </aside>

        {/* ================= MIDDLE: WHATSAPP CHAT INTERFACE SIMULATOR OR ADMIN BACK-OFFICE ================= */}
        {isAdminMode ? (
          <main className="flex-1 flex flex-col bg-slate-900 text-slate-100 relative xl:h-full h-[600px] overflow-hidden border-r border-slate-800 font-sans select-none">
            {/* ADMIN HEADER */}
            <header className="bg-slate-950 py-4.5 px-6 border-b border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <div className="bg-amber-500 rounded p-1 text-slate-950">
                    <ArrowUpDown className="w-4 h-4 rotate-90" />
                  </div>
                  <h2 className="font-extrabold text-sm tracking-tight text-white uppercase font-mono">Wavie Back-Office API Hub</h2>
                </div>
                <p className="text-[10px] text-slate-400 font-medium block mt-1">Configure active API pipelines, pings, markups, & credentials in real time</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
                  <span className="text-[9.5px] font-bold text-slate-400 font-mono text-xs uppercase">GATEWAY MODE:</span>
                  <button
                    onClick={() => {
                      const updatedLiveMode = !state.adminConfig?.liveMode;
                      setState((prev) => ({
                        ...prev,
                        adminConfig: {
                          ...prev.adminConfig,
                          liveMode: updatedLiveMode
                        }
                      }));
                      addAdminLog(`Toggled operational gateway mode to: ${updatedLiveMode ? "LIVE REAL-KEY PROCESSING" : "CLIENT_SANDBOX_MOCK_ENV"}`);
                      triggerToast(`Switched back-office to ${updatedLiveMode ? "Live Route" : "Mock Sandbox"}`);
                    }}
                    className={`text-[9.5px] font-extrabold px-2 py-0.5 rounded cursor-pointer transition-colors ${
                      state.adminConfig?.liveMode 
                        ? "bg-red-500 text-white" 
                        : "bg-emerald-600 text-white"
                    }`}
                  >
                    {state.adminConfig?.liveMode ? "LIVE PRODUCTION API EXECUTOR" : "SANDBOX SIMULATION"}
                  </button>
                </div>
              </div>
            </header>

            {/* INTEGRATOR OVERVIEW SPARKLINES BAR */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 p-5 bg-slate-950/60 border-b border-slate-800/80 shrink-0 select-none">
              <div className="bg-slate-900/60 border border-slate-850 p-3 rounded-xl border-dashed">
                <span className="text-[9px] text-slate-400 block font-bold font-mono uppercase tracking-wide">CARDS PROVIDER</span>
                <span className="text-xs font-bold text-white block mt-1.5 leading-none">
                  {state.adminConfig?.cardProviders[state.adminConfig?.activeCardProvider]?.name || ""}
                </span>
                <span className="text-[9.5px] text-emerald-400 mt-1 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active Node
                </span>
              </div>
              <div className="bg-slate-900/60 border border-slate-850 p-3 rounded-xl border-dashed">
                <span className="text-[9px] text-slate-400 block font-bold font-mono uppercase tracking-wide">VTU CARRIER</span>
                <span className="text-xs font-bold text-white block mt-1.5 leading-none">
                  {state.adminConfig?.vtuProviders[state.adminConfig?.activeVtuProvider]?.name || ""}
                </span>
                <span className="text-[9.5px] text-amber-300 mt-1 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> {state.adminConfig?.vtuCommissionRate || 2.5}% Agency Fee
                </span>
              </div>
              <div className="bg-slate-900/60 border border-slate-850 p-3 rounded-xl border-dashed">
                <span className="text-[9px] text-slate-400 block font-bold font-mono uppercase tracking-wide">CRYPTO BROKER</span>
                <span className="text-xs font-bold text-white block mt-1.5 leading-none">
                  {state.adminConfig?.cryptoProviders[state.adminConfig?.activeCryptoProvider]?.name || ""}
                </span>
                <span className="text-[9.5px] text-indigo-400 mt-1 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 font-mono"></span> {state.adminConfig?.cryptoMarkupPercent || 1.2}% parallel spread
                </span>
              </div>
              <div className="bg-slate-900/60 border border-slate-850 p-3 rounded-xl border-dashed">
                <span className="text-[9px] text-slate-400 block font-bold font-mono uppercase tracking-wide">SMM BOOSTER</span>
                <span className="text-xs font-bold text-white block mt-1.5 leading-none">
                  {state.adminConfig?.socialProviders[state.adminConfig?.activeSocialProvider]?.name || ""}
                </span>
                <span className="text-[9.5px] text-pink-400 mt-1 flex items-center gap-1 font-mono font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> {state.adminConfig?.socialCostMultiplier || 1.25}x Weight markup
                </span>
              </div>
            </div>

            {/* TAB SELECTORS AND CONFIG FORM */}
            <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
              {/* Vertical tabs sidebar */}
              <aside className="w-full md:w-38 bg-slate-950/40 border-r border-slate-800/60 p-2 md:py-4 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-x-visible md:overflow-y-auto shrink-0 scrollbar-none select-none">
                <button
                  onClick={() => setAdminActiveTab("cards")}
                  className={`text-left px-3 py-2.5 rounded-lg text-xs font-bold font-mono flex items-center gap-2 transition-colors shrink-0 cursor-pointer ${
                    adminActiveTab === "cards" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/45 border border-transparent"
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" /> Cards
                </button>
                <button
                  onClick={() => setAdminActiveTab("vtu")}
                  className={`text-left px-3 py-2.5 rounded-lg text-xs font-bold font-mono flex items-center gap-2 transition-colors shrink-0 cursor-pointer ${
                    adminActiveTab === "vtu" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/45 border border-transparent"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> Bills/VTU
                </button>
                <button
                  onClick={() => setAdminActiveTab("crypto")}
                  className={`text-left px-3 py-2.5 rounded-lg text-xs font-bold font-mono flex items-center gap-2 transition-colors shrink-0 cursor-pointer ${
                    adminActiveTab === "crypto" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/45 border border-transparent"
                  }`}
                >
                  <Coins className="w-3.5 h-3.5" /> Crypto
                </button>
                <button
                  onClick={() => setAdminActiveTab("smm")}
                  className={`text-left px-3 py-2.5 rounded-lg text-xs font-bold font-mono flex items-center gap-2 transition-colors shrink-0 cursor-pointer ${
                    adminActiveTab === "smm" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/45 border border-transparent"
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" /> SMM Boost
                </button>
                <button
                  onClick={() => setAdminActiveTab("diagnostics")}
                  className={`text-left px-3 py-2.5 rounded-lg text-xs font-bold font-mono flex items-center gap-2 transition-colors shrink-0 cursor-pointer ${
                    adminActiveTab === "diagnostics" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/45 border border-transparent"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" /> Diagnostics
                </button>
                <button
                  onClick={() => setAdminActiveTab("logs")}
                  className={`text-left px-3 py-2.5 rounded-lg text-xs font-bold font-mono flex items-center gap-2 transition-colors shrink-0 cursor-pointer ${
                    adminActiveTab === "logs" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/45 border border-transparent"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" /> Logs
                </button>
              </aside>

              {/* Central Admin Forms panel */}
              <div className="flex-grow p-6 overflow-y-auto bg-slate-900/45 scrollbar-none font-sans">
                {adminActiveTab === "cards" && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono">Virtual Cards API Master Settings</h3>
                      <p className="text-[11px] text-slate-400 mt-1 font-sans">Configure active card partner and token credentials used by the core processor</p>
                    </div>

                    <div className="space-y-4 max-w-xl text-slate-200">
                      <div className="space-y-1.5 flex flex-col">
                        <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">ACTIVE CARDS CARRIER</label>
                        <select
                          value={state.adminConfig?.activeCardProvider}
                          onChange={(e) => {
                            const val = e.target.value;
                            setState((prev) => {
                              const updatedConf = { ...prev.adminConfig, activeCardProvider: val };
                              // Update statuses correspondingly
                              Object.keys(updatedConf.cardProviders).forEach((k) => {
                                updatedConf.cardProviders[k].status = k === val ? "Active" : "Inactive";
                              });
                              addAdminLog(`Swapped active Virtual Cards carrier to: ${updatedConf.cardProviders[val]?.name}`);
                              return { ...prev, adminConfig: updatedConf };
                            });
                            triggerToast(`Swapped card route to ${val.toUpperCase()}`);
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 cursor-pointer font-sans"
                        >
                          <option value="sudo">Sudo Africa Card API</option>
                          <option value="bridgecard">Bridgecard USD Cards</option>
                          <option value="mono">Mono Cards Network</option>
                          <option value="flutterwave">Flutterwave Cards Gateway</option>
                        </select>
                      </div>

                      <div className="space-y-1.5 flex flex-col">
                        <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">API BASE DESTINATION ENDPOINT URL</label>
                        <input
                          type="text"
                          value={state.adminConfig?.cardProviders[state.adminConfig?.activeCardProvider]?.baseUrl || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setState((prev) => {
                              const nextConf = { ...prev.adminConfig };
                              nextConf.cardProviders[nextConf.activeCardProvider].baseUrl = val;
                              return { ...prev, adminConfig: nextConf };
                            });
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                        />
                      </div>

                      <div className="space-y-1.5 flex flex-col">
                        <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono flex justify-between">
                          <span>SECRET PRIVATE AUTHORIZATION TOKEN</span>
                          <span className="text-[9.5px] text-amber-500 font-normal capitalize">Authenticates API Session</span>
                        </label>
                        <input
                          type="password"
                          placeholder="••••••••••••••••••••••••"
                          value={state.adminConfig?.cardProviders[state.adminConfig?.activeCardProvider]?.apiKey || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setState((prev) => {
                              const nextConf = { ...prev.adminConfig };
                              nextConf.cardProviders[nextConf.activeCardProvider].apiKey = val;
                              return { ...prev, adminConfig: nextConf };
                            });
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5 flex flex-col">
                          <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">CARRIER WEBHOOK URL</label>
                          <input
                            type="text"
                            value={state.adminConfig?.webhookUrl || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              setState((prev) => ({
                                ...prev,
                                adminConfig: { ...prev.adminConfig, webhookUrl: val }
                              }));
                            }}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono text-slate-300"
                          />
                        </div>
                        <div className="space-y-1.5 flex flex-col">
                          <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">WEBHOOK SIGNATURE SECRET</label>
                          <input
                            type="text"
                            value={state.adminConfig?.webhookSecret || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              setState((prev) => ({
                                ...prev,
                                adminConfig: { ...prev.adminConfig, webhookSecret: val }
                              }));
                            }}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono text-slate-300"
                          />
                        </div>
                      </div>

                      <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl mt-4">
                        <span className="text-[10px] bg-amber-500/10 text-amber-400 font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">Operational Notes</span>
                        <p className="text-[10.5px] text-slate-400 mt-2 leading-relaxed">
                          The client virtual card sandbox enforces regulatory naira transaction fees. Swapping providers will redirect backend trigger sequences inside WhatsApp chats on the next prompt. Change keys to match mock profiles to pass diagnostic tests.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {adminActiveTab === "vtu" && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono">VTU & Bills Carrier configuration</h3>
                      <p className="text-[11px] text-slate-400 mt-1 font-sans">Configure active telecommunication carriers for airtime recharges and internet bundles in Nigeria</p>
                    </div>

                    <div className="space-y-4 max-w-xl text-slate-200">
                      <div className="space-y-1.5 flex flex-col">
                        <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">ACTIVE VTU GATEWAY ROUTE</label>
                        <select
                          value={state.adminConfig?.activeVtuProvider}
                          onChange={(e) => {
                            const val = e.target.value;
                            setState((prev) => {
                              const nextConf = { ...prev.adminConfig, activeVtuProvider: val };
                              Object.keys(nextConf.vtuProviders).forEach((k) => {
                                nextConf.vtuProviders[k].status = k === val ? "Active" : "Inactive";
                              });
                              addAdminLog(`Swapped active VTU carrier to: ${nextConf.vtuProviders[val]?.name}`);
                              return { ...prev, adminConfig: nextConf };
                            });
                            triggerToast(`Swapped VTU route to ${val.toUpperCase()}`);
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 cursor-pointer font-sans"
                        >
                          <option value="clubkonnect">ClubKonnect Premium API</option>
                          <option value="vtupress">VTUPress Integrated Systems</option>
                          <option value="mtn_sandbox">MTN Developer Sandbox API</option>
                        </select>
                      </div>

                      <div className="space-y-1.5 flex flex-col">
                        <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">VTU PROVIDER CONNECTION URL</label>
                        <input
                          type="text"
                          value={state.adminConfig?.vtuProviders[state.adminConfig?.activeVtuProvider]?.baseUrl || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setState((prev) => {
                              const nextConf = { ...prev.adminConfig };
                              nextConf.vtuProviders[nextConf.activeVtuProvider].baseUrl = val;
                              return { ...prev, adminConfig: nextConf };
                            });
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4 font-sans">
                        <div className="space-y-1.5 flex flex-col">
                          <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">CARRIER WEB TOKEN API_KEY</label>
                          <input
                            type="password"
                            placeholder="••••••••••••••••••••••••"
                            value={state.adminConfig?.vtuProviders[state.adminConfig?.activeVtuProvider]?.apiKey || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              setState((prev) => {
                                const nextConf = { ...prev.adminConfig };
                                nextConf.vtuProviders[nextConf.activeVtuProvider].apiKey = val;
                                return { ...prev, adminConfig: nextConf };
                              });
                            }}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                          />
                        </div>
                        <div className="space-y-1.5 flex flex-col">
                          <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono flex justify-between">
                            <span>COMMISSION AGENCY FEE (%)</span>
                            <span className="text-[9px] text-[#075E54] font-bold">Wavie Commission</span>
                          </label>
                          <input
                            type="number"
                            step="0.1"
                            value={state.adminConfig?.vtuCommissionRate || 2.5}
                            onChange={(e) => {
                              const val = parseFloat(e.target.value) || 0;
                              setState((prev) => ({
                                ...prev,
                                adminConfig: { ...prev.adminConfig, vtuCommissionRate: val }
                              }));
                              addAdminLog(`Changed system VTU Commission Rate to: ${val}%`);
                            }}
                            className="w-full bg-slate-950 border border-slate-805 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {adminActiveTab === "crypto" && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono">Cryptocurrency Broker Nodes settings</h3>
                      <p className="text-[11px] text-slate-400 mt-1 font-sans">Configure active liquidity providers and markups spreads on USDT, BTC, and ETH trading rates</p>
                    </div>

                    <div className="space-y-4 max-w-xl text-slate-200">
                      <div className="space-y-1.5 flex flex-col font-sans">
                        <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">ACTIVE LIQUIDITY BROKER NODE</label>
                        <select
                          value={state.adminConfig?.activeCryptoProvider}
                          onChange={(e) => {
                            const val = e.target.value;
                            setState((prev) => {
                              const nextConf = { ...prev.adminConfig, activeCryptoProvider: val };
                              Object.keys(nextConf.cryptoProviders).forEach((k) => {
                                nextConf.cryptoProviders[k].status = k === val ? "Active" : "Inactive";
                              });
                              addAdminLog(`Swapped active Liquidity Broker Node to: ${nextConf.cryptoProviders[val]?.name}`);
                              return { ...prev, adminConfig: nextConf };
                            });
                            triggerToast(`Swapped crypto route to ${val.toUpperCase()}`);
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 cursor-pointer font-sans"
                        >
                          <option value="quidax">Quidax Developer Portal</option>
                          <option value="binance">Binance Prime Portal</option>
                          <option value="luno">Luno Enterprise API</option>
                          <option value="coinbase">Coinbase Developer Gateway</option>
                        </select>
                      </div>

                      <div className="space-y-1.5 flex flex-col font-sans">
                        <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">BROKER SERVICE API ENDPOINT</label>
                        <input
                          type="text"
                          value={state.adminConfig?.cryptoProviders[state.adminConfig?.activeCryptoProvider]?.baseUrl || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setState((prev) => {
                              const nextConf = { ...prev.adminConfig };
                              nextConf.cryptoProviders[nextConf.activeCryptoProvider].baseUrl = val;
                              return { ...prev, adminConfig: nextConf };
                            });
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4 font-sans">
                        <div className="space-y-1.5 flex flex-col">
                          <label className="text-[10.5px] font-bold text-slate-355 uppercase tracking-wide font-mono">ACCESS AUTH KEY TOKEN</label>
                          <input
                            type="password"
                            placeholder="••••••••••••••••••••••••"
                            value={state.adminConfig?.cryptoProviders[state.adminConfig?.activeCryptoProvider]?.apiKey || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              setState((prev) => {
                                const nextConf = { ...prev.adminConfig };
                                nextConf.cryptoProviders[nextConf.activeCryptoProvider].apiKey = val;
                                return { ...prev, adminConfig: nextConf };
                              });
                            }}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                          />
                        </div>
                        <div className="space-y-1.5 flex flex-col">
                          <label className="text-[10.5px] font-bold text-slate-355 uppercase tracking-wide font-mono">TRADING MARKUP/SPREAD (%)</label>
                          <input
                            type="number"
                            step="0.1"
                            value={state.adminConfig?.cryptoMarkupPercent || 1.2}
                            onChange={(e) => {
                              const val = parseFloat(e.target.value) || 0;
                              setState((prev) => ({
                                ...prev,
                                adminConfig: { ...prev.adminConfig, cryptoMarkupPercent: val }
                              }));
                              addAdminLog(`Changed dynamic exchange parallel markup to: ${val}%`);
                            }}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {adminActiveTab === "smm" && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono">Social SMM Campaigns Manager</h3>
                      <p className="text-[11px] text-slate-400 mt-1 font-sans">Configure active social boosting suppliers and cost markup matrices used by global traffic processors</p>
                    </div>

                    <div className="space-y-4 max-w-xl text-slate-200">
                      <div className="space-y-1.5 flex flex-col font-sans">
                        <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">ACTIVE SMM SUPPLIER ENDPOINT</label>
                        <select
                          value={state.adminConfig?.activeSocialProvider}
                          onChange={(e) => {
                            const val = e.target.value;
                            setState((prev) => {
                              const nextConf = { ...prev.adminConfig, activeSocialProvider: val };
                              Object.keys(nextConf.socialProviders).forEach((k) => {
                                nextConf.socialProviders[k].status = k === val ? "Active" : "Inactive";
                              });
                              addAdminLog(`Swapped active SMM Social Booster Supplier to: ${nextConf.socialProviders[val]?.name}`);
                              return { ...prev, adminConfig: nextConf };
                            });
                            triggerToast(`Swapped SMM route to ${val.toUpperCase()}`);
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 cursor-pointer font-sans"
                        >
                          <option value="smmkings">SMMKings Global Hub</option>
                          <option value="peaksmm">PeakSMM Integrated Provider</option>
                          <option value="bulkfollowers">BulkFollowers SMM Engine</option>
                        </select>
                      </div>

                      <div className="space-y-1.5 flex flex-col font-sans">
                        <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">SUPPLIER GATEWAY API BASE URL</label>
                        <input
                          type="text"
                          value={state.adminConfig?.socialProviders[state.adminConfig?.activeSocialProvider]?.baseUrl || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setState((prev) => {
                              const nextConf = { ...prev.adminConfig };
                              nextConf.socialProviders[nextConf.activeSocialProvider].baseUrl = val;
                              return { ...prev, adminConfig: nextConf };
                            });
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4 font-sans">
                        <div className="space-y-1.5 flex flex-col font-sans">
                          <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono">SUPPLIER AUTH TOKEN</label>
                          <input
                            type="password"
                            placeholder="••••••••••••••••••••••••"
                            value={state.adminConfig?.socialProviders[state.adminConfig?.activeSocialProvider]?.apiKey || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              setState((prev) => {
                                const nextConf = { ...prev.adminConfig };
                                nextConf.socialProviders[nextConf.activeSocialProvider].apiKey = val;
                                return { ...prev, adminConfig: nextConf };
                              });
                            }}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                          />
                        </div>
                        <div className="space-y-1.5 flex flex-col font-sans">
                          <label className="text-[10.5px] font-bold text-slate-350 uppercase tracking-wide font-mono flex justify-between">
                            <span>MARKUP MULTIPLIER (COEFFICIENT)</span>
                            <span className="text-[9px] text-[#075E54] font-bold">Margin Added</span>
                          </label>
                          <input
                            type="number"
                            step="0.05"
                            value={state.adminConfig?.socialCostMultiplier || 1.25}
                            onChange={(e) => {
                              const val = parseFloat(e.target.value) || 0;
                              setState((prev) => ({
                                ...prev,
                                adminConfig: { ...prev.adminConfig, socialCostMultiplier: val }
                              }));
                              addAdminLog(`Changed SMM Margin markup multiplier coefficient to: ${val}x`);
                            }}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {adminActiveTab === "diagnostics" && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono font-semibold">Real-time Connection Ping Diagnostic Tester</h3>
                      <p className="text-[11px] text-slate-400 mt-1 font-sans">Initiate a mock dry-run TCP REST request handshake to test active credentials against carrier nodes</p>
                    </div>

                    <div className="space-y-4 max-w-xl">
                      <div className="flex flex-col md:flex-row gap-3">
                        <select
                          value={activeDiagnosticProvider}
                          onChange={(e) => setActiveDiagnosticProvider(e.target.value)}
                          className="flex-grow bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 cursor-pointer font-sans"
                        >
                          <optgroup label="Virtual Card Issuers" className="font-sans">
                            <option value="sudo">Sudo Africa (Active Option)</option>
                            <option value="bridgecard">Bridgecard Co (Inactive Option)</option>
                            <option value="mono">Mono Card Bank (Inactive Option)</option>
                            <option value="flutterwave">Flutterwave Gateway (Inactive Option)</option>
                          </optgroup>
                          <optgroup label="VTU Carrier Operators" className="font-sans">
                            <option value="clubkonnect">ClubKonnect (Active Option)</option>
                            <option value="vtupress">VTUPress Systems (Inactive Option)</option>
                            <option value="mtn_sandbox">MTN MoMo Sandbox (Inactive Option)</option>
                          </optgroup>
                          <optgroup label="Crypto Liquidity Nodes" className="font-sans">
                            <option value="quidax">Quidax Engine (Active Option)</option>
                            <option value="binance">Binance Prime (Inactive Option)</option>
                            <option value="luno">Luno Business (Inactive Option)</option>
                            <option value="coinbase">Coinbase Developer (Inactive Option)</option>
                          </optgroup>
                          <optgroup label="SMM Follower Pools" className="font-sans">
                            <option value="smmkings">SMMKings Hub (Active Option)</option>
                            <option value="peaksmm">PeakSMM Network (Inactive Option)</option>
                            <option value="bulkfollowers">BulkFollowers (Inactive Option)</option>
                          </optgroup>
                        </select>

                        <button
                          disabled={isDiagnosticRunning}
                          onClick={() => {
                            setIsDiagnosticRunning(true);
                            setDiagnosticLogs([]);
                            let logs: string[] = [];

                            const appendLog = (line: string) => {
                              logs = [...logs, `[${new Date().toLocaleTimeString()}] ${line}`];
                              setDiagnosticLogs([...logs]);
                            };

                            let step = 0;
                            const interval = setInterval(() => {
                              step++;
                              if (step === 1) {
                                appendLog(`DNS lookup resolved for provider node URL...`);
                              } else if (step === 2) {
                                appendLog(`Establishing TCP stateful secure socket (TLSv1.3 over port 443)`);
                              } else if (step === 3) {
                                appendLog(`Sending encrypted POST authorization validation payload handshake...`);
                              } else if (step === 4) {
                                const config = state.adminConfig;
                                let key = "";
                                let providerName = "";

                                if (["sudo", "bridgecard", "mono", "flutterwave"].includes(activeDiagnosticProvider)) {
                                  key = config.cardProviders[activeDiagnosticProvider]?.apiKey || "";
                                  providerName = config.cardProviders[activeDiagnosticProvider]?.name || "";
                                } else if (["clubkonnect", "vtupress", "mtn_sandbox"].includes(activeDiagnosticProvider)) {
                                  key = config.vtuProviders[activeDiagnosticProvider]?.apiKey || "";
                                  providerName = config.vtuProviders[activeDiagnosticProvider]?.name || "";
                                } else if (["quidax", "binance", "luno", "coinbase"].includes(activeDiagnosticProvider)) {
                                  key = config.cryptoProviders[activeDiagnosticProvider]?.apiKey || "";
                                  providerName = config.cryptoProviders[activeDiagnosticProvider]?.name || "";
                                } else {
                                  key = config.socialProviders[activeDiagnosticProvider]?.apiKey || "";
                                  providerName = config.socialProviders[activeDiagnosticProvider]?.name || "";
                                }

                                const isMockKey = key.includes("...") || key === "";
                                if (isMockKey) {
                                  appendLog(`⚠️ Key Validation: API Key resembles default placeholder configuration.`);
                                  appendLog(`❌ RESPONSE: HTTP 401 Unauthorized - Handshake rejected by host.`);
                                } else {
                                  appendLog(`✅ Key Validation: API Key confirmed active and verified.`);
                                  appendLog(`🎉 RESPONSE: HTTP 200 OK - Secure connection established to ${providerName}`);
                                }
                              } else if (step === 5) {
                                appendLog(`Latency: ${Math.floor(25 + Math.random() * 85)}ms. Handshake diagnostic completed.`);
                                clearInterval(interval);
                                setIsDiagnosticRunning(false);
                                addAdminLog(`Validated carrier channel ping for node: ${activeDiagnosticProvider}`);
                              }
                            }, 500);
                          }}
                          className={`px-4.5 py-2.5 rounded-lg text-xs font-bold font-mono transition-colors border select-none cursor-pointer text-white flex items-center gap-1.5 ${
                            isDiagnosticRunning 
                              ? "bg-slate-850 border-slate-800 text-slate-500 cursor-not-allowed" 
                              : "bg-amber-600 hover:bg-amber-500 border-amber-500/30"
                          }`}
                        >
                          {isDiagnosticRunning ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Pinging...
                            </>
                          ) : (
                            <>
                              <SendHorizontal className="w-3.5 h-3.5 text-amber-100" /> Test Handshake
                            </>
                          )}
                        </button>
                      </div>

                      {/* Black Terminal Console Output */}
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 shadow-inner mt-4">
                        <div className="flex items-center justify-between border-b border-slate-850 pb-2 mb-3">
                          <span className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-widest block font-medium">Core API TCP Diagnostic Output</span>
                          <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-pulse"></span>
                        </div>
                        <div className="font-mono text-xs text-amber-400 space-y-1.5 min-h-[160px] max-h-[220px] overflow-y-auto pr-1">
                          {diagnosticLogs.length === 0 ? (
                            <p className="text-slate-500 italic text-[11px] py-4 text-center">No dry-run ping trace active. Connect a carrier and click Test to inspect TLS handshakes.</p>
                          ) : (
                            diagnosticLogs.map((log, idx) => (
                              <p key={idx} className="leading-snug tracking-tight whitespace-pre-wrap">{log}</p>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {adminActiveTab === "logs" && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono">Administrative Trace Audit ledger</h3>
                      <p className="text-[11px] text-slate-400 mt-1">Audit logs representing manual settings adjustments, dry-run handshakes, or provider active selections</p>
                    </div>

                    <div className="bg-slate-950 border border-slate-800 rounded-xl max-w-2xl select-none shadow-md">
                      <header className="px-4 py-3 border-b border-slate-850 flex items-center justify-between font-mono">
                        <span className="text-[10px] text-slate-500 font-bold tracking-wider">EVENT TRACE LEDGER</span>
                        <button
                          onClick={() => {
                            setAdminActionLogs(["Logs cleared by administrative trigger."]);
                            triggerToast("Cleared system back-office logs.");
                          }}
                          className="text-[9.5px] hover:text-white text-slate-500 font-mono font-bold bg-slate-900 px-2 py-1 rounded border border-slate-800 hover:bg-slate-850 transition-colors cursor-pointer"
                        >
                          Clear Traces
                        </button>
                      </header>
                      <div className="p-4 max-h-[300px] overflow-y-auto font-mono text-[11.5px] text-slate-300 space-y-2 scrollbar-none">
                        {adminActionLogs.length === 0 ? (
                          <p className="text-xs text-slate-500 italic text-center py-4">No events logged yet.</p>
                        ) : (
                          adminActionLogs.map((lg, idx) => (
                            <div key={idx} className="flex gap-2 leading-relaxed border-b border-slate-900/40 pb-1.5">
                              <span className="text-[11px] text-amber-500 font-black shrink-0">›</span>
                              <p className="tracking-tight text-slate-400">{lg}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </main>
        ) : (
          <main className="flex-1 flex flex-col bg-[#e5ddd5] relative xl:h-full h-[600px] overflow-hidden">
            {/* WhatsApp Header Mockup */}
            <header className="bg-[#0b2b21] py-4 px-5 text-white flex items-center justify-between shadow-md z-10 shrink-0 select-none">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-inner relative font-sans text-lg shrink-0">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full absolute bottom-0 right-0 border-2 border-white"></span>
                  <div className="w-8 h-8 bg-gradient-to-br from-teal-700 to-[#128C7E] rounded-full flex items-center justify-center text-white font-extrabold text-xs">
                    {activeTab === "wallets" ? "🇳🇬" : activeTab === "cards" ? "💳" : activeTab === "vtu" ? "📱" : activeTab === "crypto" ? "🪙" : activeTab === "smm" ? "🚀" : activeTab === "ledger" ? "📁" : "🤖"}
                  </div>
                </div>
                <div>
                  <h2 className="font-bold text-sm flex items-center gap-1.5 tracking-tight animate-fade">
                    {activeTab === "wallets" ? "🇳🇬 Naira & USD Wallets" : activeTab === "cards" ? "💳 USD Virtual Cards Manager" : activeTab === "vtu" ? "📱 Airtime, Data, VTU Portal" : activeTab === "crypto" ? "🪙 Crypto Brokerage Desk" : activeTab === "smm" ? "🚀 Social Media Booster" : activeTab === "ledger" ? "📁 Compliance Audit Ledger" : "💬 Wavie AI Banking Bot"}
                    <span className="text-[7.5px] bg-emerald-400/25 text-emerald-350 font-extrabold px-1.5 py-0.5 rounded uppercase tracking-widest flex items-center gap-0.5 animate-pulse">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Active
                    </span>
                  </h2>
                  <span className="text-[9.5px] text-emerald-300/80 font-mono font-medium block mt-0.5">
                    {activeTab === "wallets" ? "Secured Instant Transfer & Balance Ledger Accounts" : activeTab === "cards" ? "Provision Enterprise Bridgecard Prepaid USD Engines" : activeTab === "vtu" ? "Lagos Network Node Carrier Airtime Dispatcher" : activeTab === "crypto" ? "Live OTC Automated Exchange Rates Swap" : activeTab === "smm" ? "Automated Bulk SMM Api Campaigns Console" : activeTab === "ledger" ? "Immutable Regulatory Logs Chain of Auth Audit" : "WavieBank Bot | Active Core Hub"}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-3.5">
                {activeTab === "dashboard" && (
                  <button
                    onClick={() => {
                      setMessages([
                        {
                          id: "m-init",
                          sender: "bot",
                          text: "🔄 Chat re-initialized. What banking transaction can I trigger for you now?",
                          timestamp: "Just now"
                        }
                      ]);
                    }}
                    className="hover:bg-emerald-950/60 p-2 rounded-lg text-emerald-250 transition-colors cursor-pointer"
                    title="Restart Chat Session"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                )}
                <div className="hidden md:flex items-center gap-1 bg-[#128C7E]/20 text-[9.5px] px-2.5 py-1 rounded-md text-emerald-300 font-semibold border border-[#128C7E]/25 select-none font-mono">
                  HTTPS SECURE Node
                </div>
              </div>
            </header>

            {/* DYNAMIC WHATSAPP CHANNEL INTERACTIVE VIEWWORKSPACE */}
            {activeTab === "dashboard" ? (
              <>
                {/* Chat message feed holding high-fidelity WhatsApp styling */}
                <div
                  className="flex-1 p-5.5 space-y-4.5 overflow-y-auto"
                  style={{
                    backgroundImage: "radial-gradient(circle at 1px 1px, rgba(11, 43, 33, 0.05) 1.2px, transparent 0)",
                    backgroundSize: "24px 24px",
                    backgroundColor: "#f4f6f4"
                  }}
                >
                  {messages.map((msg) => {
                    const isMe = msg.sender === "user";
                    return (
                      <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`${
                            isMe ? "bg-[#d9fdd3] rounded-tr-none text-slate-900" : "bg-white rounded-tl-none text-slate-800"
                          } p-3.5 rounded-2xl shadow-sm max-w-[85%] border-b border-black/5 relative transition-all duration-300 animate-slideUp`}
                        >
                          {!isMe && (
                            <div className="flex items-center gap-1.5 mb-1 text-[10px] text-[#075E54] font-bold">
                              <Bot className="w-3.5 h-3.5" />
                              <span>Wavie Chat Core</span>
                            </div>
                          )}

                          {/* Speech message styling */}
                          {msg.isAudio ? (
                            <div className="flex items-center gap-3 py-1 bg-black/5 px-2 rounded-lg">
                              <Volume2 className="w-4 h-4 text-[#075E54]" />
                              <span className="text-xs italic text-slate-800">Voice command simulated:</span>
                              <span className="text-xs font-mono font-bold text-slate-700">"{msg.text}"</span>
                            </div>
                          ) : (
                            <div className="space-y-1">{parseBoldText(msg.text)}</div>
                          )}

                          <div className="flex items-center justify-end gap-1 mt-1.5 text-[9px] text-slate-400 font-semibold select-none">
                            <span>{msg.timestamp}</span>
                            {isMe && (
                              <span>
                                {msg.status === "read" ? (
                                  <CheckCheck className="w-3.5 h-3.5 text-sky-500" />
                                ) : msg.status === "delivered" ? (
                                  <CheckCheck className="w-3.5 h-3.5 text-slate-400" />
                                ) : (
                                  <Check className="w-3.5 h-3.5 text-slate-300" />
                                )}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Simulated intermediate agent steps executing backend state functions */}
                  {currentStepProgress && (
                    <div className="flex justify-start">
                      <div className="bg-white p-4 rounded-xl rounded-tl-none shadow-md max-w-[85%] border border-slate-200">
                        <div className="flex items-center gap-2 mb-2 text-xs font-bold text-indigo-700">
                          <Sparkles className="w-3.5 h-3.5 animate-spin" />
                          <span>{currentStepProgress.message}</span>
                        </div>
                        <div className="space-y-2 pl-1">
                          {currentStepProgress.steps.map((st, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                              {st.done ? (
                                <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-[9px]">
                                  ✓
                                </div>
                              ) : (
                                <div className="w-3.5 h-3.5 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin"></div>
                              )}
                              <span className={st.done ? "line-through opacity-75 font-mono" : "font-semibold"}>
                                {st.text}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                        <div className="flex space-x-1">
                          <span className="w-1.5 h-1.5 bg-[#128C7E] rounded-full animate-bounce"></span>
                          <span className="w-1.5 h-1.5 bg-[#128C7E] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                          <span className="w-1.5 h-1.5 bg-[#128C7E] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                        </div>
                        <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Agent typing...</span>
                      </div>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                {/* Quick interactive helpers panel for easier sandbox testing */}
                <div className="bg-[#f0ece3] px-4 py-2 border-t border-black/5 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none select-none shrink-0">
                  <span className="text-[10px] font-bold text-slate-400 uppercase mr-1">💡 Ask:</span>
                  <button
                    onClick={() => handleRecommendationClick("Check my balances")}
                    className="bg-white border hover:border-[#075E54] text-slate-700 text-xs px-3 py-1.5 rounded-full shadow-sm transition-all text-ellipsis overflow-hidden"
                  >
                    📊 Show Balances
                  </button>
                  <button
                    onClick={() => handleRecommendationClick("Buy ₦5000 MTN data for +2348039281144")}
                    className="bg-white border hover:border-[#075E54] text-slate-700 text-xs px-3 py-1.5 rounded-full shadow-sm transition-all"
                  >
                    📱 Top-up ₦5,000 Data
                  </button>
                  <button
                    onClick={() => handleRecommendationClick("Create dollar virtual card $150")}
                    className="bg-white border hover:border-[#075E54] text-slate-700 text-xs px-3 py-1.5 rounded-full shadow-sm transition-all"
                  >
                    💳 Standard Card creation
                  </button>
                  <button
                    onClick={() => handleRecommendationClick("Boost my TikTok profile @cyber_tunde with 1000 followers")}
                    className="bg-white border hover:border-[#075E54] text-slate-700 text-xs px-3 py-1.5 rounded-full shadow-sm transition-all"
                  >
                    🚀 Boost Followers
                  </button>
                  <button
                    onClick={() => handleRecommendationClick("How much is USDT/NGN today?")}
                    className="bg-white border hover:border-[#075E54] text-slate-700 text-xs px-3 py-1.5 rounded-full shadow-sm transition-all"
                  >
                    🪙 Rates check
                  </button>
                </div>

                {/* Chat text input area styled like professional WhatsApp */}
                <footer className="p-3 bg-[#f0f0f0] border-t border-slate-300 flex items-center gap-2.5 z-10 shrink-0">
                  {/* Direct voice simulation helper */}
                  <button
                    onClick={triggerAudioNoteSimulation}
                    disabled={isSimulatingAudio}
                    className={`w-11 h-11 rounded-full shrink-0 flex items-center justify-center transition-colors shadow-sm cursor-pointer ${
                      isSimulatingAudio ? "bg-red-500 text-white animate-pulse" : "bg-slate-200 hover:bg-slate-300 text-slate-600"
                    }`}
                    title="Simulate Voice Command (Audio Notes)"
                  >
                    <Mic className="w-5 h-5" />
                  </button>

                  {/* Manual Verification or Document upload simulator trigger */}
                  <button
                    onClick={() => setShowKYCModal(true)}
                    className="w-11 h-11 rounded-full shrink-0 bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    title="Simulate ID KYC Upload Document"
                  >
                    <Paperclip className="w-5 h-5" />
                  </button>

                  {/* Primary input field */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage(inputValue);
                    }}
                    className="flex-1 flex gap-2"
                  >
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Type a natural banking command (e.g. Airtime, Transfer, Card)..."
                      className="flex-grow bg-white border border-slate-200 focus:border-[#075E54] focus:ring-1 focus:ring-[#075E54] outline-none rounded-full px-5 py-3 text-sm text-slate-800 placeholder-slate-400 shadow-sm"
                    />

                    <button
                      type="submit"
                      disabled={!inputValue.trim()}
                      className="w-12 h-12 rounded-full bg-[#128C7E] hover:bg-[#075E54] disabled:bg-slate-300 disabled:cursor-not-allowed text-white flex items-center justify-center shadow-md transition-transform shrink-0 cursor-pointer"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </form>
                </footer>
              </>
            ) : activeTab === "wallets" ? (
              <div className="flex-1 overflow-y-auto bg-slate-50 relative h-full">
                <WalletsVault
                  nairaWallet={state.nairaWallet}
                  dollarWallet={state.dollarWallet}
                  onDeposit={(walletType, amt) => handleDepositAmount(walletType, amt)}
                />
              </div>
            ) : activeTab === "cards" ? (
              <div className="flex-1 overflow-y-auto bg-slate-50 relative h-full">
                <PrestigeCards
                  cards={state.virtualCards}
                  onIssueClick={() => setShowCardCreator(true)}
                  onToggleFreeze={(id, currentlyFrozen) => toggleFreezeCard(id, currentlyFrozen)}
                  nairaBalance={state.nairaWallet.balance}
                />
              </div>
            ) : activeTab === "vtu" ? (
              <div className="flex-1 overflow-y-auto bg-slate-50 relative h-full">
                <TelecomRecharge
                  vtuHistory={state.vtuPurchases || []}
                  onPurchase={handlePurchaseVTU}
                  nairaBalance={state.nairaWallet.balance}
                />
              </div>
            ) : activeTab === "crypto" ? (
              <div className="flex-1 overflow-y-auto bg-slate-50 relative h-full">
                <CryptoBroker
                  cryptoWallet={state.cryptoWallet}
                  rates={rates}
                  nairaBalance={state.nairaWallet.balance}
                  onTradeCrypto={handleTradeCrypto}
                />
              </div>
            ) : activeTab === "smm" ? (
              <div className="flex-grow flex-1 overflow-y-auto bg-slate-50 relative h-full">
                <SMMBooster
                  campaigns={state.socialBoosts || []}
                  onAddCampaign={handleAddCampaignSelected}
                  nairaBalance={state.nairaWallet.balance}
                />
              </div>
            ) : activeTab === "ledger" ? (
              <div className="flex-1 overflow-y-auto bg-slate-50 relative h-full">
                <AuditLedger transactions={state.transactions} />
              </div>
            ) : null}
          </main>
        )}

        {/* ================= RIGHT PANEL: MARKET & LIVE ACTIVITIES ================= */}
        <aside className="w-full xl:w-80 bg-white border-l border-slate-200 flex flex-col p-6 shrink-0">
          {/* Live Platform Rates Exchange */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3 text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-widest">Live Rates (Lagos Parallel)</span>
              <span className="text-[9px] bg-red-100 text-red-600 px-1 py-0.5 rounded animate-pulse font-bold">
                Live
              </span>
            </div>

            <div className="space-y-2 font-mono">
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                    $
                  </span>
                  <span className="text-xs font-bold text-slate-700">USDT / NGN</span>
                </div>
                <div>
                  <span className="text-xs text-emerald-600 font-bold block text-right">
                    ₦{rates.crypto.USDT.buy.toLocaleString()}
                  </span>
                  <span className="text-[9px] text-slate-400 block text-right">
                    Sell: ₦{rates.crypto.USDT.sell.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs font-mono">
                    ₿
                  </span>
                  <span className="text-xs font-bold text-slate-700">BTC / NGN</span>
                </div>
                <div>
                  <span className="text-xs text-slate-800 font-extrabold block text-right">
                    ₦{(rates.crypto.BTC.buy / 1000000).toFixed(1)}M
                  </span>
                  <span className="text-[9px] text-slate-400 block text-right">Parallel Market</span>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                    Ξ
                  </span>
                  <span className="text-xs font-bold text-slate-700">ETH / NGN</span>
                </div>
                <div>
                  <span className="text-xs text-slate-800 font-extrabold block text-right">
                    ₦{(rates.crypto.ETH.buy / 1000000).toFixed(2)}M
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Social campaigns pipelines */}
          <div className="mb-6 flex-grow overflow-y-auto max-h-[300px] scrollbar-none">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">
              Social Boosting Campaigns
            </p>
            {state.socialBoosts.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No marketing campaigns active yet.</p>
            ) : (
              <div className="space-y-2.5">
                {state.socialBoosts.map((boost) => (
                  <div key={boost.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs">
                          {boost.platform === "instagram"
                            ? "📸"
                            : boost.platform === "tiktok"
                            ? "🎵"
                            : boost.platform === "twitter"
                            ? "🐦"
                            : "👥"}
                        </span>
                        <span className="text-xs font-bold text-slate-700 truncate max-w-[130px]">
                          {boost.handle}
                        </span>
                      </div>
                      <span
                        className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                          boost.status === "Completed" ? "bg-emerald-100 text-emerald-800" : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {boost.status}
                      </span>
                    </div>

                    <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                      <span>{boost.count} Followers target</span>
                      <span className="font-mono text-slate-700 font-semibold">{boost.progress}% completed</span>
                    </div>

                    {/* Progress representation */}
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-emerald-500 to-[#128C7E] h-1.5 rounded-full transition-all duration-1000"
                        style={{ width: `${boost.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Auditable transaction logger */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Wavie Ledger Logs</span>
              <span className="text-[11px] text-[#075E54] font-bold font-mono">
                {state.transactions.length} total
              </span>
            </div>

            {/* Ledger search field */}
            <div className="relative mb-3">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Search ledger..."
                value={txSearch}
                onChange={(e) => setTxSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 outline-none rounded-lg py-1.5 pl-8 pr-3 text-xs text-slate-700 focus:border-[#075E54]"
              />
            </div>

            <div className="space-y-2 max-h-[160px] overflow-y-auto scrollbar-none pr-0.5 select-none">
              {filteredTx.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-2 italic">No transactions found.</p>
              ) : (
                filteredTx.map((tx) => (
                  <div key={tx.id} className="flex justify-between items-center p-2 bg-slate-50 rounded-lg text-xs border border-transparent hover:border-slate-200">
                    <div className="truncate max-w-[130px]">
                      <p className="font-bold text-slate-800 leading-tight">{tx.type}</p>
                      <p className="text-[9px] text-slate-400 truncate mt-0.5">{tx.description}</p>
                    </div>
                    <div className="text-right font-mono">
                      <span className={`font-bold ${tx.amount < 0 ? "text-rose-600" : "text-emerald-600"}`}>
                        {tx.amount < 0 ? "-" : "+"}
                        {tx.currency === "NGN" ? "₦" : "$"}
                        {Math.abs(tx.amount).toLocaleString()}
                      </span>
                      <p className="text-[8px] text-slate-400">{tx.date.split(" ")[1] || "18:00"}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-auto">
            <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-150 relative">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-ping"></span>
                <span className="text-[10px] text-indigo-800 font-extrabold uppercase tracking-wider">
                  Proactive Smart Agent Alert
                </span>
              </div>
              <p className="text-[10.5px] text-indigo-950 font-normal leading-relaxed italic">
                "Your weekly IG target handle is close to completion! Want to generate a new topup target or buy USDT with excess Naira?"
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* ================= DEPOSIT DIALOG MODAL ================= */}
      {showDepositModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-scaleUp">
            <button
              onClick={() => setShowDepositModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#075E54] rounded-xl flex items-center justify-center text-white">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Fund Simulated Wallet</h3>
                <p className="text-xs text-slate-500">Inject currency to simulate core payments flow</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Select Target Wallet
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setDepositWallet("naira")}
                    className={`p-3 rounded-xl font-bold text-xs border transition-all ${
                      depositWallet === "naira"
                        ? "border-[#075E54] bg-emerald-50 text-[#075E54]"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    🇳🇬 Naira Wallet (NGN)
                  </button>
                  <button
                    onClick={() => setDepositWallet("dollar")}
                    className={`p-3 rounded-xl font-bold text-xs border transition-all ${
                      depositWallet === "dollar"
                        ? "border-[#075E54] bg-emerald-50 text-[#075E54]"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    🇺🇸 Dollar Wallet (USD)
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Deposit Amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-slate-500 font-bold font-mono">
                    {depositWallet === "naira" ? "₦" : "$"}
                  </span>
                  <input
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-3.5 pl-10 pr-4 font-mono font-bold text-slate-800 text-lg focus:border-[#075E54]"
                  />
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[10px] text-amber-800 leading-normal font-semibold">
                  This simulates receiving a direct incoming payment transfer via NIBSS/WorldRemit which resets limits and updates the agent's balance matrix.
                </p>
              </div>

              <button
                onClick={handleManualDeposit}
                className="w-full bg-[#075E54] hover:bg-[#128C7E] text-white py-3.5 rounded-xl font-bold transition-all text-sm shadow-md"
              >
                Confirm Simulated Fund
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= CARD GENERATION DIALOG ================= */}
      {showCardCreator && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-scaleUp">
            <button
              onClick={() => setShowCardCreator(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Generate Virtual USD Card</h3>
                <p className="text-xs text-slate-500">Instant international Visa / MasterCard</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-center text-xs text-indigo-900 font-bold flex justify-between">
                <span>Standard Issuance Fee:</span>
                <span className="font-mono text-[#075E54]">₦1,500</span>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Card Reference Label
                </label>
                <input
                  type="text"
                  value={newCardLabel}
                  onChange={(e) => setNewCardLabel(e.target.value)}
                  placeholder="e.g. Netflix, Ads Card"
                  className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-3 px-4 font-bold text-slate-800 text-sm focus:border-[#075E54]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Card Initial Dollar Limit ($)
                </label>
                <p className="text-[9px] text-slate-400 mb-2">Money is allocated from your dollar account balance</p>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-slate-500 font-bold font-mono">$</span>
                  <input
                    type="number"
                    value={newCardLimit}
                    onChange={(e) => setNewCardLimit(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-3 pl-10 pr-4 font-mono font-bold text-slate-800 text-sm focus:border-[#075E54]"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-100 rounded-xl text-[10px] text-slate-500 leading-normal font-medium">
                Once confirmed, the mock infrastructure will assign a generated 16-digit card, CVV, expiry, and subtract the issuance fee from your Naira balance.
              </div>

              <button
                onClick={handleManualCreateCard}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold transition-all text-sm shadow-md"
              >
                Assemble & Issue Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= KYC ID DOCUMENT UPLOAD DIALOG ================= */}
      {showKYCModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-scaleUp">
            <button
              onClick={() => setShowKYCModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#075E54] rounded-xl flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Central Compliance KYC Portal</h3>
                <p className="text-xs text-slate-500">Nigeria BVN & NIN verification standards</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Document Standard
                </label>
                <select
                  value={kycDocType}
                  onChange={(e) => setKycDocType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-3 px-4 font-bold text-slate-800 text-sm focus:border-[#075E54]"
                >
                  <option value="BVN">NIBSS Bank Verification Number (BVN)</option>
                  <option value="NIN">National Identity Number (NIN Slip)</option>
                  <option value="DL">Nigeria Driver's License</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Enter BVN Code (11 digits)
                </label>
                <input
                  type="text"
                  maxLength={11}
                  value={kycBvn}
                  onChange={(e) => setKycBvn(e.target.value)}
                  placeholder="e.g. 22295840291"
                  className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-3 px-4 font-mono font-bold text-slate-850 text-sm focus:border-[#075E54]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Enter NIN Code (11 digits)
                </label>
                <input
                  type="text"
                  maxLength={11}
                  value={kycNin}
                  onChange={(e) => setKycNin(e.target.value)}
                  placeholder="e.g. 50493821049"
                  className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-3 px-4 font-mono font-bold text-slate-850 text-sm focus:border-[#075E54]"
                />
              </div>

              {/* Drag-and-drop placeholder */}
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center hover:border-[#075E54] hover:bg-emerald-50/50 cursor-pointer transition-colors relative">
                <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-700">Simulate Document Drop</p>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  Click here to attach PNG ID copy
                </span>
              </div>

              <div className="p-3 bg-slate-100 rounded-xl text-[10px] text-slate-500 leading-relaxed font-semibold">
                Wavie compliance engine will automatically evaluate BVN registration matches and upgrade customer state dynamically.
              </div>

              <button
                onClick={handleManualKYC}
                className="w-full bg-[#075E54] hover:bg-[#128C7E] text-white py-3.5 rounded-xl font-bold transition-all text-sm shadow-md"
              >
                Perform Nigeria Compliance Match
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
