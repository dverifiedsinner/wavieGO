import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client to prevent crash if key is missing on startup
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Simulated active conversion rates
const SYSTEM_RATES = {
  crypto: {
    USDT: { buy: 1490, sell: 1475 },
    BTC: { buy: 98000000, sell: 96500000 },
    ETH: { buy: 5250000, sell: 5100000 },
  },
  boosting: {
    instagram: { pricePer100: 500, label: "Instagram Followers" },
    tiktok: { pricePer100: 400, label: "TikTok Followers" },
    twitter: { pricePer100: 600, label: "Twitter/X Followers" },
    facebook: { pricePer100: 350, label: "Facebook Page Likes" },
  },
  vtu: {
    MTN: { g1: 300, g2: 500, g5: 1200 },
    Airtel: { g1: 280, g2: 480, g5: 1150 },
    Glo: { g1: 250, g2: 450, g5: 1000 },
    Mobile9: { g1: 240, g2: 420, g5: 950 },
  },
};

// API Route for Rates
app.get("/api/rates", (req, res) => {
  res.json({ status: "success", rates: SYSTEM_RATES });
});

// Full-agent banking route
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, state } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const ai = getGeminiClient();

    // Pull active configurations from the Admin config, if set by the frontend dashboard.
    const adminConfig = state?.adminConfig || {};
    const actCard = adminConfig.activeCardProvider || "sudo";
    const cardProviderName = adminConfig.cardProviders?.[actCard]?.name || "Sudo Africa Card API (Partner)";
    const cardProviderUrl = adminConfig.cardProviders?.[actCard]?.baseUrl || "https://api.sudo.cards/v1";

    const actVtu = adminConfig.activeVtuProvider || "clubkonnect";
    const vtuProviderName = adminConfig.vtuProviders?.[actVtu]?.name || "ClubKonnect Premium API";
    const vtuProviderUrl = adminConfig.vtuProviders?.[actVtu]?.baseUrl || "https://www.clubkonnect.com/api";

    const actCrypto = adminConfig.activeCryptoProvider || "quidax";
    const cryptoProviderName = adminConfig.cryptoProviders?.[actCrypto]?.name || "Quidax Developer Portal";
    const cryptoProviderUrl = adminConfig.cryptoProviders?.[actCrypto]?.baseUrl || "https://api.quidax.com/v1";

    const actSocial = adminConfig.activeSocialProvider || "smmkings";
    const socialProviderName = adminConfig.socialProviders?.[actSocial]?.name || "SMMKings Global Hub";
    const socialProviderUrl = adminConfig.socialProviders?.[actSocial]?.baseUrl || "https://smmkings.com/api/v2";

    const liveModeStatus = adminConfig.liveMode ? "LIVE PRODUCTION GATEWAY" : "SANDBOX SIMULATION (MOCK)";

    // Prepare system model logic
    const systemPrompt = `You are Wavie, the elite AI Agent banking assistant for WavieBank (WhatsApp Banking Platform).
WavieBank operates in Nigeria (Lagos scale-out) providing dollar & naira wallets, virtual cards, bill/VTU payments, automated crypto trading, and social media follower boosting.
You are interacting with the customer via standard WhatsApp chat. Your tone should be friendly, alert, helpful, very professional, and optionally lightened with occasional Nigerian Pidgin terms if relevant to the request. Keep responses compact, readable, and highly intuitive for a chat screen with clear line breaks.

ACTIVE API CARRIERS CONFIGURED IN ADMINISTRATIVE BACK-OFFICE:
- Virtual Card Issuer API Provider: ${cardProviderName} (Endpoint: ${cardProviderUrl})
- VTU Core Airtime/Data Provider API: ${vtuProviderName} (Endpoint: ${vtuProviderUrl})
- Cryptocurrency Exchange API Connection: ${cryptoProviderName} (Endpoint: ${cryptoProviderUrl})
- Social Media SMM Campaign API Provider: ${socialProviderName} (Endpoint: ${socialProviderUrl})
- Operational Mode: [${liveModeStatus}]

When carrying out or discussing these services, you may refer to these active carriers (e.g., "We are processing your instant card over ${cardProviderName}...", "Selling your crypto via our connected ${cryptoProviderName} nodes...") to show extreme integration and administrative awareness.

IMPORTANT context for this current user session:
User Name: ${state?.user?.name || "Customer"}
KYC Level: ${state?.user?.kycLevel || "Tier 1 - Unverified (Please prompt BVN/NIN as document upload)"}
Naira Balance: ₦${state?.nairaWallet?.balance || 0}
Dollar Balance: $${state?.dollarWallet?.balance || 0}
Cards Active: ${JSON.stringify(state?.virtualCards || [])}
Crypto Portfolio: ${JSON.stringify(state?.cryptoWallet || {})}

Guidelines for services:
1. ACCOUNT ONBOARDING:
   - If user asks to sign up, ask for full name, email, and BVN/NIN.
   - If user uploads a regulatory ID/document, simulate approving KYC to "Tier 2 - Verified" or "Tier 3" and creating both Naira and Dollar wallets.
2. BALANCE & ACCOUNT ENQUIRIES:
   - "Show balance" or similar should summarize both Dollar and Naira wallets.
3. TRANSFERS:
   - If sending money, expect details (bank name, account number or username, and amount).
   - Local payouts are Naira. International payouts are USD.
   - Prevent transfer if user balance is insufficient!
4. VIRTUAL CARD CREATION:
   - Card limit needs user specification, Naira or USD.
   - Virtual USD Cards can be generated. Cost ₦1,500 issue fee ($3, or subtracted from balance).
   - User must confirm limit. Once ready, issue a virtual card. This is routed via our assigned carrier: ${cardProviderName}.
5. DEPOSIT / FUND WALLET:
   - Provide user with custom simulated WavieBank account number or deposit payment link.
6. DIGITAL SERVICES (VTU & BILLS):
   - VTU includes airtime & internet data for MTN, Airtel, Glo, 9mobile.
   - Operated via active provider: ${vtuProviderName}.
7. CRYPTO TRADING:
   - Buy or sell USDT, BTC, ETH. Refer to the real-time conversion rates:
     * USDT: Buy @ ${SYSTEM_RATES.crypto.USDT.buy} Naira, Sell @ ${SYSTEM_RATES.crypto.USDT.sell} Naira
     * BTC: Buy @ ${SYSTEM_RATES.crypto.BTC.buy} Naira, Sell @ ${SYSTEM_RATES.crypto.BTC.sell} Naira
     * ETH: Buy @ ${SYSTEM_RATES.crypto.ETH.buy} Naira, Sell @ ${SYSTEM_RATES.crypto.ETH.sell} Naira
   - Powered by selected carrier broker node: ${cryptoProviderName}.
8. SOCIAL MEDIA BOOSTING:
   - Boost Instagram, Facebook, TikTok, or Twitter/X followers/likes.
   - Driven by API pipeline: ${socialProviderName}.
   - Price tiers: Instagram (₦500 per 100), TikTok (₦400 per 100), Twitter (₦600 per 100).
   - Ask for target social media handle/link and amount of followers.
9. JOINT/AGENTIC MULTI-STEP FLOWS:
   - If user asks for: "Buy ₦2000 mtn data and boost my IG handle @superstar with 500 followers"
   - You can parse BOTH requests in one single message response. Explicitly state you are handling BOTH actions chain-by-chain.

You MUST respond in JSON format matching this schema:
{
  "reply": "Your chat response in natural English/Pidgin. Formatting with newlines and bullet points is highly encouraged! No markdown blocks except bold tags.",
  "actions": [
    {
      "type": "CREATE_ACCOUNT | UPDATE_KYC | DEPOSIT | TRANSFER | CREATE_CARD | FREEZE_CARD | BUY_CRYPTO | SELL_CRYPTO | BUY_VTU | SM_BOOST | ERROR",
      "params": { ... }
    }
  ]
}

Action Type Specifications:
- UPDATE_KYC: params: { kycLevel: 2 | 3, name?: string, bvn?: string, docType?: string }
- DEPOSIT: params: { amount: number, wallet: "naira" | "dollar" }
- TRANSFER: params: { amount: number, wallet: "naira" | "dollar", recipient: string, bank?: string }
- CREATE_CARD: params: { limit: number, cardholder: string, label: string }
- FREEZE_CARD: params: { cardId: string, frozen: boolean }
- BUY_CRYPTO: params: { coin: "USDT" | "BTC" | "ETH", amountFiat: number, amountCoin: number }
- SELL_CRYPTO: params: { coin: "USDT" | "BTC" | "ETH", amountCoin: number, amountFiat: number }
- BUY_VTU: params: { provider: "MTN" | "Airtel" | "Glo" | "9mobile", service: "airtime" | "data", amount: number, phone: string, dataPlan?: string }
- SM_BOOST: params: { platform: "instagram" | "tiktok" | "twitter" | "facebook", handle: string, count: number, cost: number }

Strict Rule: Match user requests carefully. If information is missing or the balance is insufficient, return an error action [{ type: "ERROR", params: { reason: "details feedback" } }] AND write the helpful response in "reply" explaining what is needed.
If no direct monetary action is being finalized yet (still chatting or asking questions), send an empty actions array \`[]\`.`;

    const chatHistory = history.map((h: any) => {
      return {
        role: h.sender === "user" ? "user" : "model",
        parts: [{ text: h.text }],
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: systemPrompt }] },
        ...chatHistory,
        { role: "user", parts: [{ text: message }] },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["reply", "actions"],
          properties: {
            reply: {
              type: Type.STRING,
              description: "Chat reply returned to user on WhatsApp simulator",
            },
            actions: {
              type: Type.ARRAY,
              description: "Extracted transactional back-office updates to perform on account engine state",
              items: {
                type: Type.OBJECT,
                required: ["type"],
                properties: {
                  type: {
                    type: Type.STRING,
                    description: "The execution action type",
                  },
                  params: {
                    type: Type.OBJECT,
                    description: "Action execution properties",
                  },
                },
              },
            },
          },
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Gemini Platform Error:", error);
    res.status(500).json({
      reply: "Ah, network error from my end! Could not process transaction safely. Please try again soon.",
      actions: [{ type: "ERROR", params: { reason: error.message || "Unknown API server fallback" } }],
    });
  }
});

// Configure Vite integration for SPA fallback/Development or Static Assets in Production
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // In Express v4, wildcard is app.get('*', ...)
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Waviebank Server] running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Server boot exception:", err);
});
