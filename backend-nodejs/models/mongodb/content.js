const mongoose = require('mongoose');

// Product Reviews with Rich Content (MongoDB)
const productReviewSchema = new mongoose.Schema({
  productId: {
    type: Number,
    required: true,
    index: true
  },
  userId: {
    type: Number,
    required: true,
    index: true
  },
  orderId: Number,
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  title: String,
  review: String,
  pros: [String],
  cons: [String],
  images: [{
    url: String,
    alt: String,
    caption: String
  }],
  videos: [{
    url: String,
    thumbnail: String,
    duration: Number
  }],
  tags: [String],
  verified: {
    type: Boolean,
    default: false
  },
  helpful: {
    count: { type: Number, default: 0 },
    users: [Number]
  },
  reported: {
    count: { type: Number, default: 0 },
    reasons: [String],
    users: [Number]
  },
  response: {
    content: String,
    author: String,
    timestamp: Date
  },
  metadata: {
    deviceUsed: String,
    purchaseVerified: Boolean,
    reviewSource: String,
    language: String,
    sentimentScore: Number
  }
}, {
  collection: 'product_reviews_content',
  timestamps: true
});

// Blog Posts (MongoDB)
const blogPostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    index: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  content: {
    type: String,
    required: true
  },
  excerpt: String,
  author: {
    id: Number,
    name: String,
    email: String,
    avatar: String
  },
  categories: [{
    id: Number,
    name: String,
    slug: String
  }],
  tags: [String],
  featuredImage: {
    url: String,
    alt: String,
    caption: String
  },
  gallery: [{
    url: String,
    alt: String,
    caption: String,
    type: String
  }],
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String],
    canonicalUrl: String
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  publishedAt: Date,
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  shares: { type: Number, default: 0 },
  comments: [{
    id: String,
    userId: Number,
    userName: String,
    content: String,
    approved: Boolean,
    timestamp: Date,
    replies: [{
      id: String,
      userId: Number,
      userName: String,
      content: String,
      timestamp: Date
    }]
  }],
  relatedPosts: [Number],
  readTime: Number
}, {
  collection: 'blog_posts',
  timestamps: true
});

// Product Q&A (MongoDB)
const productQASchema = new mongoose.Schema({
  productId: {
    type: Number,
    required: true,
    index: true
  },
  question: {
    content: String,
    userId: Number,
    userName: String,
    userEmail: String,
    timestamp: { type: Date, default: Date.now }
  },
  answers: [{
    content: String,
    userId: Number,
    userName: String,
    userType: {
      type: String,
      enum: ['customer', 'vendor', 'admin'],
      default: 'customer'
    },
    verified: Boolean,
    helpful: {
      count: { type: Number, default: 0 },
      users: [Number]
    },
    timestamp: { type: Date, default: Date.now }
  }],
  status: {
    type: String,
    enum: ['open', 'answered', 'closed'],
    default: 'open'
  },
  tags: [String],
  visibility: {
    type: String,
    enum: ['public', 'private'],
    default: 'public'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  }
}, {
  collection: 'product_qa',
  timestamps: true
});

// CMS Pages (MongoDB)
const cmsPageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  content: {
    type: String,
    required: true
  },
  template: {
    type: String,
    default: 'default'
  },
  sections: [{
    type: String,
    title: String,
    content: String,
    config: mongoose.Schema.Types.Mixed,
    order: Number
  }],
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String],
    ogImage: String,
    canonical: String
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  publishedAt: Date,
  author: {
    id: Number,
    name: String,
    email: String
  },
  parentPage: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CMSPage'
  },
  menuOrder: Number,
  showInMenu: Boolean,
  accessLevel: {
    type: String,
    enum: ['public', 'authenticated', 'admin'],
    default: 'public'
  }
}, {
  collection: 'cms_pages',
  timestamps: true
});

// FAQ (MongoDB)
const faqSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
    index: true
  },
  answer: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    index: true
  },
  tags: [String],
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  helpful: {
    count: { type: Number, default: 0 },
    users: [Number]
  },
  author: {
    id: Number,
    name: String
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'faqs',
  timestamps: true
});

// Notifications (MongoDB)
const notificationSchema = new mongoose.Schema({
  userId: {
    type: Number,
    index: true
  },
  type: {
    type: String,
    enum: ['order', 'product', 'promotional', 'system', 'security'],
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  data: {
    orderId: Number,
    productId: Number,
    url: String,
    actionType: String,
    actionData: mongoose.Schema.Types.Mixed
  },
  channels: {
    inApp: { type: Boolean, default: true },
    email: { type: Boolean, default: false },
    sms: { type: Boolean, default: false },
    push: { type: Boolean, default: false }
  },
  status: {
    type: String,
    enum: ['pending', 'sent', 'delivered', 'read', 'failed'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  readAt: Date,
  expiresAt: Date,
  metadata: {
    campaign: String,
    segment: String,
    template: String
  }
}, {
  collection: 'notifications',
  timestamps: true
});

// Email Templates (MongoDB)
const emailTemplateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    enum: ['welcome', 'order_confirmation', 'shipping', 'delivery', 'password_reset', 'promotional', 'abandoned_cart'],
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  htmlContent: {
    type: String,
    required: true
  },
  textContent: String,
  variables: [{
    name: String,
    description: String,
    required: Boolean,
    defaultValue: String
  }],
  attachments: [{
    name: String,
    url: String,
    type: String
  }],
  settings: {
    fromName: String,
    fromEmail: String,
    replyTo: String,
    priority: String,
    trackOpens: Boolean,
    trackClicks: Boolean
  },
  isActive: {
    type: Boolean,
    default: true
  },
  version: {
    type: Number,
    default: 1
  },
  author: {
    id: Number,
    name: String
  }
}, {
  collection: 'email_templates',
  timestamps: true
});

// System Logs (MongoDB)
const systemLogSchema = new mongoose.Schema({
  level: {
    type: String,
    enum: ['error', 'warn', 'info', 'debug'],
    required: true,
    index: true
  },
  message: {
    type: String,
    required: true
  },
  service: {
    type: String,
    required: true,
    index: true
  },
  userId: Number,
  sessionId: String,
  requestId: String,
  action: String,
  details: mongoose.Schema.Types.Mixed,
  stack: String,
  metadata: {
    ip: String,
    userAgent: String,
    url: String,
    method: String,
    statusCode: Number,
    responseTime: Number,
    size: Number
  },
  tags: [String],
  resolved: {
    type: Boolean,
    default: false
  },
  resolvedBy: Number,
  resolvedAt: Date
}, {
  collection: 'system_logs',
  timestamps: true,
  expireAfterSeconds: 2592000 // 30 days
});

// Create models
const ProductReview = mongoose.model('ProductReviewContent', productReviewSchema);
const BlogPost = mongoose.model('BlogPost', blogPostSchema);
const ProductQA = mongoose.model('ProductQA', productQASchema);
const CMSPage = mongoose.model('CMSPage', cmsPageSchema);
const FAQ = mongoose.model('FAQ', faqSchema);
const Notification = mongoose.model('Notification', notificationSchema);
const EmailTemplate = mongoose.model('EmailTemplate', emailTemplateSchema);
const SystemLog = mongoose.model('SystemLog', systemLogSchema);

// Create indexes
ProductReview.createIndexes();
BlogPost.createIndexes();
ProductQA.createIndexes();
CMSPage.createIndexes();
FAQ.createIndexes();
Notification.createIndexes();
EmailTemplate.createIndexes();
SystemLog.createIndexes();

module.exports = {
  ProductReview,
  BlogPost,
  ProductQA,
  CMSPage,
  FAQ,
  Notification,
  EmailTemplate,
  SystemLog
};