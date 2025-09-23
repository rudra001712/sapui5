using aging from '../db/schema';

service AgingService {
  entity Materials as projection on aging.Materials;
  entity Stocks    as projection on aging.Stocks;
}
