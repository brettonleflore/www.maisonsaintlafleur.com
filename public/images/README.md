# Real photography goes here

The site currently uses illustrated botanical placeholders instead of real
photos of the house (Airbnb couldn't be reached from the build environment
to pull the listing photos). Drop real, high-resolution photos in this
folder, then swap the `BotanicalPattern` placeholders in:

- `app/page.tsx` (hero + room preview cards)
- `app/the-house/page.tsx` (room-by-room spreads)
- `app/guide/page.tsx` (the "Where to Stay" card)

for `next/image` components pointing at these files.
