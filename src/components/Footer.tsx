import type { Category, Shop } from "../types";
import { formatPrice } from "../utils/format";
import { SHOP_PROFILE } from "../shop-profile";
import Icon from "./Icon";
import StoreLink from "./StoreLink";

export default function Footer({ shop, categories }: { shop: Shop | null; categories: Category[] }) {
  const help = shop && new Map([
    ["شیوه ارسال", `هزینهٔ ارسال ${formatPrice(shop.deliveryFee)} است. ارسال برای خرید بالای ${formatPrice(shop.freeDeliveryOver)} رایگان است.`],
    ["پرسش‌های پرتکرار", "آیا خرید واقعی است؟ خیر. تسویه‌حساب آزمایشی است و پرداختی انجام نمی‌شود."],
  ]);

  return (
    <footer id="contact" tabIndex={-1}>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{SHOP_PROFILE.name}</h2>
            <p>{shop?.about}</p>
            <p>{SHOP_PROFILE.address}</p>
            <bdi dir="ltr">{SHOP_PROFILE.phone}</bdi>
          </div>
          {categories.length > 0 && (
            <div>
              <h2>دسته‌بندی‌ها</h2>
              <ul>
                {categories.map((category) => (
                  <li key={category.id}><StoreLink href={`#${category.slug}`}>{category.name}</StoreLink></li>
                ))}
              </ul>
            </div>
          )}
          {shop && (
            <>
              <div>
                <h2>راهنما</h2>
                {shop.help.map(({ label, href }) => href && href !== "#"
                  ? <StoreLink href={href} key={href + label}>{label}</StoreLink>
                  : <details key={label}>
                      <summary>{label}<Icon name="down" size={16} /></summary>
                      <p>{help?.get(label) ?? "اطلاعات این بخش هنوز در فروشگاه درج نشده است."}</p>
                    </details>
                )}
              </div>
              <div>
                <h2>ساعت کاری</h2>
                {shop.schedule.map((slot) => (
                  <p key={slot.days}>{slot.days}، {slot.time}</p>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="footer-bottom">
          <p>{SHOP_PROFILE.copyright}</p>
          <button type="button" className="text-link" onClick={() => {
            document.querySelector<HTMLElement>(".brand")?.focus({ preventScroll: true });
            window.scrollTo({ top: 0 });
          }}>بازگشت به بالا <Icon name="up" size={18} /></button>
        </div>
      </div>
    </footer>
  );
}
