// /demo copy. The console reuses the homepage console (content/home.ts) with
// a fourth sample agent and a line per agent on what to try saying.
// Latency figures come from home.console.meters and are marked TODO confirm there.

import { home, type ConsoleAgent } from "./home";

export type CallStage = {
  /** Matches a home.console.meters layer: STT, LLM or TTS. */
  layer: string;
  name: string;
  title: string;
  body: string;
};

const agents = [
  { id: "clinic", name: "Clinic", task: "Book & move", persona: "Maya", prompt: "“Can I move my Thursday appointment to next week?”" },
  { id: "collections", name: "Collections", task: "Payment plans", persona: "Theo", prompt: "“I can’t pay the full balance this month.”" },
  { id: "support", name: "Support", task: "Orders & returns", persona: "Priya", prompt: "“My order arrived damaged. Can I send it back?”" },
  { id: "sales", name: "Sales", task: "Qualify & book", persona: "Sam", prompt: "“What would this cost at 20,000 minutes a month?”" },
];

export const demo = {
  description:
    "Talk to a sample Opsode voice agent in your browser and watch speech-to-text, the language model and text-to-speech respond, layer by layer.",

  header: {
    badge: "Live demo · sample agents",
    title: { lead: "Talk to a", accent: "live agent." },
    subline:
      "Pick a sample agent, tap the mic and talk the way a caller would. The meters show how long each layer of the call takes to answer.",
  },

  console: {
    tryLabel: "Try saying",
    // The mic is a placeholder until the browser agent is wired.
    // TODO: point talkHref at the live browser call once it exists.
    talkHref: "/early-access/",
    agents: agents.map(({ persona, ...agent }) => ({
      ...agent,
      talkLabel: `Tap to talk to ${persona}`,
    })) satisfies ConsoleAgent[],
  },

  call: {
    title: "What happens on the call",
    lead: "Every reply makes the same trip through three of your providers. The console meters time each one.",
    chainLabel: "The three layers a reply passes through, in order",
    stages: [
      {
        layer: "STT",
        name: "Speech-to-text",
        title: "It hears you",
        body: "Your speech-to-text provider turns the caller’s audio into text as they talk, and marks the moment they finish.",
      },
      {
        layer: "LLM",
        name: "Language model",
        title: "It decides the reply",
        body: "Your model reads the transcript, the agent’s instructions and its tools, then writes what to say. Tool calls, like booking a slot, happen here.",
      },
      {
        layer: "TTS",
        name: "Text-to-speech",
        title: "It answers out loud",
        body: "Your voice provider turns the reply into speech and plays it down the line in the agent’s voice.",
      },
    ] satisfies CallStage[],
    meters: home.console.meters,
    unit: home.console.unit,
    total: {
      label: "Round trip",
      body: "From the end of your sentence to the agent’s first word.",
    },
    fallback: "If a layer is slow or fails, the call moves to that layer’s fallback provider mid-conversation.",
  },
};
