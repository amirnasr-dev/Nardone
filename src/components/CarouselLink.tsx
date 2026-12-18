import { Link } from "@tanstack/react-router";
import Icon from "./Icon";

type CarouselLinkProps = { carouselId: string; title: string };

export default function CarouselLink({ carouselId, title }: CarouselLinkProps) {
  return (
    <Link
      className="text-link carousel-link"
      to="/plp/$carouselId"
      params={{ carouselId }}
      search={{ sort: "default" }}
      aria-label={`مشاهده همه: ${title}`}
    >
      مشاهده همه <Icon name="left" size={18} />
    </Link>
  );
}
