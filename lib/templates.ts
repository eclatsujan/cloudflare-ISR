import type { ComponentType } from "react";
import { PostTemplateDefault } from "@/app/templates/PostTemplateDefault";
import { PostTemplateCard } from "@/app/templates/PostTemplateCard";
import { PostTemplateMinimal } from "@/app/templates/PostTemplateMinimal";
import { PostsListTemplateDefault } from "@/app/templates/PostsListTemplateDefault";
import { PostsListTemplateCard } from "@/app/templates/PostsListTemplateCard";
import { PostsListTemplateMinimal } from "@/app/templates/PostsListTemplateMinimal";
import type { PostTemplateProps, PostsListTemplateProps } from "@/app/templates/types";

export const TEMPLATE_IDS = ["default", "card", "minimal"] as const;
export type TemplateId = (typeof TEMPLATE_IDS)[number];

export type TemplateConfig = {
  templateId: TemplateId;
  updatedAt: string; // ISO date string
};

export const templateComponents: Record<TemplateId, ComponentType<PostTemplateProps>> = {
  default: PostTemplateDefault,
  card: PostTemplateCard,
  minimal: PostTemplateMinimal,
};

export const listTemplateComponents: Record<TemplateId, ComponentType<PostsListTemplateProps>> = {
  default: PostsListTemplateDefault,
  card: PostsListTemplateCard,
  minimal: PostsListTemplateMinimal,
};

export function getTemplateComponent(id: TemplateId) {
  return templateComponents[id] ?? templateComponents.default;
}

export function getListTemplateComponent(id: TemplateId) {
  return listTemplateComponents[id] ?? listTemplateComponents.default;
}

/** Server-side: get active template from env (same source as API). */
export function getActiveTemplate(): TemplateConfig {
  const id = process.env.TEMPLATE_ID ?? "default";
  const templateId = TEMPLATE_IDS.includes(id as TemplateId) ? (id as TemplateId) : "default";
  const updatedAt = process.env.TEMPLATE_UPDATED_AT ?? new Date().toISOString();
  return { templateId, updatedAt };
}
