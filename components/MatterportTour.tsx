import styles from "./MatterportTour.module.css";

export default function MatterportTour({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  return (
    <div className={styles.frame}>
      <iframe
        src={url}
        title={title}
        allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
