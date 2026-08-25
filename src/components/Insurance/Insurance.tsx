'use client';

import Image from 'next/image';
import { INSURANCE_DATA } from '@/data/insurance';
import FadeIn from '@/components/ui/FadeIn/FadeIn';
import styles from './Insurance.module.css';

export default function Insurance() {
  return (
    <section id="convenios" className={styles.section}>
      <div className={styles.container}>
        <FadeIn direction="up">
          <div className={styles.headerText}>
            <span className={styles.subtitle}>Facilidade e Acesso</span>
            <h2 className={styles.title}>Convênios Atendidos</h2>
          </div>
        </FadeIn>

        <div className={styles.grid}>
          {INSURANCE_DATA.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.05} direction="up">
              <div className={styles.logoCard} title={item.name}>
                {item.logoUrl ? (
                  <Image
                    src={item.logoUrl}
                    alt={`Logo do convênio ${item.name}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 15vw"
                    className={styles.logoImage}
                  />
                ) : (
                  <span>{item.name}</span>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}