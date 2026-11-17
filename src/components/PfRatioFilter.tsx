import type { FC } from 'react';
import { Button, Form } from 'react-bootstrap';

// деления шкалы слайдера, мм рт. ст.
const PF_RATIO_SCALE = [100, 200, 300, 400, 500];

interface Props {
  value: number;
  setValue: (value: number) => void;
  onSubmit: () => void;
  disabled: boolean;
}

// Фильтр плитки: слайдер верхней границы индекса PaO2/FiO2 и кнопка «Найти».
// Значение хранится в Redux, страница передаёт его сюда через props
export const PfRatioFilter: FC<Props> = ({
  value,
  setValue,
  onSubmit,
  disabled,
}) => (
  <Form
    className="filter"
    onSubmit={(event) => {
      // без этого браузер отправил бы форму и перезагрузил страницу
      event.preventDefault();
      onSubmit();
    }}
  >
    <Form.Label className="filter__label" htmlFor="maxPfRatio">
      Индекс PaO₂/FiO₂ не выше <span className="filter__value">{value}</span> мм
      рт. ст.
    </Form.Label>
    <div className="filter__row">
      <div className="filter__slider">
        <Form.Range
          id="maxPfRatio"
          min={PF_RATIO_SCALE[0]}
          max={PF_RATIO_SCALE[PF_RATIO_SCALE.length - 1]}
          step={PF_RATIO_SCALE[1] - PF_RATIO_SCALE[0]}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
        />
        <div className="filter__scale">
          {PF_RATIO_SCALE.map((mark) => (
            <span key={mark} className="filter__mark">
              {mark}
            </span>
          ))}
        </div>
      </div>
      {/* пока идёт запрос, кнопка заблокирована */}
      <Button type="submit" disabled={disabled}>
        Найти
      </Button>
    </div>
  </Form>
);
