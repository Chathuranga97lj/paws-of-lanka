import type { StaticImageData } from "next/image";

import bubu from "../../public/pets/bubu.jpg";
import chooty from "../../public/pets/chooty.jpg";
import kalu from "../../public/pets/kalu.jpg";
import lucky from "../../public/pets/lucky.jpg";
import mimi from "../../public/pets/mimi.jpg";
import puncha from "../../public/pets/puncha.jpg";
import rathu from "../../public/pets/rathu.jpg";
import suddi from "../../public/pets/suddi.jpg";

export type PetKind = "dog" | "cat";

export type Pet = {
  /** URL slug: /pets/<id> */
  id: string;
  name: string;
  kind: PetKind;
  sex: "Boy" | "Girl";
  age: string;
  colour: string;
  health: string;
  location: string;
  /** One or two sentences, shown on the gallery card. */
  story: string;
  /** Longer story for the detail page, one string per paragraph. */
  about: string[];
  traits: string[];
  goodWith: { kids: boolean; dogs: boolean; cats: boolean };
  idealHome: string;
  photo: StaticImageData;
};

// Sample pets for the first version of the site. Photos are free stock
// images from Unsplash; replace them with photos of the real rescues.
export const pets: Pet[] = [
  {
    id: "kalu",
    name: "Kalu",
    kind: "dog",
    sex: "Boy",
    age: "3 months",
    colour: "Black",
    health: "Vaccinated",
    location: "Colombo 05",
    story:
      "Found under a tuk-tuk stand in the rain. Now the loudest snorer in his foster home.",
    about: [
      "A tuk-tuk driver spotted Kalu shivering under his stand during a monsoon downpour and called us. He was tiny, soaked and very hungry, but wagged his tail the moment we picked him up.",
      "Today he is healthy, fully vaccinated and growing fast. He sleeps at his foster mum’s feet, snores like a grown man and greets everyone at the gate as if they are his best friend.",
    ],
    traits: ["Friendly", "Cuddly", "Food-motivated", "Loves naps"],
    goodWith: { kids: true, dogs: true, cats: false },
    idealHome:
      "A family who is home most of the day and can keep up his puppy training.",
    photo: kalu,
  },
  {
    id: "suddi",
    name: "Suddi",
    kind: "cat",
    sex: "Girl",
    age: "10 weeks",
    colour: "White",
    health: "Dewormed",
    location: "Kandy",
    story:
      "Gentle and curious. Loves sunny windowsills and chasing bottle caps.",
    about: [
      "Suddi was found alone near a market in Kandy, crying from behind a pile of crates. A shopkeeper kept her safe until our volunteer arrived.",
      "She is a quiet, gentle kitten who likes to watch the world from a sunny window. Give her a bottle cap and she will happily entertain herself for an hour.",
    ],
    traits: ["Gentle", "Curious", "Quiet", "Independent"],
    goodWith: { kids: true, dogs: false, cats: true },
    idealHome: "A calm home, ideally with a window she can call her own.",
    photo: suddi,
  },
  {
    id: "rathu",
    name: "Rathu",
    kind: "dog",
    sex: "Girl",
    age: "4 months",
    colour: "Ginger",
    health: "Vaccinated · Spayed",
    location: "Galle",
    story:
      "Rescued from a beach in Galle. Playful, smart and already learning “sit”.",
    about: [
      "Rathu was living on a beach near Galle, scavenging for scraps from fishing boats. Local surfers fed her for a few days before reaching out to us.",
      "She is clever and eager to please — she learned “sit” in two days and is working on “stay”. She loves a long walk and a splash in the water.",
    ],
    traits: ["Playful", "Smart", "Energetic", "Loves water"],
    goodWith: { kids: true, dogs: true, cats: true },
    idealHome: "An active family with a garden and time for daily walks.",
    photo: rathu,
  },
  {
    id: "puncha",
    name: "Puncha",
    kind: "cat",
    sex: "Boy",
    age: "8 weeks",
    colour: "Tabby",
    health: "Vet checked",
    location: "Negombo",
    story:
      "The smallest of a litter of five. Purrs the moment you pick him up.",
    about: [
      "Puncha (“tiny” in Sinhala) was the smallest of five kittens found in a cardboard box outside a church in Negombo. His brothers and sisters have all found homes — now it’s his turn.",
      "What he lacks in size he makes up for in purrs. He loves being held and will fall asleep on your lap within minutes.",
    ],
    traits: ["Affectionate", "Lap cat", "Sweet", "Chatty"],
    goodWith: { kids: true, dogs: true, cats: true },
    idealHome: "Anyone with a warm lap and a little patience while he grows.",
    photo: puncha,
  },
  {
    id: "lucky",
    name: "Lucky",
    kind: "dog",
    sex: "Boy",
    age: "5 months",
    colour: "Brown & white",
    health: "Vaccinated",
    location: "Kurunegala",
    story:
      "Survived a busy junction near a market. Calm, loyal and great with kids.",
    about: [
      "Lucky earned his name by surviving weeks on one of the busiest junctions in Kurunegala. A school teacher noticed him dodging traffic every morning and brought him to us.",
      "He is calm beyond his age, follows his people from room to room and is wonderfully patient with the children in his foster home.",
    ],
    traits: ["Calm", "Loyal", "Patient", "Easy-going"],
    goodWith: { kids: true, dogs: true, cats: true },
    idealHome: "A family with children who want a gentle, loyal companion.",
    photo: lucky,
  },
  {
    id: "mimi",
    name: "Mimi",
    kind: "cat",
    sex: "Girl",
    age: "3 months",
    colour: "Calico",
    health: "Vaccinated",
    location: "Colombo 07",
    story:
      "A chatty little lady who follows you room to room. Gets along with other cats.",
    about: [
      "Mimi was rescued from a construction site in Colombo 07 along with her mother. Mum has been sterilised and returned to the neighbourhood where residents feed her.",
      "Mimi is a talker — she will tell you all about her day. She follows her foster family everywhere and gets along well with the other cats in the house.",
    ],
    traits: ["Chatty", "Social", "Playful", "Loves company"],
    goodWith: { kids: true, dogs: false, cats: true },
    idealHome: "A home where someone is around to chat back — or another cat friend.",
    photo: mimi,
  },
  {
    id: "bubu",
    name: "Bubu",
    kind: "dog",
    sex: "Girl",
    age: "2 months",
    colour: "Cream",
    health: "Dewormed",
    location: "Matara",
    story:
      "Found near a temple with her brother. Sweet, sleepy and loves belly rubs.",
    about: [
      "Bubu and her brother were left at the gate of a temple near Matara. The monks looked after them for a week before contacting us. Her brother was adopted last month.",
      "She is the sleepiest puppy we have ever fostered, and the sweetest. She rolls over for belly rubs and will need her first vaccinations soon.",
    ],
    traits: ["Sweet", "Sleepy", "Gentle", "Loves belly rubs"],
    goodWith: { kids: true, dogs: true, cats: true },
    idealHome: "A patient family ready for puppy toilet training.",
    photo: bubu,
  },
  {
    id: "chooty",
    name: "Chooty",
    kind: "cat",
    sex: "Boy",
    age: "12 weeks",
    colour: "Grey",
    health: "Vaccinated · Vet checked",
    location: "Kandy",
    story:
      "Bold explorer who climbs everything. Perfect for an active family.",
    about: [
      "Chooty was heard meowing from the top of a mango tree in Kandy. Nobody knows how he got up there, but he hasn’t stopped climbing since.",
      "He is fearless, curious and full of energy. Curtains, bookshelves, the fridge — nothing is too high for Chooty.",
    ],
    traits: ["Bold", "Adventurous", "Energetic", "Climber"],
    goodWith: { kids: true, dogs: true, cats: true },
    idealHome: "An active home with lots of toys — and a tall scratching post.",
    photo: chooty,
  },
];

export function getPet(id: string): Pet | undefined {
  return pets.find((pet) => pet.id === id);
}

/** Other pets to suggest on a detail page, same kind first. */
export function getOtherPets(current: Pet, count = 3): Pet[] {
  const others = pets.filter((pet) => pet.id !== current.id);
  const sameKind = others.filter((pet) => pet.kind === current.kind);
  const otherKind = others.filter((pet) => pet.kind !== current.kind);
  return [...sameKind, ...otherKind].slice(0, count);
}
