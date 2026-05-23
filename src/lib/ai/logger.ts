import { prisma } from "../prisma";
import type { ChatResponse, FeatureScope } from "./types";

export interface UsageInput {
  userId: string;
  feature: FeatureScope | string;
  agentId?: string | null;
  response: ChatResponse;
  // ~ USD por 1k tokens. Aproximações; ajuste conforme contrato real.
  costPer1kInput?: number;
  costPer1kOutput?: number;
}

export async function logUsage(input: UsageInput) {
  const inCost = ((input.costPer1kInput ?? 0.5) * input.response.inputTokens) / 1000;
  const outCost = ((input.costPer1kOutput ?? 1.5) * input.response.outputTokens) / 1000;
  const costCents = Math.round((inCost + outCost) * 100);
  await prisma.usageLog.create({
    data: {
      userId: input.userId,
      feature: input.feature,
      agentId: input.agentId ?? null,
      model: input.response.model,
      inputTokens: input.response.inputTokens,
      outputTokens: input.response.outputTokens,
      costCents,
    },
  });
}

export async function audit(
  userId: string | null,
  action: string,
  resource: string,
  metadata?: Record<string, unknown>,
) {
  await prisma.auditLog.create({
    data: {
      userId,
      action,
      resource,
      metadata: metadata ? (metadata as object) : undefined,
    },
  });
}
