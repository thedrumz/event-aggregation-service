import { ExternalEvent } from '@modules/events/application/ingest-events/external-event.js';
import { isNil } from '@shared/utils/type-checkers.js';
import { Nullable } from '@shared/utils/nullable.js';
import { Logger } from '@shared/infrastructure/logger/logger.js';
import { PROVIDER_NAME } from './catalog-events-provider.js';

export interface CatalogEventDTO {
  planList: {
    output: {
      base_plan: CatalogBasePlanDTO | CatalogBasePlanDTO[];
    };
  };
}

export interface CatalogBasePlanDTO {
  base_plan_id: string;
  sell_mode: string;
  title: string;
  plan: CatalogPlanDTO | CatalogPlanDTO[];
}

export interface CatalogPlanDTO {
  plan_id: string;
  plan_start_date: string;
  plan_end_date?: string;
  sell_from?: string;
  sell_to?: string;
  sold_out?: string;
  zone: CatalogZoneDTO | CatalogZoneDTO[];
}

export interface CatalogZoneDTO {
  zone_id: string;
  capacity: string;
  price: string;
  name: string;
  numbered: string;
}

export function fromDTO(dto: CatalogEventDTO, logger: Logger): ExternalEvent[] {
  const basePlans = toArray(dto.planList?.output?.base_plan);

  return basePlans.flatMap((basePlan) => mapBasePlanToEvents(basePlan, logger));
}

function toArray<T>(value: T | T[] | undefined): T[] {
  if (isNil(value)) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
}

function mapBasePlanToEvents(
  basePlan: CatalogBasePlanDTO,
  logger: Logger
): ExternalEvent[] {
  if (!isSellModeOnline(basePlan)) {
    logger.warn(
      'Catalog event mapper: Skipping base plan (sell_mode != online)',
      {
        provider: PROVIDER_NAME,
        basePlanId: basePlan.base_plan_id,
        title: basePlan.title,
        sellMode: basePlan.sell_mode
      }
    );

    return [];
  }

  const plans = toArray(basePlan.plan);

  return plans
    .filter(isValidPlan)
    .map((plan) => mapPlanToExternalEvent(basePlan, plan));
}

function isSellModeOnline(basePlan: CatalogBasePlanDTO): boolean {
  return basePlan.sell_mode === 'online';
}

function isValidPlan(plan: CatalogPlanDTO): boolean {
  return !!plan.plan_id && !!plan.plan_start_date;
}

function mapPlanToExternalEvent(
  basePlan: CatalogBasePlanDTO,
  plan: CatalogPlanDTO
): ExternalEvent {
  const zones = toArray(plan.zone);
  const prices = extractPrices(zones);
  const priceRange = buildPriceRange(prices);

  return {
    externalId: `${basePlan.base_plan_id}_${plan.plan_id}`,
    provider: PROVIDER_NAME,
    title: basePlan.title,
    startAt: new Date(plan.plan_start_date),
    endAt: isNil(plan.plan_end_date) ? null : new Date(plan.plan_end_date),
    price: priceRange
  };
}

function extractPrices(zones: CatalogZoneDTO[]): number[] {
  return zones
    .map((zone) => Number(zone.price))
    .filter((price) => !Number.isNaN(price));
}

function buildPriceRange(prices: number[]): {
  min: Nullable<number>;
  max: Nullable<number>;
} {
  if (!prices.length) {
    return { min: null, max: null };
  }

  return {
    min: Math.min(...prices),
    max: Math.max(...prices)
  };
}
