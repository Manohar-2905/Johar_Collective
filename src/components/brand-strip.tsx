import Image from "next/image";
import { JharkhandMotif } from "./jharkhand-pattern";
import styles from "./brand-strip.module.css";

const brands = [
  { name: "Van Heusen", file: "van-heusen.png", width: 162, height: 29 },
  { name: "Sunfeast Mom\u2019s Magic", file: "moms-magic.jpg", width: 800, height: 800 },
  { name: "Senco", file: "senco.png", width: 2347, height: 930 },
  { name: "BIBA", file: "biba.png", width: 120, height: 29 },
  { name: "Red Label Instant Chai", file: "red-label.jpg", width: 820, height: 569 },
  { name: "CreamBell", file: "cream-bell.png", width: 2100, height: 2100 },
  { name: "KFC", file: "kfc.png", width: 3840, height: 2160 },
  { name: "Astrotalk", file: "astrotalk.png", width: 96, height: 96 },
  { name: "Himalaya", file: "himalaya.png", width: 512, height: 501 },
  { name: "DYP", file: "", width: 0, height: 0 },
  { name: "BharatMatrimony", file: "bharat-matrimony.png", width: 3334, height: 1068 },
];

export function BrandStrip() {
  return (
    <section className={styles.strip} aria-labelledby="brands-heading">
      <div className={styles.heading}>
        <JharkhandMotif kind="flower" />
        <h2 id="brands-heading">Featured <em>brands</em></h2>
      </div>
      <div className={styles.viewport} tabIndex={0} role="group" aria-label="Brand list. Focus to pause scrolling.">
        <div className={styles.track}>
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {brands.map(({ name, file, width, height }) => (
                <li key={name}>
                  <div className={styles.mark} data-brand={file}>
                    {file ? (
                      <Image src={`/images/brands/${file}`} alt="" width={width} height={height} sizes="160px" />
                    ) : <strong>{name}</strong>}
                  </div>
                  {file && <span>{name}</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
