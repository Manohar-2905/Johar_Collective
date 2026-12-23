# Image provenance

Stock photographs from Unsplash, used as sample visual direction, not actual Johar Collective creators or events. Replace with owner-approved photographs before launch.

- creator-1: https://images.unsplash.com/photo-1534528741775-53994a69daeb
- creator-2: https://images.unsplash.com/photo-1506794778202-cad84cf45f1d
- creator-3: https://images.unsplash.com/photo-1524504388940-b1c1722653e1
- event: https://images.unsplash.com/photo-1511795409834-ef04bbd61622

License: https://unsplash.com/license
Manrope: @fontsource-variable/manrope, SIL Open Font License; license included in installed package.

## Event gallery samples
- event-crowd: https://images.unsplash.com/photo-1516280440614-37939bbacd81 (Unsplash license; illustrative, not a Johar event)
- event-stage: https://images.unsplash.com/photo-1492684223066-81342ee5ff30 (Unsplash license; illustrative, not a Johar event)

## Editorial reference redesign
Cormorant Garamond is self-hosted from @fontsource/cormorant-garamond (SIL Open Font License in package). Botanical linework in src/components/botanical.tsx is original code. Reference screenshots/source remain in sonder-audit for study and are not served as site artwork.

Hero motifs are original SVG geometry in src/components/jharkhand-pattern.tsx, inspired by the plant and geometric vocabulary described in Jharkhand art references. Cultural reference: https://tourism.jharkhand.gov.in/artandculture/20 . No artist artwork was copied.

## Reference artwork hover replacement
Latest user request explicitly selects the reference site's actual artwork instead of the custom SVG hover patterns. Six original transparent AVIF assets are locally stored under public/images/hover-art; exact CDN sources and original descriptions in sources.json. Artwork attribution: Sonder Tattoo London, https://www.sondertattoolondon.com/ . These are third-party reference artworks, not original Johar drawings; no independent license grant was verified. Prior statements that no reference artwork is served no longer apply to this hover layer.
Hover artwork renders at200x278px with object-fit contain, gold/copper tint, 150px trigger spacing, .66s circle reveal, 46px drift/1.9s and640ms idle followed by .9s fade. Returning within150px of an active stamp replaces it to prevent piling. Six assets shuffled; at most five active stamps. Existing faint hero background is unchanged. Next/Image serves resized local assets with reserved dimensions. Reduced motion remains a single static hover stamp.

## Stencil cursor source
User requested the reference cursor design. Geometry copied from reference assets, recolored for Johar, unchanged32x32 dimensions and4 4 hotspot:
- https://cdn.prod.website-files.com/6a3519f9f14ed845358259f8/6af0d45d6e4859726e1b5be5_cursor-stencil-default.svg
- https://cdn.prod.website-files.com/6a3519f9f14ed845358259f8/6af0d45d2eb2c1674002a5a2_cursor-stencil-pointer.svg
Attribution: Sonder Tattoo London. Independent license grant not verified. Local files: public/cursors/default.svg and pointer.svg.

## Featured brand marks

Local files in `public/images/brands`. DYP uses a text placeholder pending identification.

- [Van Heusen](https://imagescdn.vanheusenindia.com/img/app/brands/superapp/Icons/header_brand_logo_VH.png)
- [Sunfeast Mom’s Magic](https://images.squarespace-cdn.com/content/v1/5553573ce4b0566732c17be4/1462873868714-8M7EX3SE5WA4WITR1ROS/sunfeast.jpg?format=1000w)
- [Senco](https://sencogoldanddiamonds.com/_next/static/media/SencoLogomain.0a71f6df.png)
- [BIBA](https://www.biba.in/on/demandware.static/-/Sites/default/images/logo-biba.png)
- [Red Label Instant Chai](https://www.pngkey.com/png/detail/404-4047815_red-label-brooke-bond-red-label-loose-black.png)
- [CreamBell](https://www.creambell.com/wp-content/uploads/2023/03/logo-creambell.png)
- [KFC](https://logos-world.net/wp-content/uploads/2020/04/KFC-Logo.png)
- [Astrotalk](https://aws.astrotalk.com/images/7b886618-6c57-4c08-b95e-d742487afe3e.png)
- [Himalaya](https://himalayawellness.in/cdn/shop/files/image_2.png?v=1792939920&width=512)
- [BharatMatrimony](https://www.datingscout.hk/b6/image/upload/ds/upload/reviews/ENG/bharatmatrimony/bharatmatrimony-logo.png)
