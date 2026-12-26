import { site } from "@/lib/site";
import { AppStoreBadge } from "./AppStoreBadge";
import { PlayBadge } from "./PlayBadge";
import styles from "./StoreBadges.module.css";

/** A button for each store the app is public in, or "coming soon" before the first launch. */
export function StoreBadges() {
  if (!site.appStoreLive && !site.playStoreLive) {
    return <span className="badge badge-outline">Çok yakında App Store ve Google Play’de</span>;
  }
  return (
    <div className={styles.row}>
      {site.appStoreLive && <AppStoreBadge />}
      {site.playStoreLive && <PlayBadge />}
    </div>
  );
}
