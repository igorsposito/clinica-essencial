'use client';

import FadeIn from '@/components/ui/FadeIn/FadeIn';
import styles from './Specialties.module.css';

export default function Specialties() {
  const specialties = [
    {
      title: 'Endocrinologia',
      description: 'Tratamento e prevenção de distúrbios hormonais, metabolização, tireoide, diabetes e obesidade.',
    },
    {
      title: 'Coloproctologia',
      description: 'Diagnóstico e tratamento cirúrgico/clínico das patologias do intestino grosso, reto e ânus.',
    },
    {
      title: 'Gastroenterologia',
      description: 'Cuidados abrangentes para o trato digestivo, prevenindo e tratando doenças do estômago e esôfago.',
    },
  ];

  return (
    <section id="especialidades" className={styles.section}>
      <div className={styles.container}>
        <FadeIn direction="up">
          <div className={styles.headerText}>
            <span className="subtitle-logo">Áreas de Atuação</span>
            <h2 className={styles.title}>Especialidades Médicas</h2>
          </div>
        </FadeIn>

        <div className={styles.grid}>
          {specialties.map((item, index) => (
            <FadeIn key={index} delay={index * 0.15} direction="up">
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}