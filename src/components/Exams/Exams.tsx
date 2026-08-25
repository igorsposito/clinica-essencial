'use client';

import { Activity, Search, ShieldCheck, Stethoscope } from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn/FadeIn';
import styles from './Exams.module.css';

export default function Exams() {
  const examsList = [
    {
      icon: Search,
      title: 'Colonoscopia',
      description: 'Exame endoscópico para avaliação detalhada e prevenção de patologias do intestino grosso.',
    },
    {
      icon: Activity,
      title: 'Endoscopia',
      description: 'Visualização do trato digestivo superior (esôfago, estômago e duodeno) com alta precisão.',
    },
    {
      icon: Stethoscope,
      title: 'Retossigmoidoscopia',
      description: 'Avaliação diagnóstica rápida e segura do reto e da porção final do cólon.',
    },
    {
      icon: ShieldCheck,
      title: 'Manometria Anorretal',
      description: 'Exame funcional moderno para avaliar as pressões e a coordenação dos músculos anorretais.',
    },
  ];

  return (
    <section id="exames" className={styles.section}>
      <div className={styles.container}>
        <FadeIn direction="up">
          <div className={styles.headerText}>
            <span className={styles.subtitle}>Tecnologia e Precisão</span>
            <h2 className={styles.title}>Exames Realizados</h2>
          </div>
        </FadeIn>

        <div className={styles.grid}>
          {examsList.map((exam, index) => {
            const Icon = exam.icon;
            return (
              <FadeIn key={index} delay={index * 0.1} direction="up">
                <div className={styles.card}>
                  <div className={styles.iconBox}>
                    <Icon size={24} />
                  </div>
                  <h3 className={styles.cardTitle}>{exam.title}</h3>
                  <p className={styles.cardDesc}>{exam.description}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}