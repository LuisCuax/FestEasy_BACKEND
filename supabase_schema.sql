-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ENUM Types
CREATE TYPE user_rol AS ENUM ('client', 'provider', 'admin');
CREATE TYPE user_estado AS ENUM ('active', 'blocked');
CREATE TYPE provider_suscripcion AS ENUM ('basico', 'plus');
CREATE TYPE pago_estado AS ENUM ('pagado', 'pendiente', 'fallido');
CREATE TYPE paquete_estado AS ENUM ('borrador', 'publicado', 'archivado');
CREATE TYPE carrito_estado AS ENUM ('activo', 'abandonado', 'convertido');
CREATE TYPE solicitud_estado AS ENUM ('pendiente_aprobacion', 'negociacion', 'aceptada', 'rechazada', 'completada', 'cancelada');
CREATE TYPE cotizacion_estado AS ENUM ('pendiente', 'aceptada_cliente', 'rechazada_cliente');
CREATE TYPE pago_metodo AS ENUM ('transferencia', 'efectivo', 'deposito_oxxo');
CREATE TYPE pago_solicitud_estado AS ENUM ('esperando_comprobante', 'en_revision', 'aprobado', 'rechazado');

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    correo_electronico VARCHAR(150) NOT NULL UNIQUE,
    contrasena VARCHAR(255) NOT NULL,
    rol user_rol NOT NULL,
    estado user_estado DEFAULT 'active',
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Client Profile
CREATE TABLE perfil_cliente (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    nombre_completo VARCHAR(150) NOT NULL,
    telefono VARCHAR(30),
    avatar_url VARCHAR(255),
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Service Categories
CREATE TABLE categorias_servicio (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    icono VARCHAR(100),
    activa BOOLEAN DEFAULT TRUE
);

-- Provider Profile
CREATE TABLE perfil_proveedor (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    nombre_negocio VARCHAR(150) NOT NULL,
    descripcion TEXT,
    telefono VARCHAR(30),
    avatar_url VARCHAR(255),
    direccion_formato VARCHAR(255),
    latitud DECIMAL(10, 8),
    longitud DECIMAL(11, 8),
    radio_cobertura_km INTEGER DEFAULT 20,
    tipo_suscripcion_actual provider_suscripcion DEFAULT 'basico',
    categoria_principal_id UUID REFERENCES categorias_servicio(id) ON DELETE SET NULL,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Subscription History
CREATE TABLE historial_suscripciones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    proveedor_usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    plan provider_suscripcion NOT NULL,
    monto_pagado DECIMAL(10, 2) NOT NULL,
    fecha_inicio TIMESTAMP WITH TIME ZONE NOT NULL,
    fecha_fin TIMESTAMP WITH TIME ZONE NOT NULL,
    estado_pago pago_estado DEFAULT 'pagado',
    metodo_pago VARCHAR(50),
    referencia_transaccion VARCHAR(255),
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Calendar Blocks
CREATE TABLE bloqueos_calendario (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    proveedor_usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    fecha_bloqueada DATE NOT NULL,
    motivo VARCHAR(100) DEFAULT 'Ocupado',
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Event Categories
CREATE TABLE categorias_evento (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(100) NOT NULL,
    icono VARCHAR(100)
);

-- Provider Packages
CREATE TABLE paquetes_proveedor (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    proveedor_usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    categoria_servicio_id UUID NOT NULL REFERENCES categorias_servicio(id) ON DELETE RESTRICT,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    precio_base DECIMAL(10, 2) NOT NULL,
    estado paquete_estado DEFAULT 'borrador',
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Package Items
CREATE TABLE items_paquete (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    paquete_id UUID NOT NULL REFERENCES paquetes_proveedor(id) ON DELETE CASCADE,
    nombre_item VARCHAR(150) NOT NULL,
    cantidad INTEGER NOT NULL,
    unidad VARCHAR(50),
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Cart
CREATE TABLE carrito (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cliente_usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    fecha_servicio_deseada DATE,
    direccion_servicio VARCHAR(255),
    latitud_servicio DECIMAL(10, 8),
    longitud_servicio DECIMAL(11, 8),
    estado carrito_estado DEFAULT 'activo',
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Cart Items
CREATE TABLE items_carrito (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    carrito_id UUID NOT NULL REFERENCES carrito(id) ON DELETE CASCADE,
    paquete_id UUID NOT NULL REFERENCES paquetes_proveedor(id) ON DELETE CASCADE,
    cantidad INTEGER DEFAULT 1,
    precio_unitario_momento DECIMAL(10, 2) NOT NULL,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Requests (Solicitudes)
CREATE TABLE solicitudes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    numero_solicitud SERIAL,
    cliente_usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    proveedor_usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    fecha_servicio DATE NOT NULL,
    direccion_servicio VARCHAR(255) NOT NULL,
    latitud_servicio DECIMAL(10, 8),
    longitud_servicio DECIMAL(11, 8),
    titulo_evento VARCHAR(150),
    estado solicitud_estado DEFAULT 'pendiente_aprobacion',
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Request Items
CREATE TABLE items_solicitud (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    solicitud_id UUID NOT NULL REFERENCES solicitudes(id) ON DELETE CASCADE,
    paquete_id UUID REFERENCES paquetes_proveedor(id) ON DELETE SET NULL,
    nombre_paquete_snapshot VARCHAR(150) NOT NULL,
    cantidad INTEGER NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL
);

-- Quotes (Cotizaciones)
CREATE TABLE cotizaciones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    solicitud_id UUID NOT NULL REFERENCES solicitudes(id) ON DELETE CASCADE,
    proveedor_usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    precio_total_propuesto DECIMAL(10, 2) NOT NULL,
    desglose_json JSONB,
    notas TEXT,
    estado cotizacion_estado DEFAULT 'pendiente',
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Payments (Pagos)
CREATE TABLE pagos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cotizacion_id UUID NOT NULL REFERENCES cotizaciones(id) ON DELETE RESTRICT,
    cliente_usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    proveedor_usuario_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    monto DECIMAL(10, 2) NOT NULL,
    metodo_pago pago_metodo NOT NULL,
    comprobante_url VARCHAR(255),
    estado pago_solicitud_estado DEFAULT 'esperando_comprobante',
    motivo_rechazo VARCHAR(255),
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Reviews (Resenas)
CREATE TABLE resenas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    solicitud_id UUID NOT NULL REFERENCES solicitudes(id) ON DELETE CASCADE,
    autor_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    destinatario_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    calificacion SMALLINT NOT NULL CHECK (calificacion BETWEEN 1 AND 5),
    comentario TEXT,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
