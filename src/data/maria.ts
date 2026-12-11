/**
 * Hurricane Maria (AL152017) best track, 16-24 Sep 2017.
 *
 * Source: NHC HURDAT2 (hurdat2-1851-2025-02272026.txt), fetched Dec 2026.
 * Fields: UTC time, record id (L = landfall, I = peak), status, lat, lon,
 * max sustained wind (kt), min pressure (hPa). Copied verbatim, not smoothed.
 */
export type TrackPoint = {
  t: string;
  rec: string;
  status: string;
  lat: number;
  lon: number;
  wind: number;
  pres: number;
};

export const maria: TrackPoint[] = [
  { t: "2017-09-16T12:00Z", rec: "", status: "TD", lat: 12.2, lon: -49.7, wind: 30, pres: 1006 },
  { t: "2017-09-16T18:00Z", rec: "", status: "TS", lat: 12.2, lon: -51.7, wind: 40, pres: 1004 },
  { t: "2017-09-17T00:00Z", rec: "", status: "TS", lat: 12.4, lon: -53.1, wind: 45, pres: 1002 },
  { t: "2017-09-17T06:00Z", rec: "", status: "TS", lat: 12.8, lon: -54.4, wind: 55, pres: 994 },
  { t: "2017-09-17T12:00Z", rec: "", status: "TS", lat: 13.3, lon: -55.7, wind: 60, pres: 990 },
  { t: "2017-09-17T18:00Z", rec: "", status: "HU", lat: 13.6, lon: -57.0, wind: 65, pres: 986 },
  { t: "2017-09-18T00:00Z", rec: "", status: "HU", lat: 14.0, lon: -58.0, wind: 75, pres: 979 },
  { t: "2017-09-18T06:00Z", rec: "", status: "HU", lat: 14.3, lon: -59.0, wind: 80, pres: 977 },
  { t: "2017-09-18T12:00Z", rec: "", status: "HU", lat: 14.5, lon: -59.7, wind: 100, pres: 967 },
  { t: "2017-09-18T18:00Z", rec: "", status: "HU", lat: 14.9, lon: -60.4, wind: 110, pres: 956 },
  { t: "2017-09-19T00:00Z", rec: "", status: "HU", lat: 15.3, lon: -61.1, wind: 145, pres: 924 },
  { t: "2017-09-19T01:15Z", rec: "L", status: "HU", lat: 15.4, lon: -61.3, wind: 145, pres: 922 },
  { t: "2017-09-19T06:00Z", rec: "", status: "HU", lat: 15.7, lon: -61.9, wind: 135, pres: 940 },
  { t: "2017-09-19T12:00Z", rec: "", status: "HU", lat: 16.1, lon: -62.7, wind: 140, pres: 931 },
  { t: "2017-09-19T18:00Z", rec: "", status: "HU", lat: 16.6, lon: -63.5, wind: 145, pres: 920 },
  { t: "2017-09-20T00:00Z", rec: "", status: "HU", lat: 17.0, lon: -64.3, wind: 150, pres: 909 },
  { t: "2017-09-20T03:00Z", rec: "I", status: "HU", lat: 17.3, lon: -64.7, wind: 150, pres: 908 },
  { t: "2017-09-20T06:00Z", rec: "", status: "HU", lat: 17.6, lon: -65.1, wind: 140, pres: 913 },
  { t: "2017-09-20T10:15Z", rec: "L", status: "HU", lat: 18.0, lon: -65.9, wind: 135, pres: 920 },
  { t: "2017-09-20T12:00Z", rec: "", status: "HU", lat: 18.2, lon: -66.2, wind: 115, pres: 935 },
  { t: "2017-09-20T18:00Z", rec: "", status: "HU", lat: 18.6, lon: -67.0, wind: 95, pres: 959 },
  { t: "2017-09-21T00:00Z", rec: "", status: "HU", lat: 19.0, lon: -67.6, wind: 95, pres: 958 },
  { t: "2017-09-21T06:00Z", rec: "", status: "HU", lat: 19.4, lon: -68.2, wind: 100, pres: 959 },
  { t: "2017-09-21T12:00Z", rec: "", status: "HU", lat: 19.9, lon: -68.8, wind: 100, pres: 959 },
  { t: "2017-09-21T18:00Z", rec: "", status: "HU", lat: 20.5, lon: -69.5, wind: 105, pres: 960 },
  { t: "2017-09-22T00:00Z", rec: "", status: "HU", lat: 20.8, lon: -70.0, wind: 110, pres: 953 },
  { t: "2017-09-22T06:00Z", rec: "", status: "HU", lat: 21.2, lon: -70.5, wind: 110, pres: 959 },
  { t: "2017-09-22T12:00Z", rec: "", status: "HU", lat: 21.9, lon: -70.9, wind: 110, pres: 958 },
  { t: "2017-09-22T18:00Z", rec: "", status: "HU", lat: 22.8, lon: -71.2, wind: 110, pres: 959 },
  { t: "2017-09-23T00:00Z", rec: "", status: "HU", lat: 23.7, lon: -71.6, wind: 105, pres: 953 },
  { t: "2017-09-23T06:00Z", rec: "", status: "HU", lat: 24.4, lon: -71.9, wind: 100, pres: 952 },
  { t: "2017-09-23T12:00Z", rec: "", status: "HU", lat: 25.1, lon: -72.1, wind: 100, pres: 952 },
  { t: "2017-09-23T18:00Z", rec: "", status: "HU", lat: 25.9, lon: -72.3, wind: 100, pres: 952 },
  { t: "2017-09-24T00:00Z", rec: "", status: "HU", lat: 26.6, lon: -72.4, wind: 100, pres: 945 },
  { t: "2017-09-24T06:00Z", rec: "", status: "HU", lat: 27.5, lon: -72.6, wind: 95, pres: 942 },
  { t: "2017-09-24T12:00Z", rec: "", status: "HU", lat: 28.4, lon: -72.8, wind: 95, pres: 947 },
  { t: "2017-09-24T18:00Z", rec: "", status: "HU", lat: 29.1, lon: -72.9, wind: 90, pres: 943 },
];
