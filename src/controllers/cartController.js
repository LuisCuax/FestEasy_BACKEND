const { Cart, CartItem, ProviderPackage, Request, RequestItem, User, ClientProfile } = require('../models');

// Add Item to Cart
const addToCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const { paquete_id, cantidad } = req.body;

        // Find or create active cart for user
        let [cart, created] = await Cart.findOrCreate({
            where: { cliente_usuario_id: userId, estado: 'activo' },
            defaults: { cliente_usuario_id: userId, estado: 'activo' }
        });

        // Get package details for price
        const pkg = await ProviderPackage.findByPk(paquete_id);
        if (!pkg) {
            return res.status(404).json({ message: 'Paquete no encontrado.' });
        }

        // Check if item already exists in cart
        const existingItem = await CartItem.findOne({
            where: { carrito_id: cart.id, paquete_id }
        });

        if (existingItem) {
            existingItem.cantidad += parseInt(cantidad);
            await existingItem.save();
        } else {
            await CartItem.create({
                carrito_id: cart.id,
                paquete_id,
                cantidad: parseInt(cantidad),
                precio_unitario_momento: pkg.precio_base
            });
        }

        res.json({ message: 'Ítem agregado al carrito', cartId: cart.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al agregar al carrito.' });
    }
};

// Get Cart
const getCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const cart = await Cart.findOne({
            where: { cliente_usuario_id: userId, estado: 'activo' },
            include: [
                {
                    model: CartItem,
                    include: [
                        { model: ProviderPackage, attributes: ['nombre', 'precio_base', 'descripcion'] }
                    ]
                }
            ]
        });

        if (!cart) {
            return res.json({ message: 'Tu carrito está vacío.', items: [] });
        }

        res.json(cart);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener el carrito.' });
    }
};

// Checkout (Convert Cart to Requests)
const checkout = async (req, res) => {
    try {
        const userId = req.user.id;
        const { fecha_servicio, direccion_servicio, latitud, longitud, titulo_evento } = req.body;

        const cart = await Cart.findOne({
            where: { cliente_usuario_id: userId, estado: 'activo' },
            include: [{ model: CartItem, include: [ProviderPackage] }]
        });

        if (!cart || !cart.CartItems || cart.CartItems.length === 0) {
            return res.status(400).json({ message: 'El carrito está vacío.' });
        }

        // Group items by provider to create separate requests per provider
        const itemsByProvider = {};
        cart.CartItems.forEach(item => {
            const providerId = item.ProviderPackage.proveedor_usuario_id;
            if (!itemsByProvider[providerId]) {
                itemsByProvider[providerId] = [];
            }
            itemsByProvider[providerId].push(item);
        });

        const createdRequests = [];

        // Transaction handling loop (simplified for blind dev, ideally use sequelize.transaction)
        for (const providerId of Object.keys(itemsByProvider)) {
            const items = itemsByProvider[providerId];

            // Create Request
            const newRequest = await Request.create({
                cliente_usuario_id: userId,
                proveedor_usuario_id: providerId,
                fecha_servicio,
                direccion_servicio,
                latitud_servicio: latitud,
                longitud_servicio: longitud,
                titulo_evento,
                estado: 'pendiente_aprobacion'
            });

            // Create Request Items
            const requestItemsData = items.map(item => ({
                solicitud_id: newRequest.id,
                paquete_id: item.paquete_id,
                nombre_paquete_snapshot: item.ProviderPackage.nombre,
                cantidad: item.cantidad,
                precio_unitario: item.precio_unitario_momento
            }));

            await RequestItem.bulkCreate(requestItemsData);
            createdRequests.push(newRequest.id);
        }

        // Mark cart as converted
        await cart.update({ estado: 'convertido' });

        res.json({ message: 'Solicitudes creadas exitosamente.', requestIds: createdRequests });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al procesar la solicitud (checkout).' });
    }
};

module.exports = {
    addToCart,
    getCart,
    checkout
};
