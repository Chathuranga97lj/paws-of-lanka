# Paws of Lanka

**Paws of Lanka** is a free, open-source community platform that helps street puppies and kittens in Sri Lanka find loving forever homes. No fees, no donations — anyone can join and help.

Built and maintained by [@Chathuranga97lj](https://github.com/Chathuranga97lj). Contributions are welcome: open an issue or a pull request.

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
- Fill in the contact placeholders: phone and email.
- Link the Foster and Report buttons to real forms.

## Contributing

Paws of Lanka is free and open source, and contributions are welcome. Open an
[issue](https://github.com/Chathuranga97lj/paws-of-lanka/issues) to report a bug or suggest
an idea, or fork the repo and send a pull request.

## License

The code is released under the [MIT License](LICENSE) — you are free to use, change and
share it, as long as the copyright notice is kept.

The sample pet photos in `public/pets/` are not covered by the MIT License; they are from
[Unsplash](https://unsplash.com) and are used under the [Unsplash License](https://unsplash.com/license).
