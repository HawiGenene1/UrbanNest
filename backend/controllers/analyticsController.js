import Property from '../models/Property.js';
import User from '../models/User.js';
import Booking from '../models/Booking.js';
import Payment from '../models/Payment.js';

// @desc    Get system wide stats
// @route   GET /api/analytics/admin
// @access  Private/Admin
export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProperties = await Property.countDocuments();
    const pendingProperties = await Property.countDocuments({ approvalStatus: 'pending' });
    const totalBookings = await Booking.countDocuments();
    
    // Total Revenue (Sum of all completed payments)
    const payments = await Payment.find({ status: 'completed' });
    const totalRevenue = payments.reduce((acc, curr) => acc + (curr.amount || 0), 0);

    res.json({
      totalUsers,
      totalProperties,
      pendingProperties,
      totalBookings,
      totalRevenue
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get stats for specific owner
// @route   GET /api/analytics/owner
// @access  Private/Owner
export const getOwnerStats = async (req, res) => {
  try {
    const ownerProperties = await Property.find({ owner: req.user._id });
    const propertyIds = ownerProperties.map(p => p._id);
    
    const totalProperties = ownerProperties.length;
    const totalBookings = await Booking.countDocuments({ property: { $in: propertyIds } });
    
    // Revenue for this owner's properties
    const payments = await Payment.find({ property: { $in: propertyIds }, status: 'completed' });
    const totalRevenue = payments.reduce((acc, curr) => acc + (curr.amount || 0), 0);

    res.json({
      totalProperties,
      totalBookings,
      totalRevenue,
      occupancyRate: totalProperties > 0 ? (totalBookings / totalProperties) * 100 : 0 // Simplified logic
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get stats for agent
// @route   GET /api/analytics/agent
// @access  Private/Agent
export const getAgentStats = async (req, res) => {
  try {
    const agentProperties = await Property.find({ agent: req.user._id });
    const propertyIds = agentProperties.map(p => p._id);
    
    const managedProperties = agentProperties.length;
    const activeLeads = await Booking.countDocuments({ property: { $in: propertyIds }, status: 'Pending' });
    const completedDeals = await Booking.countDocuments({ property: { $in: propertyIds }, status: 'Confirmed' });

    res.json({
      managedProperties,
      activeLeads,
      completedDeals
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
