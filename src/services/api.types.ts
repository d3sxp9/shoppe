import type {
  DefaultApiResponse,
  SuccessResponse,
} from '@/types/defaultApiResponse.type';
import type { PopulatedSlide } from '@/types/populatedSlide.type';
import type { Pagination } from '@/types/pagination.type';
import type { FiltersParams } from '@/types/filtersParams.type';
import type { Product } from '@/types/product.type';
import type { PopulatedProduct } from '@/types/populatedProduct.type';
import type { PostReviewPayload } from '@/types/postReviewPayload.type';
import type { ProductReview } from '@/types/productReview.type';

export type GetSlidesResponse = DefaultApiResponse<
  PopulatedSlide[],
  { pagination: Pagination }
>;

export type GetSlidesResult = SuccessResponse<
  PopulatedSlide[],
  { pagination: Pagination }
>;

export type GetSlidesFn = () => Promise<GetSlidesResult>;

export type GetCatalogResponse = DefaultApiResponse<
  Product[],
  { pagination: Pagination }
>;

export type GetCatalogResult = SuccessResponse<
  Product[],
  { pagination: Pagination }
>;

export type GetCatalogFn = (
  params?: Partial<FiltersParams>,
) => Promise<GetCatalogResult>;

export type GetProductInfoResponse = DefaultApiResponse<PopulatedProduct>;

export type GetProductInfoResult = SuccessResponse<PopulatedProduct>;

export type GetProductInfoFn = ({
  documentId,
}: {
  documentId: string;
}) => Promise<GetProductInfoResult>;

export type PostReviewResponse = DefaultApiResponse<ProductReview>;

export type PostReviewResult = SuccessResponse<ProductReview>;

export type PostReviewFn = (
  data: PostReviewPayload,
) => Promise<PostReviewResult>;
