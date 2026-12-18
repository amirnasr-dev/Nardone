import { Link } from "@tanstack/react-router";
import Icon from "./Icon";

export function LoadError({ retry, inline = false }: { retry: () => void; inline?: boolean }) {
  const Title = inline ? "strong" : "h1";
  return (
    <div className="feedback" role="alert">
      <Icon name="warning" size={32} />
      <Title>فهرست کالاها بارگذاری نشد</Title>
      <p>اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.</p>
      <button className="button" type="button" onClick={retry}>تلاش دوباره</button>
    </div>
  );
}

export function Missing({ title }: { title: string }) {
  return (
    <div className="feedback">
      <Icon name="search" size={40} />
      <h1>{title}</h1>
      <p>می‌توانید نام کالا را جست‌وجو کنید یا از صفحهٔ اصلی شروع کنید.</p>
      <Link to="/" className="button">بازگشت به خانه <Icon name="left" /></Link>
    </div>
  );
}

export function HomeLink() {
  return <Link to="/" className="text-link"><Icon name="right" size={18} />بازگشت به خانه</Link>;
}
