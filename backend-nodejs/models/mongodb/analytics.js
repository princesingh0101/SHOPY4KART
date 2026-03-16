const mongoose = require('mongoose');

// User Activity Logs (MongoDB - for analytics)
const userActivitySchema = new mongoose.Schema({
  userId: {
    type: Number,
    required: true,
    index: true
  },
  sessionId: {
    type: String,
    required: true,
    index: true
  },
  action: {
    type: String,
    required: true,
    enum: ['login', 'logout', 'view_product', 'add_to_cart', 'remove_from_cart', 'purchase', 'search', 'page_view', 'click', 'scroll']
  },
  details: {
    productId: Number,
    categoryId: Number,
    orderId: Number,
    searchQuery: String,
    page: String,
    elementId: String,
    scrollDepth: Number,
    timeSpent: Number,
    referrer: String,
    userAgent: String
  },
  metadata: {
    ip: String,
    country: String,
    city: String,
    device: String,
    browser: String,
    os: String,
    screenSize: String,
    viewport: String
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  collection: 'user_activities',
  timestamps: true
});

// Product Analytics (MongoDB)
const productAnalyticsSchema = new mongoose.Schema({
  productId: {
    type: Number,
    required: true,
    unique: true,
    index: true
  },
  name: String,
  sku: String,
  category: String,
  stats: {
    views: { type: Number, default: 0 },
    uniqueViews: { type: Number, default: 0 },
    addToCarts: { type: Number, default: 0 },
    purchases: { type: Number, default: 0 },
    wishlistAdds: { type: Number, default: 0 },
    shares: { type: Number, default: 0 },
    avgTimeSpent: { type: Number, default: 0 },
    bounceRate: { type: Number, default: 0 },
    conversionRate: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 }
  },
  dailyStats: [{
    date: { type: Date, required: true },
    views: { type: Number, default: 0 },
    uniqueViews: { type: Number, default: 0 },
    addToCarts: { type: Number, default: 0 },
    purchases: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 }
  }],
  weeklyStats: [{
    week: { type: Number, required: true },
    year: { type: Number, required: true },
    views: { type: Number, default: 0 },
    uniqueViews: { type: Number, default: 0 },
    addToCarts: { type: Number, default: 0 },
    purchases: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 }
  }],
  monthlyStats: [{
    month: { type: Number, required: true },
    year: { type: Number, required: true },
    views: { type: Number, default: 0 },
    uniqueViews: { type: Number, default: 0 },
    addToCarts: { type: Number, default: 0 },
    purchases: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 }
  }],
  topSearchTerms: [{
    term: String,
    count: Number,
    lastSearched: Date
  }],
  relatedProducts: [{
    productId: Number,
    coViewCount: Number,
    coPurchaseCount: Number
  }],
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'product_analytics',
  timestamps: true
});

// Sales Analytics (MongoDB)
const salesAnalyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    index: true
  },
  type: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'yearly'],
    required: true,
    index: true
  },
  metrics: {
    totalOrders: { type: Number, default: 0 },
    totalRevenue: { type: Number, default: 0 },
    totalQuantity: { type: Number, default: 0 },
    avgOrderValue: { type: Number, default: 0 },
    newCustomers: { type: Number, default: 0 },
    returningCustomers: { type: Number, default: 0 },
    conversionRate: { type: Number, default: 0 },
    cancellationRate: { type: Number, default: 0 },
    refundRate: { type: Number, default: 0 }
  },
  categoryBreakdown: [{
    categoryId: Number,
    categoryName: String,
    orders: Number,
    revenue: Number,
    quantity: Number
  }],
  productBreakdown: [{
    productId: Number,
    productName: String,
    sku: String,
    orders: Number,
    revenue: Number,
    quantity: Number
  }],
  paymentMethodBreakdown: [{
    method: String,
    orders: Number,
    revenue: Number
  }],
  geographicBreakdown: [{
    country: String,
    state: String,
    city: String,
    orders: Number,
    revenue: Number
  }],
  hourlyBreakdown: [{
    hour: Number,
    orders: Number,
    revenue: Number
  }]
}, {
  collection: 'sales_analytics',
  timestamps: true
});

// Search Analytics (MongoDB)
const searchAnalyticsSchema = new mongoose.Schema({
  query: {
    type: String,
    required: true,
    index: true
  },
  normalizedQuery: {
    type: String,
    required: true,
    index: true
  },
  userId: Number,
  sessionId: String,
  results: {
    total: Number,
    clicked: Number,
    clickedProductIds: [Number],
    firstClickPosition: Number,
    noResultsFound: Boolean
  },
  filters: {
    category: String,
    brand: String,
    priceMin: Number,
    priceMax: Number,
    sortBy: String
  },
  metadata: {
    timestamp: { type: Date, default: Date.now },
    ip: String,
    userAgent: String,
    source: String,
    responseTime: Number
  },
  performance: {
    searchTime: Number,
    resultsDisplayed: Number,
    paginationUsed: Boolean,
    filtersUsed: [String]
  }
}, {
  collection: 'search_analytics',
  timestamps: true
});

// Customer Journey (MongoDB)
const customerJourneySchema = new mongoose.Schema({
  userId: {
    type: Number,
    required: true,
    index: true
  },
  sessionId: {
    type: String,
    required: true,
    index: true
  },
  journey: [{
    step: Number,
    action: String,
    page: String,
    timestamp: Date,
    timeSpent: Number,
    elementInteracted: String,
    data: mongoose.Schema.Types.Mixed
  }],
  source: {
    channel: String,
    campaign: String,
    medium: String,
    referrer: String,
    utm: {
      source: String,
      medium: String,
      campaign: String,
      term: String,
      content: String
    }
  },
  outcome: {
    type: String,
    enum: ['purchase', 'abandon_cart', 'browse_only', 'register', 'subscribe'],
    orderId: Number,
    revenue: Number
  },
  sessionMetrics: {
    duration: Number,
    pageViews: Number,
    bounceRate: Number,
    exitPage: String,
    device: String,
    browser: String
  },
  startTime: {
    type: Date,
    default: Date.now
  },
  endTime: Date
}, {
  collection: 'customer_journeys',
  timestamps: true
});

// Real-time Dashboard Data (MongoDB)
const dashboardDataSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['realtime', 'daily', 'weekly', 'monthly'],
    required: true,
    index: true
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  metrics: {
    activeUsers: Number,
    totalOrders: Number,
    totalRevenue: Number,
    conversionRate: Number,
    avgOrderValue: Number,
    topProducts: [{
      productId: Number,
      name: String,
      sales: Number,
      revenue: Number
    }],
    trafficSources: [{
      source: String,
      visitors: Number,
      percentage: Number
    }],
    salesByHour: [{
      hour: Number,
      orders: Number,
      revenue: Number
    }],
    recentOrders: [{
      orderId: Number,
      orderNumber: String,
      userId: Number,
      amount: Number,
      status: String,
      timestamp: Date
    }]
  },
  alerts: [{
    type: String,
    severity: String,
    message: String,
    data: mongoose.Schema.Types.Mixed,
    timestamp: Date,
    acknowledged: Boolean
  }]
}, {
  collection: 'dashboard_data',
  timestamps: true
});

// Create models
const UserActivity = mongoose.model('UserActivity', userActivitySchema);
const ProductAnalytics = mongoose.model('ProductAnalytics', productAnalyticsSchema);
const SalesAnalytics = mongoose.model('SalesAnalytics', salesAnalyticsSchema);
const SearchAnalytics = mongoose.model('SearchAnalytics', searchAnalyticsSchema);
const CustomerJourney = mongoose.model('CustomerJourney', customerJourneySchema);
const DashboardData = mongoose.model('DashboardData', dashboardDataSchema);

// Create indexes for performance
UserActivity.createIndexes();
ProductAnalytics.createIndexes();
SalesAnalytics.createIndexes();
SearchAnalytics.createIndexes();
CustomerJourney.createIndexes();
DashboardData.createIndexes();

module.exports = {
  UserActivity,
  ProductAnalytics,
  SalesAnalytics,
  SearchAnalytics,
  CustomerJourney,
  DashboardData
};