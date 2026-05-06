import MaintenanceRequest from '../models/MaintenanceRequest.js';

// @desc    Create a maintenance request
// @route   POST /api/maintenance
// @access  Private
export const createMaintenanceRequest = async (req, res) => {
  try {
    const { propertyId, title, description, urgency } = req.body;
    const tenantId = req.user ? req.user._id : '64f0a0000000000000000001';

    const request = await MaintenanceRequest.create({
      property: propertyId,
      tenant: tenantId,
      title,
      description,
      urgency
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all maintenance requests for a property
// @route   GET /api/maintenance/property/:propertyId
// @access  Private
export const getPropertyMaintenance = async (req, res) => {
  try {
    const requests = await MaintenanceRequest.find({ property: req.params.propertyId })
      .populate('tenant', 'name')
      .populate('assignedTo', 'name');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my maintenance requests
// @route   GET /api/maintenance/my
// @access  Private
export const getMyMaintenanceRequests = async (req, res) => {
  try {
    const requests = await MaintenanceRequest.find({ tenant: req.user._id })
      .populate('property', 'title location');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get maintenance requests for an owner's properties
// @route   GET /api/maintenance/owner
// @access  Private/Owner
export const getOwnerMaintenanceRequests = async (req, res) => {
  try {
    const Property = (await import('../models/Property.js')).default;
    const ownerProperties = await Property.find({ owner: req.user._id });
    const propertyIds = ownerProperties.map(p => p._id);
    
    const requests = await MaintenanceRequest.find({ property: { $in: propertyIds } })
      .populate('tenant', 'name')
      .populate('property', 'title');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
