export enum HttpMethodEnum {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
  PATCH = "PATCH",
}

export enum RequestBodyEnum {
  NONE = "none",
  FORM_DATA = "form-data",
  FORM_URLENCODED = "x-www-form-urlencoded",
  TEXT = "text",
  JSON = "json",
  HTML = "html",
  XML = "xml",
}

export const MediaTypes = {
  [RequestBodyEnum.FORM_DATA]: "multipart/form-data",
  [RequestBodyEnum.FORM_URLENCODED]: "application/x-www-form-urlencoded",
  [RequestBodyEnum.JSON]: "application/json",
};
