export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  kycLevel: 1 | 2 | 3; // 1 = Basic/Unverified, 2 = Verified ID, 3 = High Limit (BVN Verified)
  bvn?: string;
  nin?: string;
  profilePic?: string;
}

export interface NairaWallet {
  balance: number;
  accountNumber: string;
  bankName: string;
}

export interface DollarWallet {
  balance: number;
  routingNumber: string;
  bankPartner: string;
}

export interface VirtualCard {
  id: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  label: string;
  limit: number;
  balance: number;
  spent: number;
  frozen: boolean;
  brand: "visa" | "mastercard";
}

export interface CryptoWallet {
  USDT: number;
  BTC: number;
  ETH: number;
}

export interface Transaction {
  id: string;
  type: string;
  description: string;
  amount: number;
  currency: "NGN" | "USD" | "USDT" | "BTC" | "ETH";
  date: string;
  status: "Completed" | "Pending" | "Failed";
}

export interface SocialBoost {
  id: string;
  platform: "instagram" | "tiktok" | "twitter" | "facebook";
  handle: string;
  count: number;
  cost: number;
  progress: number; // e.g. 15% complete, 100% complete
  status: "Active" | "Completed";
  date: string;
}

export interface VTUPurchase {
  id: string;
  phone: string;
  provider: "MTN" | "Airtel" | "Glo" | "9mobile";
  service: "airtime" | "data";
  amount: number;
  details: string;
  date: string;
}

export interface WavieState {
  user: UserProfile;
  nairaWallet: NairaWallet;
  dollarWallet: DollarWallet;
  virtualCards: VirtualCard[];
  cryptoWallet: CryptoWallet;
  transactions: Transaction[];
  socialBoosts: SocialBoost[];
  vtuPurchases: VTUPurchase[];
  adminConfig?: any;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  status?: "sent" | "delivered" | "read";
  voiceDuration?: string; // If this represents a voice note
  isAudio?: boolean;
}

export interface BankingAction {
  type:
    | "CREATE_ACCOUNT"
    | "UPDATE_KYC"
    | "DEPOSIT"
    | "TRANSFER"
    | "CREATE_CARD"
    | "FREEZE_CARD"
    | "BUY_CRYPTO"
    | "SELL_CRYPTO"
    | "BUY_VTU"
    | "SM_BOOST"
    | "ERROR";
  params: any;
}

export interface ChatResponse {
  reply: string;
  actions: BankingAction[];
}
