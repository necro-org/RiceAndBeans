import clsx from "clsx";
import { Store } from "lucide-react";

interface StoreAvatarProps {
  alt?: string;
  image?: string | null;
  className?: string;
}

export default function StoreAvatar({
  alt = "Imagem da loja",
  image,
  className,
}: StoreAvatarProps) {
  const classNames = clsx(
    "flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full",
    "ring-divider bg-stone-100 ring-1 ring-offset-2 ring-offset-paper",
    className,
  );

  if (image) {
    return (
      <img
        alt={alt}
        src={image}
        loading="lazy"
        className={clsx(classNames, "object-cover")}
      />
    );
  }

  return (
    <div className={classNames}>
      <Store className="size-7 text-stone-400" />
    </div>
  );
}
