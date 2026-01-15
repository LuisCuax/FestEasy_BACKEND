const { ProviderProfile, ProviderPackage, PackageItem, ServiceCategory, User } = require('../models');

// Get Provider Profile
const getProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const profile = await ProviderProfile.findOne({
            where: { usuario_id: userId },
            include: [{ model: ServiceCategory }]
        });

        if (!profile) {
            return res.status(404).json({ message: 'Perfil de proveedor no encontrado.' });
        }

        res.json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener el perfil.' });
    }
};

// Update Provider Profile
const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const {
            nombre_negocio,
            descripcion,
            telefono,
            direccion_formato,
            latitud,
            longitud,
            radio_cobertura_km,
            categoria_principal_id
        } = req.body;

        const profile = await ProviderProfile.findOne({ where: { usuario_id: userId } });

        if (!profile) {
            return res.status(404).json({ message: 'Perfil no encontrado.' });
        }

        await profile.update({
            nombre_negocio,
            descripcion,
            telefono,
            direccion_formato,
            latitud,
            longitud,
            radio_cobertura_km,
            categoria_principal_id
        });

        res.json({ message: 'Perfil actualizado correctamente', profile });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar perfil.' });
    }
};

// Create a new Package
const createPackage = async (req, res) => {
    try {
        const userId = req.user.id;
        const { categoria_servicio_id, nombre, descripcion, precio_base, items } = req.body;

        // Verify items array
        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: 'El paquete debe tener al menos un item.' });
        }

        const newPackage = await ProviderPackage.create({
            proveedor_usuario_id: userId,
            categoria_servicio_id,
            nombre,
            descripcion,
            precio_base,
            estado: 'publicado' // Or 'borrador' depending on flow
        });

        // Create items
        const packageItems = items.map(item => ({
            paquete_id: newPackage.id,
            nombre_item: item.nombre_item,
            cantidad: item.cantidad,
            unidad: item.unidad
        }));

        await PackageItem.bulkCreate(packageItems);

        res.status(201).json({ message: 'Paquete creado exitosamente', package: newPackage });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear el paquete.' });
    }
};

// Get My Packages
const getMyPackages = async (req, res) => {
    try {
        const userId = req.user.id;
        const packages = await ProviderPackage.findAll({
            where: { proveedor_usuario_id: userId },
            include: [{ model: PackageItem }]
        });
        res.json(packages);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener paquetes.' });
    }
};

// Update Package (simple version, not handling deep item updates in this MVP step)
const updatePackage = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const { nombre, descripcion, precio_base, estado } = req.body;

        const pkg = await ProviderPackage.findOne({
            where: { id, proveedor_usuario_id: userId }
        });

        if (!pkg) {
            return res.status(404).json({ message: 'Paquete no encontrado o no autorizado.' });
        }

        await pkg.update({ nombre, descripcion, precio_base, estado });

        res.json({ message: 'Paquete actualizado', package: pkg });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar paquete.' });
    }
};

// Delete Package
const deletePackage = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const pkg = await ProviderPackage.findOne({
            where: { id, proveedor_usuario_id: userId }
        });

        if (!pkg) {
            return res.status(404).json({ message: 'Paquete no encontrado o no autorizado.' });
        }

        // Hard delete or Soft delete (archive)?
        // For MVP, let's just archive it or delete. 
        // JSON has 'estado': 'archivado'. Best practice involves archiving.
        await pkg.update({ estado: 'archivado' });

        res.json({ message: 'Paquete archivado correctamente.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar paquete.' });
    }
};

module.exports = {
    getProfile,
    updateProfile,
    createPackage,
    getMyPackages,
    updatePackage,
    deletePackage
};
