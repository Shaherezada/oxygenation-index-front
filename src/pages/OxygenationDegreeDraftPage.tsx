import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import { Button, Form } from 'react-bootstrap';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  DEFAULT_IMAGE,
  DEFAULT_VIDEO,
  toMediaUrl,
} from '../modules/defaultMedia';
import { ROUTES } from '../Routes';
import { useAppDispatch, useAppSelector } from '../store';
import {
  createOxygenationDegreeDraft,
  getOxygenationDegreeDraft,
  publishOxygenationDegree,
} from '../store/oxygenationDegreesSlice';

// Добавление степени в два шага, как в веб-сервисе:
// 1) название, фото и видео - создаётся черновик;
// 2) описание, граница индекса и летальность - черновик публикуется
export const OxygenationDegreeDraftPage: FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { draft, loading } = useAppSelector(
    (state) => state.oxygenationDegrees,
  );
  const isAuthenticated = useAppSelector(
    (state) => state.doctor.isAuthenticated,
  );

  // поля первого шага
  const [degreeName, setDegreeName] = useState('');
  const [image, setImage] = useState<File>();
  const [video, setVideo] = useState<File>();
  // поля второго шага
  const [description, setDescription] = useState('');
  const [pfRatioUpperBound, setPfRatioUpperBound] = useState('');
  const [mortalityRate, setMortalityRate] = useState('');

  // превью выбранных файлов: временные адреса blob: внутри браузера
  const [imagePreview, setImagePreview] = useState('');
  const [videoPreview, setVideoPreview] = useState('');

  // событие выбора файла: запоминаем файл и сразу показываем его на странице
  const handleImageChange = (file?: File) => {
    setImage(file);
    setImagePreview(file ? URL.createObjectURL(file) : '');
  };
  const handleVideoChange = (file?: File) => {
    setVideo(file);
    setVideoPreview(file ? URL.createObjectURL(file) : '');
  };

  // монтирование: есть ли у врача черновик (404 - нет, будет первый шаг)
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(getOxygenationDegreeDraft());
    }
  }, [isAuthenticated, dispatch]);

  // страница только для врача: гость (и врач после F5) идёт на вход
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  // событие кнопки «Создать черновик»: форма с файлами уходит в thunk
  const handleCreate = (event: FormEvent) => {
    event.preventDefault();
    dispatch(createOxygenationDegreeDraft({ degreeName, image, video }));
  };

  // событие кнопки «Опубликовать»: после публикации - на плитку
  const handlePublish = async (event: FormEvent) => {
    event.preventDefault();
    if (draft) {
      await dispatch(
        publishOxygenationDegree({
          id: draft.id,
          description,
          pfRatioUpperBound: Number(pfRatioUpperBound),
          mortalityRate: Number(mortalityRate),
        }),
      ).unwrap();
      navigate(ROUTES.GRID);
    }
  };

  return (
    <section className="degree-draft">
      <h1 className="degree-draft__title">Добавление степени</h1>

      {!draft ? (
        <Form className="degree-draft__form" onSubmit={handleCreate}>
          <fieldset className="degree-draft__block">
            <legend className="degree-draft__legend">Медиафайлы степени</legend>

            {/* выбор файла кликом по превью: файл сразу виден на странице */}
            <Form.Group>
              <Form.Label>Изображение</Form.Label>
              <label className="degree-draft__picker">
                <img
                  className="degree-draft__preview"
                  src={imagePreview || DEFAULT_IMAGE}
                  alt="Изображение степени"
                />
                <span className="degree-draft__hint">
                  {image ? 'Файл выбран' : 'Нажмите, чтобы выбрать фото'}
                </span>
                <input
                  className="degree-draft__file"
                  type="file"
                  accept="image/*"
                  onChange={(event) =>
                    handleImageChange(event.target.files?.[0])
                  }
                />
              </label>
            </Form.Group>

            <Form.Group>
              <Form.Label>Видео</Form.Label>
              <label className="degree-draft__picker">
                <video
                  className="degree-draft__preview"
                  src={videoPreview || DEFAULT_VIDEO}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                <span className="degree-draft__hint">
                  {video ? 'Файл выбран' : 'Нажмите, чтобы выбрать видео'}
                </span>
                <input
                  className="degree-draft__file"
                  type="file"
                  accept="video/*"
                  onChange={(event) =>
                    handleVideoChange(event.target.files?.[0])
                  }
                />
              </label>
            </Form.Group>
          </fieldset>

          <fieldset className="degree-draft__block">
            <legend className="degree-draft__legend">
              Описание и параметры
            </legend>
            <Form.Group controlId="degreeName">
              <Form.Label>Название степени</Form.Label>
              <Form.Control
                value={degreeName}
                onChange={(event) => setDegreeName(event.target.value)}
                maxLength={100}
                required
              />
            </Form.Group>
          </fieldset>

          <Button type="submit" disabled={loading}>
            Далее
          </Button>
        </Form>
      ) : (
        <Form className="degree-draft__form" onSubmit={handlePublish}>
          {/* черновик уже в веб-сервисе: файлы из MinIO через прокси */}
          <fieldset className="degree-draft__block">
            <legend className="degree-draft__legend">Медиафайлы степени</legend>
            <img
              className="degree-draft__preview"
              src={toMediaUrl(draft.imageUrl, DEFAULT_IMAGE)}
              alt={draft.degreeName}
            />
            <video
              className="degree-draft__preview"
              src={toMediaUrl(draft.videoUrl, DEFAULT_VIDEO)}
              autoPlay
              muted
              loop
              playsInline
            />
          </fieldset>

          <fieldset className="degree-draft__block">
            <legend className="degree-draft__legend">
              Описание и параметры
            </legend>
            <Form.Group controlId="degreeName">
              <Form.Label>Название степени</Form.Label>
              <Form.Control value={draft.degreeName} disabled />
            </Form.Group>
            <Form.Group controlId="description">
              <Form.Label>Описание</Form.Label>
              <Form.Control
                as="textarea"
                rows={6}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={1000}
                required
              />
            </Form.Group>
            <Form.Group controlId="pfRatioUpperBound">
              <Form.Label>
                Верхняя граница индекса PaO₂/FiO₂, мм рт. ст.
              </Form.Label>
              <Form.Control
                type="number"
                min={1}
                max={500}
                value={pfRatioUpperBound}
                onChange={(event) => setPfRatioUpperBound(event.target.value)}
                required
              />
            </Form.Group>
            <Form.Group controlId="mortalityRate">
              <Form.Label>Госпитальная летальность, %</Form.Label>
              <Form.Control
                type="number"
                min={0}
                max={100}
                value={mortalityRate}
                onChange={(event) => setMortalityRate(event.target.value)}
                required
              />
            </Form.Group>
          </fieldset>

          <Button type="submit" disabled={loading}>
            Опубликовать
          </Button>
        </Form>
      )}
    </section>
  );
};
