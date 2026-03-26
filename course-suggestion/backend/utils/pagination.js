/**
 * Utility to standardise paginated responses
 * @param {Array} data - The array of items
 * @param {Number} page - Current page number
 * @param {Number} limit - Items per page
 * @param {Number} total - Total count of items in DB
 */
export const createPaginatedResponse = (data, page, limit, total) => {
  return {
    success: true,
    data,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / limit)
    }
  };
};
