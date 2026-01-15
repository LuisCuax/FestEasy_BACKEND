const { Request, RequestItem, User, ClientProfile, ProviderProfile, ProviderPackage } = require('../models');

// Get Requests (as Client)
const getClientRequests = async (req, res) => {
    try {
        const userId = req.user.id;
        const requests = await Request.findAll({
            where: { cliente_usuario_id: userId },
            include: [
                {
                    model: User,
                    as: 'provider',
                    include: [{ model: ProviderProfile, attributes: ['nombre_negocio'] }]
                },
                { model: RequestItem }
            ],
            order: [['creado_en', 'DESC']]
        });
        res.json(requests);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener solicitudes.' });
    }
};

// Get Requests (as Provider)
const getProviderRequests = async (req, res) => {
    try {
        const userId = req.user.id;
        const requests = await Request.findAll({
            where: { proveedor_usuario_id: userId },
            include: [
                {
                    model: User,
                    as: 'client',
                    include: [{ model: ClientProfile, attributes: ['nombre_completo', 'telefono'] }]
                },
                { model: RequestItem }
            ],
            order: [['creado_en', 'DESC']]
        });
        res.json(requests);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener solicitudes.' });
    }
};

// Update Request Status
const updateRequestStatus = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const { estado } = req.body;

        const request = await Request.findByPk(id);

        if (!request) {
            return res.status(404).json({ message: 'Solicitud no encontrada.' });
        }

        // Check authorization (Provider can accept/reject, Client can cancel?)
        // Assuming provider logic for now:
        if (request.proveedor_usuario_id !== userId) {
            return res.status(403).json({ message: 'No tienes permiso para modificar esta solicitud.' });
        }

        await request.update({ estado });
        res.json({ message: 'Estado de solicitud actualizado.', request });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar solicitud.' });
    }
};

module.exports = {
    getClientRequests,
    getProviderRequests,
    updateRequestStatus
};
