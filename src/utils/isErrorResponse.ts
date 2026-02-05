import type {
  DefaultApiResponse,
  ErrorResponse,
} from '@/types/defaultApiResponse.type';

export function isErrorResponse<T, K>(
  response: DefaultApiResponse<T, K>,
): response is ErrorResponse {
  return response.data === null && typeof response.error === 'object';
}
