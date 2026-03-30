import { mock } from 'jest-mock-extended';
import { Logger } from '@shared/infrastructure/logger/logger.js';
import {
  fromDTO,
  CatalogEventDTO
} from '@modules/events/infrastructure/providers/catalog/catalog-event-mapper.js';

describe('catalog event mapper', () => {
  let logger: Logger;

  beforeEach(() => {
    logger = mock<Logger>();
  });

  describe('fromDTO', () => {
    it('creates one event per plan', () => {
      const dto: CatalogEventDTO = {
        planList: {
          output: {
            base_plan: {
              base_plan_id: '1',
              sell_mode: 'online',
              title: 'Test Event',
              plan: [
                {
                  plan_id: 'p1',
                  plan_start_date: '2024-01-01T10:00:00',
                  zone: {
                    zone_id: 'z1',
                    capacity: '10',
                    price: '20',
                    name: 'A',
                    numbered: 'true'
                  }
                },
                {
                  plan_id: 'p2',
                  plan_start_date: '2024-01-01T10:00:00',
                  zone: {
                    zone_id: 'z1',
                    capacity: '10',
                    price: '20',
                    name: 'A',
                    numbered: 'true'
                  }
                }
              ]
            }
          }
        }
      };

      const result = fromDTO(dto, logger);

      expect(result).toHaveLength(2);
      expect(result[0].externalId).toBe('1_p1');
      expect(result[1].externalId).toBe('1_p2');
    });

    it('filters out base plans with sell_mode different from online', () => {
      const dto: CatalogEventDTO = {
        planList: {
          output: {
            base_plan: {
              base_plan_id: '1',
              sell_mode: 'offline',
              title: 'Ignored',
              plan: {
                plan_id: 'p1',
                plan_start_date: '2024-01-01T10:00:00',
                zone: {
                  zone_id: 'z1',
                  capacity: '10',
                  price: '20',
                  name: 'A',
                  numbered: 'true'
                }
              }
            }
          }
        }
      };

      const result = fromDTO(dto, logger);

      expect(result).toHaveLength(0);
    });

    it('calculates min and max price from zones', () => {
      const dto: CatalogEventDTO = {
        planList: {
          output: {
            base_plan: {
              base_plan_id: '1',
              sell_mode: 'online',
              title: 'Pricing',
              plan: {
                plan_id: 'p1',
                plan_start_date: '2024-01-01T10:00:00',
                zone: [
                  {
                    zone_id: 'z1',
                    capacity: '10',
                    price: '10',
                    name: 'A',
                    numbered: 'true'
                  },
                  {
                    zone_id: 'z2',
                    capacity: '10',
                    price: '30',
                    name: 'B',
                    numbered: 'true'
                  }
                ]
              }
            }
          }
        }
      };

      const result = fromDTO(dto, logger);

      expect(result[0].price).toEqual({
        min: 10,
        max: 30
      });
    });

    it('returns null prices when no valid prices exist', () => {
      const dto: CatalogEventDTO = {
        planList: {
          output: {
            base_plan: {
              base_plan_id: '1',
              sell_mode: 'online',
              title: 'No prices',
              plan: {
                plan_id: 'p1',
                plan_start_date: '2024-01-01T10:00:00',
                zone: {
                  zone_id: 'z1',
                  capacity: '10',
                  price: 'invalid',
                  name: 'A',
                  numbered: 'true'
                }
              }
            }
          }
        }
      };

      const result = fromDTO(dto, logger);

      expect(result[0].price).toEqual({
        min: null,
        max: null
      });
    });

    it('handles single objects instead of arrays (xml edge case)', () => {
      const dto: CatalogEventDTO = {
        planList: {
          output: {
            base_plan: {
              base_plan_id: '1',
              sell_mode: 'online',
              title: 'Single',
              plan: {
                plan_id: 'p1',
                plan_start_date: '2024-01-01T10:00:00',
                zone: {
                  zone_id: 'z1',
                  capacity: '10',
                  price: '20',
                  name: 'A',
                  numbered: 'true'
                }
              }
            }
          }
        }
      };

      const result = fromDTO(dto, logger);

      expect(result).toHaveLength(1);
      expect(result[0].externalId).toBe('1_p1');
    });

    it('ignores invalid plans (missing required fields)', () => {
      const dto: CatalogEventDTO = {
        planList: {
          output: {
            base_plan: {
              base_plan_id: '1',
              sell_mode: 'online',
              title: 'Invalid',
              plan: [
                {
                  plan_id: '',
                  plan_start_date: '2024-01-01T10:00:00',
                  zone: {
                    zone_id: 'z1',
                    capacity: '10',
                    price: '20',
                    name: 'A',
                    numbered: 'true'
                  }
                },
                {
                  plan_id: 'valid',
                  plan_start_date: '2024-01-01T10:00:00',
                  zone: {
                    zone_id: 'z1',
                    capacity: '10',
                    price: '20',
                    name: 'A',
                    numbered: 'true'
                  }
                }
              ]
            }
          }
        }
      };

      const result = fromDTO(dto, logger);

      expect(result).toHaveLength(1);
      expect(result[0].externalId).toBe('1_valid');
    });
  });
});
