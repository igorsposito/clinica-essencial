'use client';

import { useState } from 'react';
import { MapPin, Phone, MessageCircle, Navigation, Compass } from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn/FadeIn';
import styles from './Units.module.css';

interface Unit {
  id: string;
  badge: string;
  name: string;
  address: string;
  phones: string;
  whatsappLink: string;
  mapEmbedUrl: string;
  directionsUrl: string;
}

const UNITS_DATA: Unit[] = [
  {
    id: 'recreio',
    badge: 'Unidade Matriz',
    name: 'Centro Médico Otávio Santos',
    address: 'Av. Otávio Santos, nº 227 - Recreio - Salas 104 e 106 (CEP: 45020-750)',
    phones: '(77) 3421-9638 / (77) 98825-6084',
    whatsappLink: 'https://wa.me/5577988256084?text=Olá!%20Gostaria%20de%20agendar%20na%20unidade%20Recreio.',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3856.488319323101!2d-40.8389!3d-14.8532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7463a56cfa6fb69%3A0x1!2sAv.%20Ot%C3%A1vio%20Santos%2C%20227%20-%20Recreio%2C%20Vit%C3%B3ria%20da%20Conquista%20-%20BA!5e0!3m2!1spt-BR!2sbr!4v1710000000000',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Av.+Otavio+Santos,+227+-+Recreio,+Vitoria+da+Conquista+-+BA',
  },
  {
    id: 'candeias',
    badge: '2ª Unidade',
    name: 'Candeias Medical Center',
    address: 'Av. Jorge Teixeira, nº 29 - Candeias - Salas 305 e 306 (CEP: 45028-135)',
    phones: '(77) 3421-9638 / (77) 99976-4547',
    whatsappLink: 'https://wa.me/5577999764547?text=Olá!%20Gostaria%20de%20agendar%20na%20unidade%20Candeias.',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3856.421119323101!2d-40.8251!3d-14.8580!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7463b123456789%3A0x2!2sAv.%20Jorge%20Teixeira%2C%2029%20-%20Candeias%2C%20Vit%C3%B3ria%20da%20Conquista%20-%20BA!5e0!3m2!1spt-BR!2sbr!4v1710000000000',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Av.+Jorge+Teixeira,+29+-+Candeias,+Vitoria+da+Conquista+-+BA',
  },
];

export default function Units() {
  const [selectedUnit, setSelectedUnit] = useState<Unit>(UNITS_DATA[0]);

  return (
    <section id="unidades" className={styles.section}>
      <div className={styles.container}>
        <FadeIn direction="up">
          <div className={styles.headerText}>
            <span className={styles.subtitle}>Estrutura e Localização</span>
            <h2 className={styles.title}>Nossas Unidades</h2>
          </div>
        </FadeIn>

        <div className={styles.contentGrid}>
          {/* Esquerda: Cards Selecionáveis */}
          <div className={styles.unitsList}>
            {UNITS_DATA.map((unit) => {
              const isActive = selectedUnit.id === unit.id;
              return (
                <div
                  key={unit.id}
                  onClick={() => setSelectedUnit(unit)}
                  className={`${styles.unitCard} ${isActive ? styles.unitCardActive : ''}`}
                >
                  <div>
                    <span className={styles.badge}>{unit.badge}</span>
                    <h3 className={styles.unitName}>{unit.name}</h3>

                    <div className={styles.infoRow}>
                      <MapPin className={styles.infoIcon} />
                      <span>{unit.address}</span>
                    </div>

                    <div className={styles.infoRow}>
                      <Phone className={styles.infoIcon} />
                      <span>{unit.phones}</span>
                    </div>
                  </div>

                  <a
                    href={unit.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.whatsappBtn}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MessageCircle size={18} />
                    <span>Falar com esta Unidade</span>
                  </a>
                </div>
              );
            })}
          </div>

          {/* Direita: Moldura do Mapa + Botão Traçar Rota Embaixo */}
          <div style={{ height: '100%' }}>
            <FadeIn direction="up" delay={0.2}>
              <div className={styles.mapFrame}>
                <div className={styles.mapHeader}>
                  <div className={styles.mapHeaderTitle}>
                    <Navigation className={styles.mapHeaderIcon} />
                    <span>Visualizando: {selectedUnit.name}</span>
                  </div>
                </div>

                <div className={styles.mapWrapper}>
                  <iframe
                    src={selectedUnit.mapEmbedUrl}
                    className={styles.mapIframe}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Mapa da unidade ${selectedUnit.name}`}
                  />
                </div>

                <a
                  href={selectedUnit.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.routeBtn}
                >
                  <Compass size={18} />
                  <span>Traçar Rota no Google Maps</span>
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}