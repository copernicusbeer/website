'use client';

import { IconArrowLeft, IconMapPin, IconPlus } from '@tabler/icons-react';
import Image from 'next/image';
import { useRef, useState } from 'react';

import Anchor from '@/app/_ui/components/Anchor';
import Button from '@/app/_ui/components/Button/Button';
import ExternalButton from '@/app/_ui/components/Button/ExternalButton';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';
import towns from '@/app/_venues/data/towns';

interface Props {
  copy: {
    join: string;
    invite: string;
    actionContact: string;
    contact: string;
    country: string;
    back: string;
    directions: string;
    title: string;
    intro: string;
    towns: { local: string; zoom: string; count: string }[];
  };
}

const VenueMap = ({ copy }: Props) => {
  const [preview, setPreview] = useState(false);
  const [townIndex, setTown] = useState(0);
  const [index, setIndex] = useState(0);
  const [local, setLocal] = useState(false);
  const active = useRef<HTMLButtonElement>(null);
  const town = towns[townIndex];
  const venue = town.venues[index];
  const address = venue.address + ' ' + town.name;

  const select = (i: number) => {
    setPreview(true);

    if (local) setIndex(i);
    else {
      setTown(i);
      setIndex(0);
    }
  };

  const zoom = (value: boolean) => {
    setLocal(value);
    requestAnimationFrame(() => active.current?.focus({ preventScroll: true }));
  };

  return (
    <>
      <div className="enter-copy self-end">
        <Typography
          as="h1"
          variant="display"
          className="m-0 leading-[1.03] text-cap"
        >
          {copy.title}
        </Typography>
        <Typography
          as="p"
          variant="bodyMd"
          className="mt-4 mb-0 flex min-h-11 items-center gap-3 compact:mt-3 compact:text-base"
        >
          {local ? (
            <strong className="text-[1.32em] tracking-tight">
              {town.name}
            </strong>
          ) : (
            copy.intro
          )}
        </Typography>
      </div>
      <div
        id="locations"
        className="venue-atlas relative isolate justify-self-center"
        role="group"
        aria-label={local ? town.name : copy.country}
        onKeyDown={(event) => {
          if (local && event.key === 'Escape') zoom(false);
        }}
      >
        <div className="atlas-orbit" aria-hidden="true" />
        <div
          className="venue-layer enter-art absolute inset-0 bg-contain bg-center bg-no-repeat"
          key={local ? town.name : 'nl'}
          style={{
            backgroundImage: local
              ? 'url(/maps/' + town.name.toLowerCase() + '.webp)'
              : 'url(/maps/netherlands.svg)',
            transformOrigin: town.x + '% ' + town.y + '%'
          }}
          data-local={local}
        >
          {local &&
            town.streets.map(([name, x, y, angle]) => (
              <span
                aria-hidden="true"
                key={name}
                className="map-street pointer-events-none absolute font-[650] whitespace-nowrap"
                style={{ left: x + '%', top: y + '%', rotate: angle + 'deg' }}
              >
                {name}
              </span>
            ))}
          {(local ? town.venues : towns).map((point, i) => {
            const selected = (local ? index : townIndex) === i;

            return (
              <button
                key={point.name}
                type="button"
                className="venue-marker absolute grid cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-ink"
                style={{ left: point.x + '%', top: point.y + '%' }}
                ref={selected ? active : null}
                aria-label={
                  local
                    ? point.name
                    : copy.towns[i].zoom + ', ' + copy.towns[i].count
                }
                aria-pressed={local ? selected : undefined}
                data-selected={preview && selected}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') select(i);
                }}
                onFocus={() => select(i)}
                onClick={(event) => {
                  select(i);

                  if (local && event.detail === 0)
                    document.getElementById('directions')?.focus();

                  if (!local) zoom(true);
                }}
              >
                <span className="venue-dot relative grid place-items-center rounded-full bg-ink text-stock"></span>
                {local && (
                  <span
                    className="venue-caption absolute left-1/2 bg-ink font-[650] tracking-[-.02em] whitespace-nowrap text-stock"
                    data-below={point.y > 50}
                  >
                    {town.venues[i].shortName ?? point.name}
                  </span>
                )}
                {!local && (
                  <span className="town-label absolute flex items-center bg-stock">
                    {point.name}
                    <small>
                      <IconPlus size="1.25em" stroke={2.5} />
                    </small>
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {local && (
          <>
            <Button
              tone="stock"
              className="absolute -top-2 left-0 text-sm ring-1 ring-ink/30 compact:-top-4"
              onClick={() => zoom(false)}
            >
              <IconArrowLeft size={18} />
              {copy.back}
            </Button>
            <div className="absolute top-full mt-2 w-full text-center text-[11px]">
              <Anchor href="https://openfreemap.org/">OpenFreeMap</Anchor> ·{' '}
              <Anchor href="https://openmaptiles.org/">© OpenMapTiles</Anchor> ·{' '}
              <Anchor href="https://www.openstreetmap.org/copyright">
                © OpenStreetMap
              </Anchor>
            </div>
          </>
        )}
      </div>
      <div
        className="venue-details self-start"
        aria-live="polite"
        aria-atomic="true"
      >
        {preview ? (
          <>
            <div className="flex items-center gap-2 font-mono text-sm uppercase">
              <IconMapPin size={18} className="text-cap" />
              {copy.towns[townIndex].local}
            </div>
            <Typography
              as="h2"
              variant="headingSm"
              className="mt-3 mb-1 leading-[1.05]"
            >
              {venue.name}
            </Typography>
            <p className="m-0 text-base tracking-tight">{address}</p>
            <div className="mt-5 flex items-center gap-7 text-base compact:text-sm">
              <ExternalButton
                id="directions"
                href={
                  'https://www.google.com/maps/dir/?api=1&destination=' +
                  encodeURIComponent(address + ', Netherlands')
                }
              >
                {copy.directions}
              </ExternalButton>
              <TextLink direction="external" href={venue.website}>
                Website
              </TextLink>
            </div>
          </>
        ) : (
          <Image
            src="/images/at-the-bar.webp"
            alt=""
            unoptimized
            width={450}
            height={160}
            className="block h-40 w-full rounded-[1.4rem] object-cover"
          />
        )}
        <div className="mt-8 border-0 border-t border-solid border-ink/25 pt-5 text-base">
          <Typography as="h2" variant="headingSm">
            {copy.join}
          </Typography>
          <p className="my-3 max-w-[38ch]">{copy.invite}</p>
          <TextLink href={copy.contact}>{copy.actionContact}</TextLink>
        </div>
      </div>
    </>
  );
};

export default VenueMap;
