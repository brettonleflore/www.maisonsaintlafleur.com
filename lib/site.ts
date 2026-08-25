export const site = {
  name: "Maison St. LaFleur",
  domain: "https://www.maisonsaintlafleur.com",
  tagline: "A boutique mansion on Esplanade Avenue, at the edge of the French Quarter",
  address: {
    street: "1140 Esplanade Ave",
    city: "New Orleans",
    region: "LA",
    postalCode: "70116",
    country: "US",
  },
  // TODO: replace with real contact details before launch
  phone: "+1-504-000-0000",
  email: "stay@maisonsaintlafleur.com",
  airbnbUrl:
    "https://www.airbnb.com/rooms/821535004661726182",
  matterportUrl: "https://my.matterport.com/show/?m=NzvbGkQoaWu",
  hosts: "Bretton & Verin",
  builtYear: 1861,
  maxGuests: 8,
  bedrooms: 3,
  beds: 4,
  baths: 2,
} as const;

export const rooms = [
  {
    slug: "esplanade-suite",
    name: "The Esplanade Suite",
    description:
      "The primary suite overlooks the avenue's magnificent Southern live oaks, with a private balcony that invites slow mornings and lingering evenings beneath the canopy.",
    detail:
      "Fifteen-foot ceilings and the original heart-pine floors set the stage for a room dressed in Parisian-flea-market finds — a carved fretwork headboard, brass sconces, and a writing desk positioned to catch the morning light off Esplanade.",
    image: "/images/esplanade-suite-bed.jpg",
  },
  {
    slug: "bedroom-two",
    name: "Bedroom Two",
    description:
      "Bohemian and whimsical, with an easy, collected charm and room enough for a crowd.",
    detail:
      "A hand-carved bone inlay bed imported from India anchors one side of the room; the other belongs to “Hushed Hours,” a sculptural daybed set against botanical wallpaper. Two distinct beds, one playful, layered room — unmistakably New Orleans.",
    image: "/images/bedroom-wagon-wheel.jpg",
  },
  {
    slug: "bonus-room",
    name: "The Bonus Room",
    description:
      "Tucked beside the courtyard, with its own balcony overlooking the greenery — a secluded, almost storybook corner of the house.",
    detail:
      "A canopy bed anchors the quietest room in the house. French doors open onto a private balcony above the courtyard fountain — the spot every guest photographs and no one wants to leave.",
    image: "",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Hands-down the best host we have ever had. As soon as we walked in, the house was decorated with balloons and streamers, and there were engagement ring boxes filled with NOLA earrings, sashes, and personalized magnets for us.",
    name: "Paul",
    context: "Bachelorette weekend, group of 5",
  },
  {
    quote:
      "The house has so much history and character. We had a great time in NOLA for a bachelorette weekend — welcome cocktails and local recommendations. Very sweet and thoughtful hosts.",
    name: "Victor",
    context: "Group trip",
  },
  {
    quote:
      "This home is gorgeously decorated, charming, clean and spacious. If you're hosting a bachelorette party in NOLA, this is the house for you.",
    name: "Kathleen",
    context: "Group trip",
  },
  {
    quote:
      "It's such a great New Orleans chic vibe — every design element was carefully thought out, from the beautiful architecture down to the small details inside.",
    name: "Justin",
    context: "Group trip",
  },
] as const;
