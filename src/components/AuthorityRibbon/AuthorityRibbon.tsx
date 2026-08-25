import { UserCheck, MapPin, CreditCard, Stethoscope } from 'lucide-react';
import styles from './AuthorityRibbon.module.css';

export default function AuthorityRibbon() {
  const metrics = [
    { icon: UserCheck, title: 'Corpo Médico', subtitle: '4 Especialistas' },
    { icon: MapPin, title: '2 Unidades', subtitle: 'Recreio e Candeias' },
    { icon: CreditCard, title: '11+ Convênios', subtitle: 'Planos Atendidos' },
    { icon: Stethoscope, title: 'Exames', subtitle: 'Diagnóstico no Local' },
  ];

  return (
    <div className={styles.ribbon}>
      <div className={styles.container}>
        {metrics.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className={styles.item}>
              <div className={styles.iconWrapper}>
                <Icon size={24} />
              </div>
              <div className={styles.info}>
                <span className={styles.number}>{item.title}</span>
                <span className={styles.label}>{item.subtitle}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}