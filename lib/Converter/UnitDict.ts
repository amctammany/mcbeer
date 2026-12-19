import {
  MassUnit,
  UserPressurePreference,
  UserGravityPreference,
  UserVolumePreference,
  UserMassPreference,
  UserTemperaturePreference,
  TimeUnit,
  PercentUnit,
  UserColorPreference,
  ConcentrationUnit,
} from "@/generated/prisma/browser";

export type PercentUnitType = "%" | "#";
export const PercentUnits: Record<PercentUnit, PercentUnitType> = {
  percent: "%",
  number: "#",
};
export type UnitNames =
  //  | (typeof PercentUnits)[keyof typeof PercentUnits]
  | PercentUnitType
  | PercentUnit
  | TimeUnit
  | MassUnit
  | UserColorPreference
  | UserTemperaturePreference
  | UserPressurePreference
  | UserGravityPreference
  | UserVolumePreference
  | UserMassPreference
  | ConcentrationUnit;
export const UNITS = {
  time: TimeUnit,
  percent: PercentUnit,
  mass: UserMassPreference,
  // yeastMass: UserMassPreference,
  // hopMass: UserMassPreference,
  // fermentableMass: UserMassPreference,
  color: UserColorPreference,
  temperature: UserTemperaturePreference,
  pressure: UserPressurePreference,
  gravity: UserGravityPreference,
  volume: UserVolumePreference,
  concentration: ConcentrationUnit,
};
export const BASE_UNITS = {
  time: TimeUnit.min,
  percent: PercentUnit.number,
  mass: UserMassPreference.g,
  // hopMass: UserMassPreference.Oz,
  // yeastMass: UserMassPreference.g,
  // fermentableMass: UserMassPreference.Lb,
  temperature: UserTemperaturePreference.F,
  color: UserColorPreference.Lovibond,
  pressure: UserPressurePreference.PSI,
  gravity: UserGravityPreference.Plato,
  volume: UserVolumePreference.L,
  concentration: ConcentrationUnit.ppm,
};
export type UnitTypes = keyof typeof UNITS;
export const UnitTypesType = Object.keys(UNITS);
/**export const UnitTypeDict = Object.entries(UNITS).reduce((acc, [k, v]) => {
  acc[v] = k;
  return acc;
}, {} as Record<UnitTypes, UnitNames>);*/
export const UnitTypeDict = Object.entries(UNITS).reduce(
  (acc, [k, v]) => {
    acc[k as UnitTypes] = Object.values(v);

    return acc;
  },
  {} as Record<UnitTypes, UnitNames[]>,
);
export const UnitDict = Object.entries(UNITS).reduce(
  (acc, [k, v]) => {
    return Object.values(v).reduce((dict, unit) => {
      dict[unit] = k as UnitTypes;
      return dict;
    }, acc);
  },
  {} as Record<UnitNames, UnitTypes>,
);
