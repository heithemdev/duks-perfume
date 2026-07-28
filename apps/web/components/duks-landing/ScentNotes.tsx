import Image from "next/image";

import type { Product } from "./types";

type ScentNotesProps = {
  product: Product;
};

export function ScentNotes({ product }: ScentNotesProps) {
  const noteNames = product.notes
    .flatMap((note) => note.ingredients)
    .join("، ");

  return (
    <div
      title={noteNames}
      aria-label={`نوتات ${product.name}: ${noteNames}`}
      className="relative mt-2 h-14 w-[280px] max-w-full overflow-hidden opacity-95 sm:h-16 sm:w-[320px]"
    >
      <Image
        src={product.noteImage}
        alt=""
        fill
        draggable={false}
        sizes="(min-width: 640px) 320px, 280px"
        className="object-cover object-center"
      />
    </div>
  );
}
