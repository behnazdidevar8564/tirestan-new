import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container notfound-inner">
        <span className="notfound-code">۴۰۴</span>
        <h1>صفحه مورد نظر پیدا نشد</h1>
        <p>ممکن است نشانی تغییر کرده باشد یا محصول از فهرست حذف شده باشد.</p>
        <div className="empty-actions">
          <Link href="/" className="btn btn-primary">
            <Icon name="chevron" size={16} /> بازگشت به خانه
          </Link>
          <Link href="/shop" className="btn btn-outline">
            مشاهده محصولات
          </Link>
        </div>
      </div>
    </section>
  );
}
