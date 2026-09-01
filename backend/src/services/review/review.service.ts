import { Review } from "../../models/review/Review.model";

interface CreateReviewData {
  productName: string;
  productCategory: string;
  market: string;
  productContext: string;
  proposedClaim: string;
  channel: string;
  notes?: string;
}

export const createReview = async (
  data: CreateReviewData,
  userId: string,
  workspaceId: string
) => {
  const review = await Review.create({
    ...data,
    createdBy: userId,
    workspaceId,
  });

  return review;
};
interface GetReviewsQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  market?: string;
}

export const getReviews = async (
  workspaceId: string,
  query: GetReviewsQuery
) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;

  const skip = (page - 1) * limit;

  const filter: any = {
    workspaceId,
    isDeleted: false,
  };

  if (query.status) {
    filter.status = query.status;
  }

  if (query.market) {
    filter.market = {
      $regex: query.market,
      $options: "i",
    };
  }

  if (query.search) {
    filter.$or = [
      {
        productName: {
          $regex: query.search,
          $options: "i",
        },
      },
      {
        proposedClaim: {
          $regex: query.search,
          $options: "i",
        },
      },
      {
        productCategory: {
          $regex: query.search,
          $options: "i",
        },
      },
    ];
  }

  const [reviews, total] = await Promise.all([
    Review.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Review.countDocuments(filter),
  ]);

  return {
    reviews,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getReviewById = async (
  id: string,
  workspaceId: string
) => {
  const review = await Review.findOne({
    _id: id,
    workspaceId,
    isDeleted: false,
  });

  if (!review) {
    throw new Error("Review not found");
  }

  return review;
};

export const updateReview = async (
  reviewId: string,
  workspaceId: string,
  data: Partial<CreateReviewData>
) => {
  const review = await Review.findOne({
    _id: reviewId,
    workspaceId,
    isDeleted: false,
  });

  if (!review) {
    throw new Error("Review not found");
  }

  Object.assign(review, data);

  await review.save();

  return review;
};

export const deleteReview = async (
  reviewId: string,
  workspaceId: string
) => {
  const review = await Review.findOne({
    _id: reviewId,
    workspaceId,
    isDeleted: false,
  });

  if (!review) {
    throw new Error("Review not found");
  }

  review.isDeleted = true;

  await review.save();

  return true;
};