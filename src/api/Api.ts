/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface OxygenationDegreeCardDto {
  /** @example 4 */
  id: number;
  /** @example "Тяжёлая степень" */
  degreeName: string;
  description: string | null;
  /** @example "" */
  imageUrl: string;
  /** @example "" */
  videoUrl: string;
  /** @example 100 */
  pfRatioUpperBound: number | null;
  /** @example 45 */
  mortalityRate: number | null;
  /** @example 2 */
  likesCount: number;
  /** @example 0 */
  isCreator: 0 | 1;
}

export interface OxygenationDegreeResponseDto {
  /** @example 4 */
  id: number;
  /** @example "Тяжёлая степень" */
  degreeName: string;
  description: string | null;
  /** @example "" */
  imageUrl: string;
  /** @example "" */
  videoUrl: string;
  /** @example 100 */
  pfRatioUpperBound: number | null;
  /** @example 45 */
  mortalityRate: number | null;
}

export interface OxygenationDegreeFeedDto {
  /** @example 4 */
  id: number;
  /** @example "Тяжёлая степень" */
  degreeName: string;
  description: string | null;
  /** @example "" */
  imageUrl: string;
  /** @example "" */
  videoUrl: string;
  /** @example 100 */
  pfRatioUpperBound: number | null;
  /** @example 45 */
  mortalityRate: number | null;
  /** @example 2 */
  likesCount: number;
  /** @example 1 */
  isLiked: 0 | 1;
}

export interface PublishOxygenationDegreeDto {
  /** @example "Тяжёлая степень ОРДС: PaO2/FiO2 < 100 мм рт. ст. при ПДКВ не менее 5 см вод ст." */
  description: string;
  /** @example 100 */
  pfRatioUpperBound: number;
  /** @example 45 */
  mortalityRate: number;
}

export interface LikeOxygenationDegreeDto {
  /** @example 1 */
  isLiked: 0 | 1;
}

export interface RegisterDoctorDto {
  /** @example "orlov" */
  login: string;
  /** @example "doctor6" */
  password: string;
  /** @example "Орлов Сергей Николаевич" */
  fullName: string;
}

export interface DoctorResponseDto {
  /** @example 1 */
  id: number;
  /** @example "sokolova" */
  login: string;
  /** @example "Соколова Анна Викторовна" */
  fullName: string;
}

export interface LoginDoctorDto {
  /** @example "sokolova" */
  login: string;
  /** @example "doctor1" */
  password: string;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from 'axios';
import axios from 'axios';

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams extends Omit<
  AxiosRequestConfig,
  'data' | 'params' | 'url' | 'responseType'
> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  'body' | 'method' | 'query' | 'path'
>;

export interface ApiConfig<SecurityDataType = unknown> extends Omit<
  AxiosRequestConfig,
  'data' | 'cancelToken'
> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = 'application/json',
  JsonApi = 'application/vnd.api+json',
  FormData = 'multipart/form-data',
  UrlEncoded = 'application/x-www-form-urlencoded',
  Text = 'text/plain',
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>['securityWorker'];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || '',
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === 'object' && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === 'boolean' ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === 'object'
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== 'string'
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { 'Content-Type': type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title API индекса оксигенации
 * @version 4.0
 * @contact
 *
 * Степени оксигенации и врачи. Методы врача требуют входа: POST /api/doctors/login ставит куку sessionId
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  oxygenationDegrees = {
    /**
     * No description
     *
     * @tags Степени оксигенации
     * @name GetOxygenationDegrees
     * @summary Список опубликованных степеней с фильтром
     * @request GET:/api/oxygenation-degrees
     */
    getOxygenationDegrees: (
      query?: {
        /** @example 200 */
        maxPfRatio?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<OxygenationDegreeCardDto[], any>({
        path: `/api/oxygenation-degrees`,
        method: 'GET',
        query: query,
        format: 'json',
        ...params,
      }),

    /**
     * No description
     *
     * @tags Степени оксигенации
     * @name CreateOxygenationDegree
     * @summary Добавление черновика с фото и видео
     * @request POST:/api/oxygenation-degrees
     * @secure
     */
    createOxygenationDegree: (
      data: {
        /** @example "Тяжёлая степень" */
        degreeName: string;
        /** @format binary */
        image?: File;
        /** @format binary */
        video?: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<OxygenationDegreeResponseDto, any>({
        path: `/api/oxygenation-degrees`,
        method: 'POST',
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: 'json',
        ...params,
      }),

    /**
     * No description
     *
     * @tags Степени оксигенации
     * @name GetOxygenationDegreeDraft
     * @summary Черновик текущего врача
     * @request GET:/api/oxygenation-degrees/draft
     * @secure
     */
    getOxygenationDegreeDraft: (params: RequestParams = {}) =>
      this.request<OxygenationDegreeResponseDto, any>({
        path: `/api/oxygenation-degrees/draft`,
        method: 'GET',
        secure: true,
        format: 'json',
        ...params,
      }),

    /**
     * No description
     *
     * @tags Степени оксигенации
     * @name GetOxygenationDegreeFeed
     * @summary Степень в ленте, next=true - следующая
     * @request GET:/api/oxygenation-degrees/feed/{id}
     */
    getOxygenationDegreeFeed: (
      id: number,
      query: {
        next: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<OxygenationDegreeFeedDto, any>({
        path: `/api/oxygenation-degrees/feed/${id}`,
        method: 'GET',
        query: query,
        format: 'json',
        ...params,
      }),

    /**
     * No description
     *
     * @tags Степени оксигенации
     * @name PublishOxygenationDegree
     * @summary Публикация своего черновика
     * @request PUT:/api/oxygenation-degrees/{id}
     * @secure
     */
    publishOxygenationDegree: (
      id: number,
      data: PublishOxygenationDegreeDto,
      params: RequestParams = {},
    ) =>
      this.request<OxygenationDegreeResponseDto, any>({
        path: `/api/oxygenation-degrees/${id}`,
        method: 'PUT',
        body: data,
        secure: true,
        type: ContentType.Json,
        format: 'json',
        ...params,
      }),

    /**
     * No description
     *
     * @tags Степени оксигенации
     * @name DeleteOxygenationDegree
     * @summary Логическое удаление своей степени
     * @request DELETE:/api/oxygenation-degrees/{id}
     * @secure
     */
    deleteOxygenationDegree: (id: number, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/oxygenation-degrees/${id}`,
        method: 'DELETE',
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Степени оксигенации
     * @name LikeOxygenationDegree
     * @summary Лайк текущего врача: 1 - поставить, 0 - отменить
     * @request POST:/api/oxygenation-degrees/{id}/like
     * @secure
     */
    likeOxygenationDegree: (
      id: number,
      data: LikeOxygenationDegreeDto,
      params: RequestParams = {},
    ) =>
      this.request<OxygenationDegreeFeedDto, any>({
        path: `/api/oxygenation-degrees/${id}/like`,
        method: 'POST',
        body: data,
        secure: true,
        type: ContentType.Json,
        format: 'json',
        ...params,
      }),
  };
  doctors = {
    /**
     * No description
     *
     * @tags Врачи
     * @name RegisterDoctor
     * @summary Регистрация врача
     * @request POST:/api/doctors
     */
    registerDoctor: (data: RegisterDoctorDto, params: RequestParams = {}) =>
      this.request<DoctorResponseDto, any>({
        path: `/api/doctors`,
        method: 'POST',
        body: data,
        type: ContentType.Json,
        format: 'json',
        ...params,
      }),

    /**
     * No description
     *
     * @tags Врачи
     * @name LoginDoctor
     * @summary Вход врача, ставит куку sessionId
     * @request POST:/api/doctors/login
     */
    loginDoctor: (data: LoginDoctorDto, params: RequestParams = {}) =>
      this.request<DoctorResponseDto, any>({
        path: `/api/doctors/login`,
        method: 'POST',
        body: data,
        type: ContentType.Json,
        format: 'json',
        ...params,
      }),

    /**
     * No description
     *
     * @tags Врачи
     * @name LogoutDoctor
     * @summary Выход врача
     * @request POST:/api/doctors/logout
     * @secure
     */
    logoutDoctor: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/doctors/logout`,
        method: 'POST',
        secure: true,
        ...params,
      }),
  };
}
