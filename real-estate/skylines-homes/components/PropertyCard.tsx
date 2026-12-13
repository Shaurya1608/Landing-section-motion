'use client';

import React, { forwardRef } from 'react';
import type { PropertyCardItem } from '@/config/veraneConfig';

export interface PropertyCardProps {
  card: PropertyCardItem;
  index: number;
  sheetUrl: string;
}

const PropertyCard = forwardRef<HTMLElement, PropertyCardProps>(function PropertyCard(
  { card, index, sheetUrl },
  ref
) {
  return (
    <article className="t-layer card" id={card.id} data-idx={index} ref={ref}>
      <div
        className={`card-photo ${card.quadrantClass}`}
        style={{ backgroundImage: `url('${sheetUrl}')` }}
      />
      <div className="card-row">
        <div className="card-meta">
          <div className="card-title">{card.title}</div>
          <div className="card-sub">{card.subtitle}</div>
        </div>
        <div className="card-price">{card.price}</div>
      </div>
      <div className="card-specs">
        <span className="spec-item">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M2 12V7.5C2 6.7 2.7 6 3.5 6H12.5C13.3 6 14 6.7 14 7.5V12M2 10H14M4 6V4.5C4 3.9 4.4 3.5 5 3.5H11C11.6 3.5 12 3.9 12 4.5V6"
              stroke="#9c9bb0"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {card.beds}
        </span>
        <span className="spec-item">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M2.5 8.5H13.5V10C13.5 11.7 12.2 13 10.5 13H5.5C3.8 13 2.5 11.7 2.5 10V8.5ZM4 8.5V4.5C4 3.7 4.7 3 5.5 3C6.3 3 7 3.7 7 4.5"
              stroke="#9c9bb0"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {card.baths}
        </span>
        <span className="spec-item">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M2.5 7.2L8 2.5L13.5 7.2V13C13.5 13.3 13.3 13.5 13 13.5H3C2.7 13.5 2.5 13.3 2.5 13V7.2Z"
              stroke="#9c9bb0"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {card.area}
        </span>
      </div>
    </article>
  );
});

export default PropertyCard;
