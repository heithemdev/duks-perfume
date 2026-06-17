import { Phone } from "lucide-react";

import { socialItems } from "./data";

type SocialLinksProps = {
  itemClassName: string;
};

export function SocialLinks({ itemClassName }: SocialLinksProps) {
  return (
    <div className="flex items-center gap-2" aria-label="روابط التواصل">
      {socialItems.map((item) => {
        const Icon = item.Icon;

        return (
          <span
            key={item.label}
            role="img"
            aria-label={item.label}
            className={itemClassName}
          >
            <Icon />
          </span>
        );
      })}
    </div>
  );
}

type ContactPhoneLinkProps = {
  className: string;
  iconSize: number;
};

export function ContactPhoneLink({
  className,
  iconSize,
}: ContactPhoneLinkProps) {
  return (
    <a
      href="tel:0794206655"
      dir="ltr"
      className={className}
      aria-label="اتصل على 0794 20 66 55"
    >
      <Phone aria-hidden="true" size={iconSize} strokeWidth={2.2} />
      0794 20 66 55
    </a>
  );
}
