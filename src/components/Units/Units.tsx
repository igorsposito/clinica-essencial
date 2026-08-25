'use client';

import { MapPin, Phone, Building } from 'lucide-react';
import { UNITS_DATA } from '@/data/units';
import FadeIn from '@/components/ui/FadeIn/FadeIn';
import styles from './Units.module.css';

export default function Units() {
  return (
    <section id="unidades" className={styles.section}>
      <div className={styles.container}>
        <FadeIn direction="up">
          <div className={styles.headerText}>
            <span className={styles.subtitle}>Estrutura e Localização</span>
            <h2 className={styles.title}>Nossas Unidades</h2>
          </div>
        </FadeIn>

        <div className={styles.grid}>
          {UNITS_DATA.map((unit, index) => {
            const whatsappUrl = `https://wa.me/${unit.whatsapp}?text=Olá!%20Gostaria%20de%20informações%20sobre%20atendimento%20na%20${encodeURIComponent(unit.name)}.`;

            return (
              <FadeIn key={unit.id} delay={index * 0.2} direction="up">
                <div className={styles.card}>
                  <span className={styles.unitBadge}>{unit.name}</span>
                  <h3 className={styles.unitName}>{unit.building}</h3>

                  <div className={styles.infoList}>
                    <div className={styles.infoItem}>
                      <MapPin size={18} className={styles.icon} />
                      <span>{unit.address} - {unit.rooms} (CEP: {unit.cep})</span>
                    </div>
                    <div className={styles.infoItem}>
                      <Phone size={18} className={styles.icon} />
                      <span>{unit.phones.join(' / ')}</span>
                    </div>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionBtn}
                  >
                    Falar com esta Unidade
                  </a>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}