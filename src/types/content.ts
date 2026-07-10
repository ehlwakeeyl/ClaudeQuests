/**
 * Shared content types for the storytelling site.
 * All copy and media direction live in /src/content/*.json so the
 * narrative can be edited without touching component code.
 */

export type MediaAspect = "16/9" | "4/5" | "1/1" | "9/16" | "3/2" | "21/9";

/** A placeholder visual whose real asset will later be generated from `prompt`. */
export interface MediaPrompt {
  id: string;
  category:
    | "drone"
    | "portrait"
    | "market"
    | "school"
    | "hospital"
    | "women-entrepreneurs"
    | "youth"
    | "roads"
    | "mosque"
    | "architecture"
    | "nature"
    | "mountains"
    | "rain"
    | "sunrise"
    | "gathering"
    | "children-learning"
    | "healthcare"
    | "agriculture"
    | "business"
    | "volunteers"
    | "leader";
  /** Human-readable alt text for accessibility — always shown, never the prompt. */
  alt: string;
  /** Full AI generation prompt, embedded as metadata for later asset production. */
  prompt: string;
  aspect: MediaAspect;
  /** Dominant tone used for the placeholder gradient. */
  tone?: "dawn" | "earth" | "forest" | "dusk" | "night" | "sand";
}

export interface Chapter {
  id: string;
  number: string;
  title: string;
  kicker: string;
}

export interface TimelineMilestone {
  id: string;
  year: string;
  title: string;
  body: string;
  mediaId: string;
}

export interface District {
  id: string;
  name: string;
  x: number;
  y: number;
  population: string;
  headline: string;
  detail: string;
  mediaId: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  body: string;
  mediaId: string;
}

export interface CommunityStory {
  id: string;
  name: string;
  role: string;
  quote: string;
  body: string;
  mediaId: string;
}

export interface ImagineLine {
  id: string;
  lead: string;
  emphasis: string;
  mediaId: string;
}

export interface LetterContent {
  salutation: string;
  paragraphs: string[];
  signOff: string;
  signature: string;
}
