---
title: "What Is a Token in AI? And Why an AI Model Has Never Read Your Website"
metaTitle: "What Is a Token in AI? AI Models Explained Simply (Day 2)"
description: "What is a token in AI, what is an AI model (LLM), and what is a knowledge cutoff? A plain-English guide for business owners, and why an AI chatbot for business must answer from your own data."
date: "2026-11-30"
updated: "2026-11-30"
displayUpdated: "November 2026"
slug: "what-is-an-ai-model-tokens-explained"
category: "AI & Chatbots"
cover: "/blog/ai-chatbot-day-2.png"
coverAlt: "What is a token in AI? Day 2 of 45: an AI model has never read your website."
author: "Aditya Chavhan"
authorRole: "Co-founder, techiitfly"
faqs:
  - q: "What is a token in AI?"
    a: "A token is a small piece of text that an AI model reads and writes. A short word is usually one token and a long word may be two or three. In English, 100 tokens is roughly 75 words. AI models are priced by tokens, and more tokens take longer to read."
  - q: "What is an AI model?"
    a: "An AI model, such as a large language model (LLM), is a program trained on huge amounts of text to predict the next token. It keeps patterns from what it read, not copies of pages, so it writes fluently but doesn't know facts it was never given."
  - q: "What is a knowledge cutoff in AI?"
    a: "It's the date a model's training data ends. After it, the model learns nothing new on its own, so it doesn't know your latest prices, offers or policies unless they are given to it."
  - q: "Does ChatGPT know about my business or read my website?"
    a: "Usually not. A model doesn't visit your website or search Google by itself; it answers from memory. A reliable AI chatbot for business finds your own information and gives it to the model at the moment a customer asks. This is called retrieval-augmented generation (RAG)."
  - q: "Can techiitfly build an AI chatbot for my business?"
    a: "Yes, that's what we're building, in public over 45 days: an AI chatbot that answers your customers from your own documents, Google Sheets and website. Message us on WhatsApp to get early access."
---

**A token is the small piece of text an AI model reads and writes, roughly three quarters of a word.** Tokens decide how much an AI chatbot costs and how fast it answers. But the bigger surprise for most business owners is this: the AI model behind a chatbot has never read your website. Not once.

In [Day 1](/blog/ai-chatbot-day-1-how-chatbots-work) I explained that a chatbot is autocomplete on a very large scale. Today, Day 2 of building our own **AI chatbot for business** in public, I'll answer three questions in plain English: what is an AI model, what is a token in AI, and why a chatbot needs your own data to answer about your business.

## What is an AI model (LLM)?

An AI model, usually called an **LLM (large language model)**, is a program that learned language by reading a huge amount of text: books, articles, public websites and code. Training is one simple game repeated billions of times: guess the next token, check the real one, adjust a little.

The model doesn't keep those pages. It keeps **patterns**: which words follow which, how a polite reply sounds, what usually comes after "Our opening hours are". That's why it writes so well, and why it can't quote your price list. It never stored it.

## What is a token in AI?

AI models don't read words the way we do. They read **tokens**:

- "the" = 1 token
- "appointment" = 2 or 3 tokens
- **100 tokens ≈ 75 English words**

Tokens matter to a business for two reasons:

1. **Cost.** AI providers charge per token, for the question you send and the answer you get back.
2. **Speed.** The model must read every token before it answers. In our tests this week, a small AI model running on a laptop took **7 to 30 seconds** just to read a question plus a few pages of business information (about 3,000 tokens). A hosted model like Gemini started answering in **about 1 second**.

This is why, when we build an AI chatbot, we send the model only the few pieces of information it needs, not your whole website.

## What is a knowledge cutoff?

Every model stops learning on a fixed date, its **knowledge cutoff**. Your new menu, this month's offer, the price you changed yesterday: the model has never seen them.

And here's the part most people miss: **an AI model doesn't look things up by itself.** It doesn't visit your website or search Google when a customer asks a question. It answers from memory, and if the answer isn't there, it still answers. That's how chatbots end up confidently wrong.

## How an AI chatbot for business should work: RAG

The fix has a name: **retrieval-augmented generation (RAG)**. Instead of trusting the model's memory, the chatbot:

1. keeps the business's own information: documents, spreadsheets, Google Sheets and website;
2. finds the few pieces that match each customer question;
3. hands them to the model with the question, so the answer comes from your data.

That's how our chatbot works in our MVP. We also keep the model swappable: OpenAI, Claude, Gemini, or a free local model for testing. Models improve every few months, and your business shouldn't be locked into one.

## One question to ask before you buy a chatbot

Whether you're comparing a **chatbot for your website** or talking to an **AI chatbot development company**, ask: **"Where do its answers about my business come from?"** A good answer is "from your own documents and website, updated when they change". A risky answer is "the AI just knows".

What's one thing you assumed AI already knew about your business? Tell me, I read every message.

[Button: Ask me on WhatsApp]

*Tomorrow, Day 3: why AI chatbots hallucinate, and why a confident wrong answer is the most dangerous one.*
