export type Location = {
  name: string;
  address: string;
  /** "lat,lng" used for both the embedded map and the directions link */
  coords: string;
  isMain?: boolean;
};

/** Midnight India time at the end of 31 January 2027: the old factory goes, Plant 2 becomes main. */
export const FACTORY_SWITCH_AT = Date.parse("2027-02-01T00:00:00+05:30");

const oldFactory: Location = {
  name: "Industry",
  address: "Lahdara, Bhopal Road, Sagar, MP 470001",
  coords: "23.826643,78.6892778",
};
const plant2: Location = {
  name: "Plant 2",
  address: "Sagar, Madhya Pradesh",
  coords: "23.839862,78.704655",
};
const office: Location = {
  name: "Office",
  address: "Chameli Chouk, Sagar, MP 470002",
  coords: "23.8376625,78.7310156",
};

/** The main factory is always first. */
export function getLocations(now: number): Location[] {
  return now >= FACTORY_SWITCH_AT
    ? [{ ...plant2, isMain: true }, office]
    : [{ ...oldFactory, isMain: true }, plant2, office];
}

export const mapEmbed = (l: Location) => `https://maps.google.com/maps?q=${l.coords}&z=15&output=embed`;
export const mapLink = (l: Location) => `https://www.google.com/maps/search/?api=1&query=${l.coords}`;
