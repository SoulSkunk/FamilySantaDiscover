"use client";
import { useEffect, useRef } from "react";
import { media } from "../lib/medias";
import { jouer } from "../lib/son";

/** Bouton « message vocal ». Invisible tant que le fichier n'est pas dans public/medias. */
export default function BoutonVocal({ nom, className, children }) {
  const stop = useRef(() => {});
  useEffect(() => () => stop.current(), []);
  if (!media(nom)) return null;
  return <button className={className} onClick={() => { stop.current(); stop.current = jouer(nom); }}>{children}</button>;
}
