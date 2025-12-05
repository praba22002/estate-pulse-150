const Property = require('../models/Property');
const mongoose = require('mongoose');

/**
 * Get all properties with filtering, sorting, and pagination
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const getProperties = async (req, res, next) => {
  try {
    // Extract query parameters
    const {
      page = 1,
      limit = 10,
      sort = '-createdAt',
      city,
      state,
      country,
      propertyType,
      listingType,
      minPrice,
      maxPrice,
      minBedrooms,
      maxBedrooms,
      minBathrooms,
      maxBathrooms,
      minArea,
      maxArea,
      status = 'active',
      featured,
      amenities,
      search,
      lat,
      lng,
      radius = 10
    } = req.query;

    // Build filter object
    const filter = {};

    // Status filter (default to active)
    if (status) {
      filter.status = status;
    }

    // Location filters
    if (city) {
      filter['address.city'] = { $regex: city, $options: 'i' };
    }
    if (state) {
      filter['address.state'] = { $regex: state, $options: 'i' };
    }
    if (country) {
      filter['address.country'] = { $regex: country, $options: 'i' };
    }

    // Property type filter
    if (propertyType) {
      filter.propertyType = propertyType;
    }

    // Listing type filter
    if (listingType) {
      filter.listingType = listingType;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Bedroom range filter
    if (minBedrooms || maxBedrooms) {
      filter.bedrooms = {};
      if (minBedrooms) filter.bedrooms.$gte = Number(minBedrooms);
      if (maxBedrooms) filter.bedrooms.$lte = Number(maxBedrooms);
    }

    // Bathroom range filter
    if (minBathrooms || maxBathrooms) {
      filter.bathrooms = {};
      if (minBathrooms) filter.bathrooms.$gte = Number(minBathrooms);
      if (maxBathrooms) filter.bathrooms.$lte = Number(maxBathrooms);
    }

    // Area range filter
    if (minArea || maxArea) {
      filter['area.value'] = {};
      if (minArea) filter['area.value'].$gte = Number(minArea);
      if (maxArea) filter['area.value'].$lte = Number(maxArea);
    }

    // Featured filter
    if (featured !== undefined) {
      filter.featured = featured === 'true';
    }

    // Amenities filter
    if (amenities) {
      const amenitiesArray = amenities.split(',').map(a => a.trim());
      filter.amenities = { $in: amenitiesArray };
    }

    // Text search filter
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'address.city': { $regex: search, $options: 'i' } },
        { 'address.state': { $regex: search, $options: 'i' } }
      ];
    }

    // Geolocation filter
    if (lat && lng) {
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lng);
      const radiusInMeters = parseFloat(radius) * 1000; // Convert km to meters

      filter.coordinates = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [longitude, latitude]
          },
          $maxDistance: radiusInMeters
        }
      };
    }

    // Pagination
    const pageNumber = Math.max(1, parseInt(page));
    const limitNumber = Math.min(100, Math.max(1, parseInt(limit))); // Max 100 items per page
    const skip = (pageNumber - 1) * limitNumber;

    // Execute query with population
    const properties = await Property.find(filter)
      .populate('owner', 'name email phone')
      .populate('agent', 'name email phone')
      .sort(sort)
      .skip(skip)
      .limit(limitNumber)
      .lean();

    // Get total count for pagination
    const totalProperties = await Property.countDocuments(filter);
    const totalPages = Math.ceil(totalProperties / limitNumber);

    // Prepare response
    const response = {
      status: 'success',
      data: {
        properties,
        pagination: {
          currentPage: pageNumber,
          totalPages,
          totalProperties,
          hasNextPage: pageNumber < totalPages,
          hasPrevPage: pageNumber > 1,
          limit: limitNumber
        },
        filters: {
          applied: Object.keys(req.query).length > 0,
          count: Object.keys(filter).length
        }
      }
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Error fetching properties:', error);
    next(error);
  }
};

/**
 * Get a single property by ID
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const getPropertyById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid property ID format'
      });
    }

    // Find property by ID with populated references
    const property = await Property.findById(id)
      .populate('owner', 'name email phone avatar createdAt')
      .populate('agent', 'name email phone avatar company createdAt')
      .lean();

    // Check if property exists
    if (!property) {
      return res.status(404).json({
        status: 'error',
        message: 'Property not found'
      });
    }

    // Increment view count (async, don't wait for it)
    Property.findByIdAndUpdate(
      id,
      { $inc: { viewCount: 1 } },
      { new: false }
    ).exec().catch(err => {
      console.warn('Failed to increment view count:', err);
    });

    // Find similar properties (same property type and city, excluding current property)
    const similarProperties = await Property.find({
      _id: { $ne: id },
      propertyType: property.propertyType,
      'address.city': property.address.city,
      status: 'active'
    })
      .select('title price propertyType address.city area bedrooms bathrooms images')
      .limit(6)
      .sort('-featured -createdAt')
      .lean();

    // Find nearby properties if coordinates exist
    let nearbyProperties = [];
    if (property.coordinates && property.coordinates.latitude && property.coordinates.longitude) {
      nearbyProperties = await Property.find({
        _id: { $ne: id },
        coordinates: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [property.coordinates.longitude, property.coordinates.latitude]
            },
            $maxDistance: 5000 // 5km radius
          }
        },
        status: 'active'
      })
        .select('title price propertyType address area bedrooms bathrooms images coordinates')
        .limit(6)
        .lean();
    }

    // Calculate property insights
    const insights = {
      pricePerSqft: property.area?.value ? Math.round((property.price / property.area.value) * 100) / 100 : null,
      daysOnMarket: Math.floor((new Date() - new Date(property.createdAt)) / (1000 * 60 * 60 * 24)),
      viewsThisMonth: property.viewCount || 0, // In a real app, this would be calculated from view logs
      lastUpdated: property.updatedAt
    };

    // Get average price in the area for comparison
    const areaStats = await Property.aggregate([
      {
        $match: {
          'address.city': property.address.city,
          propertyType: property.propertyType,
          status: 'active',
          _id: { $ne: new mongoose.Types.ObjectId(id) }
        }
      },
      {
        $group: {
          _id: null,
          averagePrice: { $avg: '$price' },
          medianPrice: { $median: { input: '$price', method: 'approximate' } },
          count: { $sum: 1 }
        }
      }
    ]);

    const marketComparison = areaStats[0] ? {
      averagePriceInArea: Math.round(areaStats[0].averagePrice),
      medianPriceInArea: Math.round(areaStats[0].medianPrice || areaStats[0].averagePrice),
      propertiesInArea: areaStats[0].count,
      priceComparison: property.price > areaStats[0].averagePrice ? 'above' : 'below'
    } : null;

    // Prepare comprehensive response
    const response = {
      status: 'success',
      data: {
        property: {
          ...property,
          insights,
          marketComparison
        },
        relatedProperties: {
          similar: similarProperties,
          nearby: nearbyProperties
        },
        meta: {
          viewCount: property.viewCount + 1, // Include the current view
          lastViewed: new Date().toISOString(),
          shareUrl: `${req.protocol}://${req.get('host')}/properties/${id}`
        }
      }
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Error fetching property by ID:', error);
    next(error);
  }
};

/**
 * Get property statistics
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const getPropertyStats = async (req, res, next) => {
  try {
    const stats = await Property.aggregate([
      {
        $match: { status: 'active' }
      },
      {
        $group: {
          _id: null,
          totalProperties: { $sum: 1 },
          averagePrice: { $avg: '$price' },
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' },
          featuredCount: {
            $sum: { $cond: ['$featured', 1, 0] }
          }
        }
      },
      {
        $project: {
          _id: 0,
          totalProperties: 1,
          averagePrice: { $round: ['$averagePrice', 2] },
          minPrice: 1,
          maxPrice: 1,
          featuredCount: 1
        }
      }
    ]);

    // Get property type distribution
    const typeDistribution = await Property.aggregate([
      { $match: { status: 'active' } },
      {
        $group: {
          _id: '$propertyType',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);

    // Get listing type distribution
    const listingDistribution = await Property.aggregate([
      { $match: { status: 'active' } },
      {
        $group: {
          _id: '$listingType',
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        overview: stats[0] || {
          totalProperties: 0,
          averagePrice: 0,
          minPrice: 0,
          maxPrice: 0,
          featuredCount: 0
        },
        propertyTypes: typeDistribution,
        listingTypes: listingDistribution
      }
    });
  } catch (error) {
    console.error('Error fetching property stats:', error);
    next(error);
  }
};

module.exports = {
  getProperties,
  getPropertyById,
  getPropertyStats
};