/**
 * Pagination utility for Mongoose queries
 */

export const parsePagination = (query) => {
  // Parse page and limit with defaults
  let page = parseInt(query.page) || 1;
  let limit = parseInt(query.limit) || 20;

  // Enforce constraints
  page = Math.max(1, page); // Minimum page is 1
  limit = Math.min(Math.max(1, limit), 100); // Between 1 and 100

  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

export const generatePaginationMeta = (total, page, limit) => {
  const pages = Math.ceil(total / limit);

  return {
    total,
    page,
    pages,
    limit,
    hasNext: page < pages,
    hasPrev: page > 1,
  };
};

/**
 * Helper to apply pagination to any Mongoose query
 * @param {Object} Model - Mongoose model
 * @param {Object} filter - Query filter
 * @param {Object} query - Request query params (page, limit)
 * @param {Object} options - Additional options (sort, populate, select)
 */
export const paginateQuery = async (Model, filter, query, options = {}) => {
  const { page, limit, skip } = parsePagination(query);
  const { sort = { createdAt: -1 }, populate = null, select = null } = options;

  // Execute count and find in parallel
  const [total, data] = await Promise.all([
    Model.countDocuments(filter),
    Model.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .populate(populate)
      .select(select)
      .lean(),
  ]);

  const pagination = generatePaginationMeta(total, page, limit);

  return { data, pagination };
};
