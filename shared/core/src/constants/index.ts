import { RequestBodyEnum } from '@/enums';

const IN_BROWSER = typeof window !== 'undefined';

const MediaTypes = {
  [RequestBodyEnum.FORM_DATA]: 'multipart/form-data',
  [RequestBodyEnum.FORM_URLENCODED]: 'application/x-www-form-urlencoded',
  [RequestBodyEnum.JSON]: 'application/json',
};

const ContentTypes: Record<string, Record<string, string>> = {
  [RequestBodyEnum.FORM_DATA]: { 'Content-Type': MediaTypes[RequestBodyEnum.FORM_DATA] },
  [RequestBodyEnum.FORM_URLENCODED]: { 'Content-Type': MediaTypes[RequestBodyEnum.FORM_URLENCODED] },
  [RequestBodyEnum.JSON]: { 'Content-Type': MediaTypes[RequestBodyEnum.JSON] },
};

export { IN_BROWSER, ContentTypes, MediaTypes };
