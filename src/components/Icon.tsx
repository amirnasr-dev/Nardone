import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass";
import { ShoppingCartIcon } from "@phosphor-icons/react/dist/csr/ShoppingCart";
import { TruckIcon } from "@phosphor-icons/react/dist/csr/Truck";
import { MoonIcon } from "@phosphor-icons/react/dist/csr/Moon";
import { SunIcon } from "@phosphor-icons/react/dist/csr/Sun";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/csr/SquaresFour";
import { ListIcon } from "@phosphor-icons/react/dist/csr/List";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp";
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown";
import { CaretLeftIcon } from "@phosphor-icons/react/dist/csr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight";
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus";
import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus";
import { TrashIcon } from "@phosphor-icons/react/dist/csr/Trash";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import { TagIcon } from "@phosphor-icons/react/dist/csr/Tag";
import { PhoneIcon } from "@phosphor-icons/react/dist/csr/Phone";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/csr/WarningCircle";
import { PauseIcon } from "@phosphor-icons/react/dist/csr/Pause";
import { PlayIcon } from "@phosphor-icons/react/dist/csr/Play";

const icons = {
  pause: PauseIcon,
  play: PlayIcon,
  search: MagnifyingGlassIcon,
  cart: ShoppingCartIcon,
  truck: TruckIcon,
  moon: MoonIcon,
  sun: SunIcon,
  grid: SquaresFourIcon,
  menu: ListIcon,
  left: ArrowLeftIcon,
  right: ArrowRightIcon,
  up: ArrowUpIcon,
  down: CaretDownIcon,
  next: CaretLeftIcon,
  prev: CaretRightIcon,
  plus: PlusIcon,
  minus: MinusIcon,
  remove: TrashIcon,
  close: XIcon,
  tag: TagIcon,
  phone: PhoneIcon,
  check: CheckIcon,
  warning: WarningCircleIcon,
};

export default function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  const PhosphorIcon = icons[name];
  return <PhosphorIcon aria-hidden="true" color="currentColor" size={size} weight="regular" />;
}



