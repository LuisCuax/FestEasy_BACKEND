const { sequelize } = require('../config/db');

const User = require('./User');
const ClientProfile = require('./ClientProfile');
const ProviderProfile = require('./ProviderProfile');
const SubscriptionHistory = require('./SubscriptionHistory');
const CalendarBlock = require('./CalendarBlock');
const ServiceCategory = require('./ServiceCategory');
const EventCategory = require('./EventCategory');
const ProviderPackage = require('./ProviderPackage');
const PackageItem = require('./PackageItem');
const Cart = require('./Cart');
const CartItem = require('./CartItem');
const Request = require('./Request');
const RequestItem = require('./RequestItem');
const Quote = require('./Quote');
const Payment = require('./Payment');
const Review = require('./Review');

// Associations

// User -> ClientProfile
User.hasOne(ClientProfile, { foreignKey: 'usuario_id' });
ClientProfile.belongsTo(User, { foreignKey: 'usuario_id' });

// User -> ProviderProfile
User.hasOne(ProviderProfile, { foreignKey: 'usuario_id' });
ProviderProfile.belongsTo(User, { foreignKey: 'usuario_id' });

// ProviderProfile -> ServiceCategory
ProviderProfile.belongsTo(ServiceCategory, { foreignKey: 'categoria_principal_id' });
ServiceCategory.hasMany(ProviderProfile, { foreignKey: 'categoria_principal_id' });

// User (Provider) -> SubscriptionHistory
User.hasMany(SubscriptionHistory, { foreignKey: 'proveedor_usuario_id' });
SubscriptionHistory.belongsTo(User, { foreignKey: 'proveedor_usuario_id' });

// User (Provider) -> CalendarBlock
User.hasMany(CalendarBlock, { foreignKey: 'proveedor_usuario_id' });
CalendarBlock.belongsTo(User, { foreignKey: 'proveedor_usuario_id' });

// User (Provider) -> ProviderPackage
User.hasMany(ProviderPackage, { foreignKey: 'proveedor_usuario_id' });
ProviderPackage.belongsTo(User, { foreignKey: 'proveedor_usuario_id' });

// ServiceCategory -> ProviderPackage
ServiceCategory.hasMany(ProviderPackage, { foreignKey: 'categoria_servicio_id' });
ProviderPackage.belongsTo(ServiceCategory, { foreignKey: 'categoria_servicio_id' });

// ProviderPackage -> PackageItem
ProviderPackage.hasMany(PackageItem, { foreignKey: 'paquete_id' });
PackageItem.belongsTo(ProviderPackage, { foreignKey: 'paquete_id' });

// User (Client) -> Cart
User.hasMany(Cart, { foreignKey: 'cliente_usuario_id' });
Cart.belongsTo(User, { foreignKey: 'cliente_usuario_id' });

// Cart -> CartItem
Cart.hasMany(CartItem, { foreignKey: 'carrito_id' });
CartItem.belongsTo(Cart, { foreignKey: 'carrito_id' });

// ProviderPackage -> CartItem
ProviderPackage.hasMany(CartItem, { foreignKey: 'paquete_id' });
CartItem.belongsTo(ProviderPackage, { foreignKey: 'paquete_id' });

// User (Client) -> Request
User.hasMany(Request, { foreignKey: 'cliente_usuario_id', as: 'clientRequests' });
Request.belongsTo(User, { foreignKey: 'cliente_usuario_id', as: 'client' });

// User (Provider) -> Request
User.hasMany(Request, { foreignKey: 'proveedor_usuario_id', as: 'providerRequests' });
Request.belongsTo(User, { foreignKey: 'proveedor_usuario_id', as: 'provider' });

// Request -> RequestItem
Request.hasMany(RequestItem, { foreignKey: 'solicitud_id' });
RequestItem.belongsTo(Request, { foreignKey: 'solicitud_id' });

// ProviderPackage -> RequestItem
ProviderPackage.hasMany(RequestItem, { foreignKey: 'paquete_id' });
RequestItem.belongsTo(ProviderPackage, { foreignKey: 'paquete_id' });

// Request -> Quote
Request.hasMany(Quote, { foreignKey: 'solicitud_id' });
Quote.belongsTo(Request, { foreignKey: 'solicitud_id' });

// User (Provider) -> Quote
User.hasMany(Quote, { foreignKey: 'proveedor_usuario_id' });
Quote.belongsTo(User, { foreignKey: 'proveedor_usuario_id' });

// Quote -> Payment
Quote.hasMany(Payment, { foreignKey: 'cotizacion_id' });
Payment.belongsTo(Quote, { foreignKey: 'cotizacion_id' });

// User (Client) -> Payment
User.hasMany(Payment, { foreignKey: 'cliente_usuario_id', as: 'clientPayments' });
Payment.belongsTo(User, { foreignKey: 'cliente_usuario_id', as: 'client' });

// User (Provider) -> Payment
User.hasMany(Payment, { foreignKey: 'proveedor_usuario_id', as: 'providerPayments' });
Payment.belongsTo(User, { foreignKey: 'proveedor_usuario_id', as: 'provider' });

// Request -> Review
Request.hasMany(Review, { foreignKey: 'solicitud_id' });
Review.belongsTo(Request, { foreignKey: 'solicitud_id' });

// User (Author) -> Review
User.hasMany(Review, { foreignKey: 'autor_id', as: 'authoredReviews' });
Review.belongsTo(User, { foreignKey: 'autor_id', as: 'author' });

// User (Recipient) -> Review
User.hasMany(Review, { foreignKey: 'destinatario_id', as: 'receivedReviews' });
Review.belongsTo(User, { foreignKey: 'destinatario_id', as: 'recipient' });

module.exports = {
    sequelize,
    User,
    ClientProfile,
    ProviderProfile,
    SubscriptionHistory,
    CalendarBlock,
    ServiceCategory,
    EventCategory,
    ProviderPackage,
    PackageItem,
    Cart,
    CartItem,
    Request,
    RequestItem,
    Quote,
    Payment,
    Review
};
