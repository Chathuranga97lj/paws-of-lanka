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
  id: string;
  name: string;
  kind: PetKind;
  sex: "Boy" | "Girl";
  age: string;
  colour: string;
  health: string;
  story: string;
  location: string;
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
    story:
      "Found under a tuk-tuk stand in the rain. Now the loudest snorer in his foster home.",
    location: "Colombo 05",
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
    story:
      "Gentle and curious. Loves sunny windowsills and chasing bottle caps.",
    location: "Kandy",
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
    story:
      "Rescued from a beach in Galle. Playful, smart and already learning “sit”.",
    location: "Galle",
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
    story:
      "The smallest of a litter of five. Purrs the moment you pick him up.",
    location: "Negombo",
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
    story:
      "Survived a busy junction near a market. Calm, loyal and great with kids.",
    location: "Kurunegala",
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
    story:
      "A chatty little lady who follows you room to room. Gets along with other cats.",
    location: "Colombo 07",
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
    story:
      "Found near a temple with her brother. Sweet, sleepy and loves belly rubs.",
    location: "Matara",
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
    story:
      "Bold explorer who climbs everything. Perfect for an active family.",
    location: "Kandy",
    photo: chooty,
  },
];
