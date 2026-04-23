export interface TouristPoint {
  id: number;
  name: string;
  type: string;
  image: string;
  rating: number;
  distance: string;
  description: string;
  latitude: number;
  longitude: number;
}

export const touristPoints: TouristPoint[] = [
  {
    id: 1,
    name: "Cachoeira da Jiboia",
    type: "Natureza",
    image: require("../assets/jiboia1.jpg"),
    rating: 4.8,
    distance: "12 km",
    description:
      "Uma das cachoeiras mais belas da região, com águas cristalinas e natureza exuberante.",
    latitude: -16.0992,
    longitude: -46.3911,
  },
  {
    id: 2,
    name: "Mirante do Pôr do Sol",
    type: "Paisagem",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
    rating: 4.6,
    distance: "5 km",
    description:
      "Vista panorâmica deslumbrante para apreciar os pores do sol da região.",
    latitude: -15.92,
    longitude: -46.11,
  },
  {
    id: 3,
    name: "Poço Azul",
    type: "Natureza",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
    rating: 4.9,
    distance: "20 km",
    description:
      "Piscina natural de águas azuis e transparentes cercada por mata nativa.",
    latitude: -15.93,
    longitude: -46.13,
  },
];
