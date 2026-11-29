import Script from "next/script";

// Current chatbot address. It's a temporary Cloudflare Tunnel address: it changes whenever the tunnel restarts,
// so update it here (or set NEXT_PUBLIC_CHAT_WIDGET_SRC) and redeploy. Copy the new code from the bot's
// "Website widget" settings.
const DEFAULT_SRC = "https://another-titanium-nvidia-gate.trycloudflare.com/api/widget.js";
const DEFAULT_BOT = "b_JThbSVCK8rnk98Y_";

/**
 * techiitfly's own AI chat assistant (the chatbot we build), as a bubble on every page.
 *
 * Can be overridden at build time (e.g. in .env.local or the hosting provider's environment settings):
 *   NEXT_PUBLIC_CHAT_WIDGET_SRC  the widget script address, e.g. https://chat.techiitfly.com/api/widget.js
 *   NEXT_PUBLIC_CHAT_BOT_ID      the bot's public id from its "Website widget" settings
 *
 * The bubble sits higher on phones so it doesn't cover the mobile sticky bar.
 */
export default function ChatWidget() {
  const src = process.env.NEXT_PUBLIC_CHAT_WIDGET_SRC || DEFAULT_SRC;
  const bot = process.env.NEXT_PUBLIC_CHAT_BOT_ID || DEFAULT_BOT;
  return <Script src={src} data-bot={bot} data-mobile-bottom="88" strategy="lazyOnload" />;
}
