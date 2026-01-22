export type TApiResoponse<T> = {
  data: T,
  status: number,
  statusText: string,
  headers: any,
  config: any,
  request: any
}