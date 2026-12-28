/**
 * Barrel de reexportação das plantas locais (`@/data/local-maps`),
 * espelhando a organização de `data/region-maps/`.
 */

export type {
  BlueprintPinKind,
  BuildingStyle,
  BlueprintZone,
  BlueprintBuilding,
  BlueprintRoad,
  BlueprintFence,
  BlueprintTreeCluster,
  BlueprintPath,
  BlueprintPin,
  LocalBlueprint,
} from './types';

export { BLUEPRINT_VIEWBOX, BLUEPRINT_KIND_LABEL } from './types';

export {
  KANTO_LOCAL_BLUEPRINTS,
  hasLocalBlueprint,
  getLocalBlueprint,
} from './kanto';
