# Paws of Lanka

Website for **Paws of Lanka**, a Sri Lankan non-profit that rescues street puppies and kittens and finds them loving forever homes.

Built with [Next.js](https://nextjs.org) (App Router), TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/            layout, page and global styles (theme colours + animations)
  components/     page sections: SiteHeader, Hero, About, HowItWorks,
                  PetGallery (client, with filter), PetCard, GetInvolved, SiteFooter
  data/pets.ts    the pets shown in the gallery
public/pets/      pet photos
```

## Adding or editing pets

Add the photo to `public/pets/`, import it at the top of `src/data/pets.ts`, and add an entry to the `pets` array.

## To do before launch

- Replace the sample pets and Unsplash stock photos with the real rescues.
- Fill in the placeholders: registration number, phone, email, address, social links.
- Link the Foster / Donate / Report / Adopt buttons to real forms or pages.

Sample photos: [Unsplash](https://unsplash.com) (free licence).
