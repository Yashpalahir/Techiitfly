import Script from "next/script";

/**
 * techiitfly's own AI chat assistant (the chatbot we build), as a bubble on every page.
 *
 * Set at build time (e.g. in .env.local or the hosting provider's environment settings):
 *   NEXT_PUBLIC_CHAT_WIDGET_SRC  the widget script address, e.g. https://chat.techiitfly.com/api/widget.js
 *   NEXT_PUBLIC_CHAT_BOT_ID      the bot's public id from its "Website widget" settings, e.g. b_JThbSVCK8rnk98Y_
 * When either is missing, nothing is added, so the site builds and works exactly as before.
 *
 * The bubble sits higher on phones so it doesn't cover the mobile sticky bar.
 */
export default function ChatWidget() {
  const src = process.env.NEXT_PUBLIC_CHAT_WIDGET_SRC;
  const bot = process.env.NEXT_PUBLIC_CHAT_BOT_ID;
  if (!src || !bot) return null;
  return <Script src={src} data-bot={bot} data-mobile-bottom="88" strategy="lazyOnload" />;
}
