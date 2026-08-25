'use client';

import Image from 'next/image';
import { DOCTORS_DATA } from '@/data/doctors';
import FadeIn from '@/components/ui/FadeIn/FadeIn';
import styles from './Doctors.module.css';

export default function Doctors() {
  return (
    <section id="corpo-clinico" className={styles.doctorsSection}>
      <div className={styles.container}>
        <FadeIn direction="up">
          <div className={styles.headerText}>
            <span className={styles.subtitle}>Especialistas Dedicados</span>
            <h2 className={styles.title}>Nosso Corpo Médico</h2>
          </div>
        </FadeIn>

        <div className={styles.grid}>
          {DOCTORS_DATA.map((doctor, index) => {
            const whatsappUrl = `https://wa.me/5577988256084?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta%20com%20${encodeURIComponent(doctor.name)}.`;

            return (
              <FadeIn key={doctor.id} delay={index * 0.15} direction="up">
                <div className={styles.card}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className={styles.doctorImage}
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.doctorName}>{doctor.name}</h3>
                    <span className={styles.doctorRole}>{doctor.role}</span>
                    <p className={styles.doctorDesc}>{doctor.specialty}</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cardBtn}
                    >
                      Agendar Consulta
                    </a>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}