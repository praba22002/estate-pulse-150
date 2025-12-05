const express = require('express');
const { getProperties, getPropertyById, getPropertyStats } = require('../controllers/propertyController');

const router = express.Router();

/**
 * @route   GET /api/properties/stats
 * @desc    Get property statistics
 * @access  Public
 * @note    This route must be defined before the /:id route to avoid conflicts
 */
router.get('/stats', getPropertyStats);

/**
 * @route   GET /api/properties
 * @desc    Get all properties with filtering and pagination
 * @access  Public
 * @query   {
 *   page: number,
 *   limit: number,
 *   sort: string,
 *   city: string,
 *   state: string,
 *   country: string,
 *   propertyType: string,
 *   listingType: string,
 *   minPrice: number,
 *   maxPrice: number,
 *   minBedrooms: number,
 *   maxBedrooms: number,
 *   minBathrooms: number,
 *   maxBathrooms: number,
 *   minArea: number,
 *   maxArea: number,
 *   status: string,
 *   featured: boolean,
 *   amenities: string (comma-separated),
 *   search: string,
 *   lat: number,
 *   lng: number,
 *   radius: number
 * }
 */
router.get('/', getProperties);

/**
 * @route   GET /api/properties/:id
 * @desc    Get detailed information for a specific property
 * @access  Public
 * @param   {string} id - Property ObjectId
 * @returns {
 *   status: string,
 *   data: {
 *     property: Object (full property details with insights and market comparison),
 *     relatedProperties: {
 *       similar: Array (properties of same type in same city),
 *       nearby: Array (properties within 5km radius)
 *     },
 *     meta: {
 *       viewCount: number,
 *       lastViewed: string,
 *       shareUrl: string
 *     }
 *   }
 * }
 */
router.get('/:id', getPropertyById);

module.exports = router;