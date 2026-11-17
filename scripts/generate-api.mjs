import { resolve } from 'path';
import { generateApi } from 'swagger-typescript-api';

// Кодогенерация клиента веб-сервиса по описанию Swagger (OpenAPI).
// Веб-сервис должен быть запущен: NestJS отдаёт описание по адресу /api-json.
// Результат - файл src/api/Api.ts: типы DTO и методы на axios
await generateApi({
  fileName: 'Api.ts',
  output: resolve(process.cwd(), './src/api'),
  url: 'http://localhost:3000/api-json',
  httpClientType: 'axios',
  // адреса начинаются с /api/<домен>/..., модуль клиента называется по домену:
  // api.oxygenationDegrees и api.doctors
  moduleNameIndex: 1,
  hooks: {
    // NestJS называет операцию «Контроллер_метод»: оставляем имя метода
    // контроллера, оно уже по теме - getOxygenationDegrees, likeOxygenationDegree
    onFormatRouteName: (routeInfo) => routeInfo.operationId.split('_')[1],
  },
});
