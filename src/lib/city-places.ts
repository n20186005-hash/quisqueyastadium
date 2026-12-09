import records from './city-place-records.json';

type Text = {
  title: string;
  intro: string;
  walk: string;
  manager: string;
  faq: string[][];
  timing: string;
  type: string;
  stops: string[];
  fieldnote: string;
  hours: string;
  fee: string;
  photography: string;
  lodging: string;
};
export type CityPlace = {
  name: string;
  address: string;
  mapsUrl?: string;
  source: string;
  visitorSource?: string;
  photoCredit: string;
  photoSource: string;
  image: string;
  minutes: string;
  localized: Record<'en' | 'es' | 'zh', Text>;
};
export const cityPlaces: Record<string, CityPlace> = records;
