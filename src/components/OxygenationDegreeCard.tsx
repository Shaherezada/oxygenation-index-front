import type { FC } from 'react';
import { Card } from 'react-bootstrap';
import { DEFAULT_IMAGE } from '../modules/defaultMedia';

interface Props {
  degreeName: string;
  imageUrl: string;
  pfRatioUpperBound: number | null;
  likesCount: number;
  onClick: () => void;
}

// карточка плитки; клик по ней открывает ленту с этой степени
export const OxygenationDegreeCard: FC<Props> = ({
  degreeName,
  imageUrl,
  pfRatioUpperBound,
  likesCount,
  onClick,
}) => (
  <Card className="degree-card" onClick={onClick}>
    {/* пустое поле imageUrl - изображение по умолчанию из проекта */}
    <Card.Img
      className="degree-card__image"
      src={imageUrl || DEFAULT_IMAGE}
      alt={degreeName}
    />
    <Card.Body className="degree-card__body">
      <Card.Title className="degree-card__name">{degreeName}</Card.Title>
      <div className="degree-card__footer">
        {/* поле предметной области, по которому работает фильтр */}
        <span className="chip">PaO₂/FiO₂ ⩽ {pfRatioUpperBound}</span>
        {/* количество добавлений в избранное */}
        <span className="degree-card__likes" title="В избранном у врачей">
          <svg
            className="degree-card__like-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21Z"
              fill="currentColor"
            />
          </svg>
          {likesCount}
        </span>
      </div>
    </Card.Body>
  </Card>
);
