import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isVercel = Boolean(process.env.VERCEL || process.env.AWS_REGION || process.env.LAMBDA_TASK_ROOT);

// Categorías del Menú Almuerzos
export const lunchCategories = [
  { id: 'especiales_hoy', name: 'Especiales de Hoy', sort_order: 1 },
  { id: 'desayunos', name: 'Desayunos', icon: '☕', sort_order: 1.5 },
  { id: 'navidenos', name: 'Platos Navideños', icon: '🎄', sort_order: 1.8 },
  { id: 'fuertes_165', name: 'Platos Fuertes $16.500', sort_order: 2 },
  { id: 'fuertes_175', name: 'Platos Fuertes $17.500', sort_order: 3 },
  { id: 'especiales_21', name: 'Especiales & Parrilladas', sort_order: 4 },
  { id: 'picadas', name: 'Picadas Especiales', sort_order: 5 },
  { id: 'bebidas', name: 'Bebidas y Adicionales', sort_order: 6 },
];

// Categorías del Menú Comidas Rápidas (Turno Noche)
export const rapidasCategories = [
  { id: 'hamburguesas', name: 'Hamburguesas', icon: '🍔', sort_order: 20 },
  { id: 'perros_calientes', name: 'Perros Calientes', icon: '🌭', sort_order: 21 },
  { id: 'salchipapas_papas_locas', name: 'Salchipapas y Papas Locas', icon: '🍟', sort_order: 22 },
  { id: 'patacones', name: 'Patacones', icon: '🫓', sort_order: 23 },
  { id: 'sandwich', name: 'Sándwich', icon: '🥪', sort_order: 24 },
  { id: 'picadas_noche', name: 'Picadas Noche', icon: '🥩', sort_order: 25 },
  { id: 'especiales_noche', name: 'Especiales Noche', icon: '🔥', sort_order: 26 },
  { id: 'granizados_jugos', name: 'Granizados y Jugos', icon: '🥤', sort_order: 27 },
  { id: 'bebidas_rapidas', name: 'Bebidas', icon: '🧊', sort_order: 28 },
];

// Categorías de Convenios Institucionales y Dietas Hospitalarias (Clínica Primero de Mayo y Empresas)
export const conveniosCategories = [
  { id: 'convenios_clinica', name: 'CONVENIOS_CLINICA', icon: '🏥', sort_order: 30 },
];

export const fallbackCategories = [...lunchCategories, ...rapidasCategories, ...conveniosCategories];

export const CORPORATE_CUSTOMERS = [
  { id: 9001, name: 'Clínica Primero de Mayo (Pacientes)', phone: 'CONV-CLINICA-PAC', address: 'Clínica Primero de Mayo - Área Hospitalización', neighborhood: 'Convenio Institucional Pacientes', notes: 'Dietas hospitalarias + Domicilios por turno', es_institucional: true },
  { id: 9002, name: 'Clínica Primero de Mayo (Personal)', phone: 'CONV-CLINICA-PER', address: 'Clínica Primero de Mayo - Personal Médico/Admin', neighborhood: 'Convenio Institucional Personal', notes: 'Cuenta corporativa personal Clínica Primero de Mayo', es_institucional: true },
  { id: 9003, name: 'Terpel Aeropuerto', phone: 'CONV-TERPEL', address: 'Estación Terpel Aeropuerto', neighborhood: 'Convenio Corporativo', notes: 'Tarifa exclusiva Almuerzo Especial Terpel', es_institucional: true },
  { id: 9004, name: 'Vanti', phone: 'CONV-VANTI', address: 'Sede Corporativa Vanti', neighborhood: 'Convenio Corporativo', notes: 'Cuenta corporativa Vanti', es_institucional: true },
  { id: 9005, name: 'TuboDrilling', phone: 'CONV-TUBODRILLING', address: 'Base Operativa TuboDrilling', neighborhood: 'Convenio Corporativo', notes: 'Incluye Desayuno Tubo y almuerzos corporativos', es_institucional: true },
  { id: 9006, name: 'Funeraria La Fe', phone: 'CONV-FUNERARIA-FE', address: 'Funeraria La Fe', neighborhood: 'Convenio Corporativo', notes: 'Cuenta corporativa Funeraria La Fe', es_institucional: true },
];

export const fallbackDailySpecials = {
  sopa: 'Campesina',
  sopa_dia: 'Campesina',
  principios: ['Calabacín al huevo', 'Lentejas caseras', 'Frijoles caseros'],
  acompanamientos: ['Puré de ahuyama', 'Deditos', 'Tajadas maduras'],
  especiales_16500: ['Hígado al ajillo', 'Desgranado de carne'],
  especiales_16500_etiqueta: '⭐ SOLO POR HOY',
  mostrar_rotativos_16k: true,
  especial_arroz_nombre: 'Arroz ranchero',
  especial_arroz_etiqueta: '⭐ SOLO LOS LUNES',
  especial_arroz_precio: 18000,
  mostrar_rotativo_fin_semana: true,
  updated_at: new Date().toISOString()
};

export const lunchProductList = [
  // Plato de Prueba de Impresión Térmica SAT Q22
  { id: 'test-print-sat', name: '🔥 Combo Prueba Impresión SAT Q22', price: 1000, category_id: 'fuertes_165', description: 'Plato de prueba rápida para calibrar corte e impresión en impresora térmica SAT Q22 (80mm).', is_active: 1, is_featured: 1, sort_order: -999, menu_type: 'almuerzo' },

  // Desayunos con recuadro de especificaciones / notas
  { id: 'des-tubo', name: 'Desayuno Tubo', price: 14000, category_id: 'desayunos', description: 'Convenio TuboDrilling con notas y especificaciones.', is_active: 1, is_featured: 1, sort_order: -10, menu_type: 'almuerzo' },
  { id: 'des-personal', name: 'Desayuno Personal', price: 14000, category_id: 'desayunos', description: 'Desayuno personal con notas y especificaciones.', is_active: 1, is_featured: 1, sort_order: -9, menu_type: 'almuerzo' },

  // Platos Navideños ($30.000 - Solo por hoy, sincronizados con Neon IDs 200-205)
  { id: 'nav-lomo-horno', neon_id: 200, name: 'Lomo al horno (Navideño)', display_name: 'Lomo al horno', price: 30000, category_id: 'navidenos', description: 'Plato navideño especial solo por hoy. Lomo al horno.', is_active: 1, is_featured: 1, sort_order: 0, menu_type: 'almuerzo', special_badge: '🎄 SOLO POR HOY' },
  { id: 'nav-rollito-pechuga', neon_id: 201, name: 'Rollito de pechuga con jamón y queso (Navideño)', display_name: 'Rollito de pechuga con jamón y queso', price: 30000, category_id: 'navidenos', description: 'Plato navideño especial solo por hoy. Rollito de pechuga relleno de jamón y queso.', is_active: 1, is_featured: 1, sort_order: 1, menu_type: 'almuerzo', special_badge: '🎄 SOLO POR HOY' },
  { id: 'nav-costillas-bbq', neon_id: 202, name: 'Costillas BBQ (Navideño)', display_name: 'Costillas BBQ', price: 30000, category_id: 'navidenos', description: 'Plato navideño especial solo por hoy. Costillas BBQ.', is_active: 1, is_featured: 1, sort_order: 2, menu_type: 'almuerzo', special_badge: '🎄 SOLO POR HOY' },
  { id: 'nav-pechuga-tocineta', neon_id: 203, name: 'Pechuga con tocineta y champiñones (Navideño)', display_name: 'Pechuga con tocineta y champiñones', price: 30000, category_id: 'navidenos', description: 'Plato navideño especial solo por hoy. Pechuga con tocineta y champiñones.', is_active: 1, is_featured: 1, sort_order: 3, menu_type: 'almuerzo', special_badge: '🎄 SOLO POR HOY' },
  { id: 'nav-churrasco', neon_id: 204, name: 'Churrasco (Navideño)', display_name: 'Churrasco', price: 30000, category_id: 'navidenos', description: 'Plato navideño especial solo por hoy. Churrasco.', is_active: 1, is_featured: 1, sort_order: 4, menu_type: 'almuerzo', special_badge: '🎄 SOLO POR HOY' },
  { id: 'nav-pechuga-maiz', neon_id: 205, name: 'Pechuga gratinada con maíz (Navideño)', display_name: 'Pechuga gratinada con maíz', price: 30000, category_id: 'navidenos', description: 'Plato navideño especial solo por hoy. Pechuga gratinada con maíz.', is_active: 1, is_featured: 1, sort_order: 5, menu_type: 'almuerzo', special_badge: '🎄 SOLO POR HOY' },

  // $16.500
  { id: 't1-0', name: 'Milanesa de pollo', price: 16500, category_id: 'fuertes_165', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 0 },
  { id: 't1-1', name: 'Nuggets de pollo', price: 16500, category_id: 'fuertes_165', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 1 },
  { id: 't1-2', name: 'Pernil frito', price: 16500, category_id: 'fuertes_165', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 2 },
  { id: 't1-3', name: 'Pernil bbq', price: 16500, category_id: 'fuertes_165', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 3 },
  { id: 't1-4', name: 'Lomo de cerdo a la plancha', price: 16500, category_id: 'fuertes_165', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 4 },
  { id: 't1-5', name: 'Hígado en bistec', price: 16500, category_id: 'fuertes_165', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 5 },
  { id: 't1-6', name: 'Chuleta de cerdo', price: 16500, category_id: 'fuertes_165', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 6 },
  { id: 't1-7', name: 'Hígado al ajillo', price: 16500, category_id: 'fuertes_165', description: 'Especial del día. Incluye sopa, principio y acompañamiento.', is_active: 1, is_featured: 1, sort_order: 7, special_badge: '⭐ SOLO POR HOY' },
  { id: 't1-8', name: 'Desgranado de carne', price: 16500, category_id: 'fuertes_165', description: 'Especial del día. Incluye sopa, principio y acompañamiento.', is_active: 1, is_featured: 1, sort_order: 8, special_badge: '⭐ SOLO POR HOY' },

  // $17.500
  { id: 't2-0', name: 'Carne a la plancha', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 0 },
  { id: 't2-1', name: 'Carne en bistec', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 1 },
  { id: 't2-2', name: 'Carne bbq', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 2 },
  { id: 't2-3', name: 'Pechuga a la plancha', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 3 },
  { id: 't2-4', name: 'Pechuga en salsa criolla', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 4 },
  { id: 't2-5', name: 'Pechuga apanada', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 5 },
  { id: 't2-6', name: 'Pechuga bbq', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 6 },
  { id: 't2-6b', name: 'Pechuga al ajillo', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 6 },
  { id: 't2-7', name: 'Pernil hawaiano', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 7 },
  { id: 't2-8', name: 'Lomo de cerdo a la bbq', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 8 },
  { id: 't2-9', name: 'Lomo de cerdo al ajillo', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 9 },
  { id: 't2-10', name: 'Chuleta de cerdo al ajillo', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 10 },
  { id: 't2-11', name: 'Chuleta de cerdo a la bbq', price: 17500, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 11 },

  // $18.000 (Identificadores únicos fijos y nombres canónicos en español)
  { id: 'bandeja_paisa', neon_id: 20, name: 'Bandeja paisa', price: 18000, category_id: 'fuertes_175', description: 'Plato típico tradicional con carne, chicharrón, huevo, arroz y frijol.', is_active: 1, is_featured: 1, sort_order: 12 },
  { id: 'alitas_bbq', neon_id: 21, name: 'Alitas BBQ', price: 18000, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 13 },
  { id: 'creps_pollo', neon_id: 22, name: 'Creps de pollo', price: 18000, category_id: 'fuertes_175', description: 'Incluye sopa del día, principio y acompañamiento a elección.', is_active: 1, is_featured: 0, sort_order: 14 },
  { id: 'bistec_caballo', neon_id: 23, name: 'Bistec a caballo', price: 18000, category_id: 'fuertes_175', description: 'Carne en salsa criolla coronada con huevo frito.', is_active: 1, is_featured: 0, sort_order: 15 },
  { id: 'pechuga_hawaiana', neon_id: 24, name: 'Pechuga hawaiana', price: 18000, category_id: 'fuertes_175', description: 'Pechuga gratinada con piña caramelizada y queso.', is_active: 1, is_featured: 0, sort_order: 16 },
  { id: 'pechuga_bechamel', neon_id: 63, name: 'Pechuga en salsa bechamel', price: 18000, category_id: 'fuertes_175', description: 'Pechuga bañada en salsa bechamel casera. Incluye sopa, principio y acompañamiento.', is_active: 1, is_featured: 0, sort_order: 16.5 },
  { id: 'combo_personal', neon_id: 25, name: 'Combo Personal', price: 18000, category_id: 'fuertes_175', tipo_producto: 'combo', description: 'Incluye arroz especial del día, papas a la francesa, proteína a elección (Lomo de cerdo a la plancha o Milanesa de pollo) y bebida (Gaseosa o Botella con Agua).', is_active: 1, is_featured: 0, sort_order: 17 },
  { id: 'sancocho_gallina', neon_id: 26, name: 'Sancocho de gallina', price: 18000, category_id: 'fuertes_175', description: 'Tradicional sancocho de gallina criolla con plátano, yuca, mazorca, arroz y aguacate.', is_active: 1, is_featured: 0, sort_order: 17.05 },
  { id: 'arroz_pollo', neon_id: 29, name: 'Arroz con pollo', price: 18000, category_id: 'fuertes_175', description: 'Arroz amarillo sazonado con pechuga desmechada y verduras frescas.', is_active: 1, is_featured: 0, sort_order: 17.1 },
  { id: 'espagueti_pollo', neon_id: 132, name: 'Espagueti con pollo', price: 18000, category_id: 'fuertes_175', description: 'Pasta en salsa suave con generosos trozos de pechuga de pollo.', is_active: 1, is_featured: 0, sort_order: 17.2 },
  { id: 'arroz_campesino', neon_id: 30, name: 'Arroz campesino', price: 18000, category_id: 'fuertes_175', description: 'Arroz salteado estilo campesino con carnes mixtas, maíz dulce y plátano.', is_active: 1, is_featured: 0, sort_order: 17.3 },
  { id: 'arroz_mixto', neon_id: 131, name: 'Arroz mixto', price: 18000, category_id: 'fuertes_175', description: 'Arroz especial con carnes mixtas salteadas.', is_active: 1, is_featured: 0, sort_order: 17.4 },
  { id: 'arroz_paisa', neon_id: 133, name: 'Arroz paisa', price: 18000, category_id: 'fuertes_175', description: 'Arroz salteado con chicharrón, chorizo, maíz tierno y maduritos.', is_active: 1, is_featured: 0, sort_order: 17.5 },
  { id: 'espaguetis_bolonesa', neon_id: 28, name: 'Espaguetis boloñesa', price: 18000, category_id: 'fuertes_175', description: 'Espaguetis en clásica salsa boloñesa con carne molida sazonada.', is_active: 1, is_featured: 0, sort_order: 17.6 },
  { id: 'arroz_ranchero', neon_id: 64, name: 'Arroz ranchero', price: 18000, category_id: 'fuertes_175', description: 'Arroz especial de la casa con carnes y maíz.', is_active: 1, is_featured: 1, sort_order: 18, special_badge: '⭐ SOLO LOS LUNES' },

  // $21.000
  { id: 'esp-0', name: 'Sobrebarriga dorada', price: 21000, category_id: 'especiales_21', description: 'Corte suave y dorado a las brasas.', is_active: 1, is_featured: 0, sort_order: 0 },
  { id: 'esp-1', name: 'Bagre frito', price: 21000, category_id: 'especiales_21', description: 'Pescado fresco del día con patacón.', is_active: 1, is_featured: 0, sort_order: 1 },
  { id: 'esp-2', name: 'Bagre al ajillo', price: 21000, category_id: 'especiales_21', description: 'Bañado en reducción cremosa de ajo y finas hierbas.', is_active: 1, is_featured: 0, sort_order: 2 },
  { id: 'esp-3', name: 'Róbalo apanado', price: 21000, category_id: 'especiales_21', description: 'Filete de róbalo crocante.', is_active: 1, is_featured: 0, sort_order: 3 },
  { id: 'esp-4', name: 'Róbalo al ajillo', price: 21000, category_id: 'especiales_21', description: 'Filete bañado en salsa de ajillo.', is_active: 1, is_featured: 0, sort_order: 4 },
  { id: 'esp-alm-papas-francesa', name: 'Almuerzo con papas a la francesa', price: 21000, category_id: 'especiales_21', description: 'Almuerzo completo servido con crujientes papas a la francesa, sopa y principios del día.', is_active: 1, is_featured: 0, sort_order: 5 },

  // $22.000
  { id: 'esp-5', name: 'Bagre sudado', price: 22000, category_id: 'especiales_21', description: 'En jugo natural de tomate criollo y cebolla.', is_active: 1, is_featured: 0, sort_order: 5 },
  { id: 'esp-6', name: 'Bagre frito sudado', price: 22000, category_id: 'especiales_21', description: 'Bagre frito bañado en salsa criolla sudada.', is_active: 1, is_featured: 0, sort_order: 6 },
  { id: 'esp-7', name: 'Mojarra frita', price: 22000, category_id: 'especiales_21', description: 'Mojarra entera frita bien crocante con patacones.', is_active: 1, is_featured: 0, sort_order: 7 },
  { id: 'esp-8', name: 'Mojarra sudada', price: 22000, category_id: 'especiales_21', description: 'Mojarra entera en salsa criolla casera.', is_active: 1, is_featured: 0, sort_order: 8 },
  { id: 'esp-9', name: 'Mojarra frita sudada', price: 22000, category_id: 'especiales_21', description: 'Mojarra frita bañada en hogao y salsa criolla.', is_active: 1, is_featured: 0, sort_order: 9 },
  { id: 'esp-10', name: 'Mini cazuela de mariscos', price: 22000, category_id: 'especiales_21', description: 'Porción personal de cazuela cremosa de mariscos.', is_active: 1, is_featured: 0, sort_order: 10 },

  // $23.000
  { id: 'esp-11', name: 'Costillas bbq', price: 23000, category_id: 'especiales_21', description: 'Costillas ahumadas bañadas en salsa BBQ casera.', is_active: 1, is_featured: 0, sort_order: 11 },
  { id: 'esp-12', name: 'Pechuga con maíz gratinada', price: 23000, category_id: 'especiales_21', description: 'Pechuga a la plancha con crema de maíz y queso gratinado.', is_active: 1, is_featured: 0, sort_order: 12 },
  { id: 'esp-13', name: 'Pechuga en champiñones', price: 23000, category_id: 'especiales_21', description: 'Filete de pechuga con salsa cremosa de champiñones.', is_active: 1, is_featured: 0, sort_order: 13 },
  { id: 'esp-combo-san-parrilla', name: 'Combo San Parrilla', price: 23000, category_id: 'especiales_21', tipo_producto: 'combo', description: 'Incluye arroz especial del día, papas a la francesa, proteína a elección (Lomo de cerdo a la plancha, Milanesa de pollo o Pernil frito) y bebida (Gaseosa o Botella con Agua).', is_active: 1, is_featured: 1, sort_order: 14 },

  // $27.500
  { id: 'esp-14', name: 'Churrasco', price: 27500, category_id: 'especiales_21', description: 'Corte de res jugoso asado al carbón.', is_active: 1, is_featured: 1, sort_order: 14 },
  { id: 'esp-15', name: 'Parrillada', price: 27500, category_id: 'especiales_21', description: 'Combinación de carnes a la parrilla con papa salada y arepa.', is_active: 1, is_featured: 1, sort_order: 15 },
  { id: 'esp-16', name: 'Pechuga con tocineta y champ.', price: 27500, category_id: 'especiales_21', description: 'Pechuga gratinada con tocineta y champiñones.', is_active: 1, is_featured: 0, sort_order: 16 },
  { id: 'esp-17', name: 'Pollo Santo domingo', price: 27500, category_id: 'especiales_21', description: 'Receta tradicional San Parrilla.', is_active: 1, is_featured: 0, sort_order: 17 },
  { id: 'esp-18', name: 'Llanera mixta', price: 27500, category_id: 'especiales_21', description: 'Carne a la llanera con chunchullo y plátano.', is_active: 1, is_featured: 0, sort_order: 18 },
  { id: 'esp-19', name: 'Parrilla mixta', price: 27500, category_id: 'especiales_21', description: 'Res, cerdo y pollo a las brasas.', is_active: 1, is_featured: 1, sort_order: 19 },
  { id: 'esp-20', name: 'Carne grande', price: 27500, category_id: 'especiales_21', description: 'Porción generosa de carne asada para buen apetito.', is_active: 1, is_featured: 0, sort_order: 20 },
  { id: 'esp-21', name: 'Pechuga grande', price: 27500, category_id: 'especiales_21', description: 'Doble pechuga a la plancha.', is_active: 1, is_featured: 0, sort_order: 21 },
  { id: 'esp-22', name: 'Mini cazuela de camarones', price: 27500, category_id: 'especiales_21', description: 'Cazuela cremosa de camarones al ajillo.', is_active: 1, is_featured: 0, sort_order: 22 },
  { id: 'esp-23', name: 'Mini cazuela de bagre', price: 27500, category_id: 'especiales_21', description: 'Cazuela tradicional de bagre en leche de coco.', is_active: 1, is_featured: 0, sort_order: 23 },

  // $33.000
  { id: 'esp-24', name: 'Cazuela de mariscos', price: 33000, category_id: 'especiales_21', description: 'Cremosa y cargada de mariscos frescos.', is_active: 1, is_featured: 1, sort_order: 24 },
  { id: 'esp-25', name: 'Róbalo a la marinera', price: 33000, category_id: 'especiales_21', description: 'Filete coronado con mariscos en salsa.', is_active: 1, is_featured: 0, sort_order: 25 },
  { id: 'esp-26', name: 'Bagre a la marinera', price: 33000, category_id: 'especiales_21', description: 'Bagre bañado en salsa marinera.', is_active: 1, is_featured: 0, sort_order: 26 },
  { id: 'esp-27', name: 'Róbalo con camarones', price: 33000, category_id: 'especiales_21', description: 'Exquisito filete con camarones salteados.', is_active: 1, is_featured: 0, sort_order: 27 },

  // Picadas
  { id: 'pic-1', name: 'Picada x 1', price: 27500, category_id: 'picadas', description: 'Picada por uno. Variedad de carnes y acompañamiento para una persona.', is_active: 1, is_featured: 0, sort_order: 0 },
  { id: 'pic-2', name: 'Picada x 2', price: 30000, category_id: 'picadas', description: 'Perfecta para compartir en pareja. Incluye carnes, chorizo y papas.', is_active: 1, is_featured: 0, sort_order: 1 },
  { id: 'pic-3', name: 'Picada x 3', price: 44000, category_id: 'picadas', description: 'Gran porción familiar para tres personas.', is_active: 1, is_featured: 0, sort_order: 2 },
  { id: 'pic-4', name: 'Picada Berraca', price: 55000, category_id: 'picadas', description: 'Chicharrón crujiente, costilla, lomo y papitas criollas.', is_active: 1, is_featured: 1, sort_order: 3 },

  // Bebidas y Adicionales
  { id: 'beb-8', name: 'Botella de Agua', price: 3000, category_id: 'bebidas', description: 'Botella de agua personal refrescante.', is_active: 1, is_featured: 0, sort_order: 0 },
  { id: 'beb-5', name: 'Cerveza Club Colombia / Águila', price: 5500, category_id: 'bebidas', description: 'Botella fría.', is_active: 1, is_featured: 0, sort_order: 1 },
  { id: 'beb-2', name: 'Gaseosa 1.5L', price: 8000, category_id: 'bebidas', description: 'Ideal para compartir.', is_active: 1, is_featured: 0, sort_order: 2 },
  { id: 'beb-1', name: 'Gaseosa 400ml', price: 4000, category_id: 'bebidas', description: 'Postobón, Coca-Cola o Pepsi bien fría.', is_active: 1, is_featured: 0, sort_order: 3 },
  { id: 'beb-3', name: 'Jugo Natural en Agua', price: 8500, category_id: 'bebidas', description: 'Mango, Maracuyá, Mora, Lulo o Fresa.', is_active: 1, is_featured: 0, sort_order: 4 },
  { id: 'beb-4', name: 'Jugo Natural en Leche', price: 9500, category_id: 'bebidas', description: 'Cremoso y refrescante.', is_active: 1, is_featured: 0, sort_order: 5 },
  { id: 'beb-9', name: 'Soda', price: 4500, category_id: 'bebidas', description: 'Soda bien fría.', is_active: 1, is_featured: 0, sort_order: 6 },
  { id: 'beb-6', name: 'Porción de Papas a la Francesa', price: 5500, category_id: 'bebidas', description: 'Papas crocantes.', is_active: 1, is_featured: 0, sort_order: 7 },
];

export const rapidasProductList = [
  // Hamburguesas
  { id: 'rap-ham-1', name: 'Hamburguesa Clásica', price: 15500, category_id: 'hamburguesas', menu_type: 'rapidas', is_active: 1, sort_order: 1 },
  { id: 'rap-ham-2', name: 'Hamburguesa Chicken', price: 18000, category_id: 'hamburguesas', menu_type: 'rapidas', is_active: 1, sort_order: 2 },
  { id: 'rap-ham-3', name: 'Choriburguer', price: 20000, category_id: 'hamburguesas', menu_type: 'rapidas', is_active: 1, sort_order: 3 },
  { id: 'rap-ham-4', name: 'Hamburguesa Space', price: 20500, category_id: 'hamburguesas', menu_type: 'rapidas', is_active: 1, sort_order: 4 },
  { id: 'rap-ham-5', name: 'Hamburguesa Tentación', price: 22500, category_id: 'hamburguesas', menu_type: 'rapidas', is_active: 1, sort_order: 5 },
  { id: 'rap-ham-6', name: 'Big Burguer', price: 23500, category_id: 'hamburguesas', menu_type: 'rapidas', is_active: 1, sort_order: 6 },
  { id: 'rap-ham-7', name: 'Hamburguesa Crunch Master', price: 26000, category_id: 'hamburguesas', menu_type: 'rapidas', is_active: 1, sort_order: 7 },
  { id: 'rap-ham-8', name: 'Hamburguesa Berraca', price: 26000, category_id: 'hamburguesas', menu_type: 'rapidas', is_active: 1, sort_order: 8 },

  // Perros Calientes
  { id: 'rap-per-1', name: 'Perro Americano', price: 15500, category_id: 'perros_calientes', menu_type: 'rapidas', is_active: 1, sort_order: 9 },
  { id: 'rap-per-2', name: 'Choriperro', price: 16000, category_id: 'perros_calientes', menu_type: 'rapidas', is_active: 1, sort_order: 10 },
  { id: 'rap-per-3', name: 'Perro Hawaiano (Carne)', price: 17500, category_id: 'perros_calientes', menu_type: 'rapidas', is_active: 1, sort_order: 11 },
  { id: 'rap-per-4', name: 'Perro Hawaiano (Pollo)', price: 17500, category_id: 'perros_calientes', menu_type: 'rapidas', is_active: 1, sort_order: 12 },
  { id: 'rap-per-5', name: 'Perro Loco', price: 18500, category_id: 'perros_calientes', menu_type: 'rapidas', is_active: 1, sort_order: 13 },
  { id: 'rap-per-6', name: 'Perro Especial', price: 19500, category_id: 'perros_calientes', menu_type: 'rapidas', is_active: 1, sort_order: 14 },
  { id: 'rap-per-7', name: 'Perro Extra-Largo', price: 30000, category_id: 'perros_calientes', menu_type: 'rapidas', is_active: 1, sort_order: 15 },

  // Salchipapas y Papas Locas
  { id: 'rap-sal-1', name: 'Salchipapa Clásica', price: 15500, category_id: 'salchipapas_papas_locas', menu_type: 'rapidas', is_active: 1, sort_order: 16 },
  { id: 'rap-sal-2', name: 'Salchipapa Especial de Carne', price: 22000, category_id: 'salchipapas_papas_locas', menu_type: 'rapidas', is_active: 1, sort_order: 17 },
  { id: 'rap-sal-3', name: 'Salchipapa Especial de Pollo', price: 22000, category_id: 'salchipapas_papas_locas', menu_type: 'rapidas', is_active: 1, sort_order: 18 },
  { id: 'rap-pap-1', name: 'Papas Locas Clásicas (Carne)', price: 17000, category_id: 'salchipapas_papas_locas', menu_type: 'rapidas', is_active: 1, sort_order: 19 },
  { id: 'rap-pap-2', name: 'Papas Locas Clásicas (Pollo)', price: 17000, category_id: 'salchipapas_papas_locas', menu_type: 'rapidas', is_active: 1, sort_order: 20 },
  { id: 'rap-pap-3', name: 'Papas Locas Mixtas', price: 22000, category_id: 'salchipapas_papas_locas', menu_type: 'rapidas', is_active: 1, sort_order: 21 },
  { id: 'rap-pap-4', name: 'Papas Locas San Parrilla', price: 24000, category_id: 'salchipapas_papas_locas', menu_type: 'rapidas', is_active: 1, sort_order: 22 },

  // Patacones
  { id: 'rap-pat-1', name: 'Patacón Clásico (Carne)', price: 15500, category_id: 'patacones', menu_type: 'rapidas', is_active: 1, sort_order: 23 },
  { id: 'rap-pat-2', name: 'Patacón Clásico (Pollo)', price: 15500, category_id: 'patacones', menu_type: 'rapidas', is_active: 1, sort_order: 24 },
  { id: 'rap-pat-3', name: 'Patacón Porky', price: 17000, category_id: 'patacones', menu_type: 'rapidas', is_active: 1, sort_order: 25 },
  { id: 'rap-pat-4', name: 'Patacón Mixto', price: 19500, category_id: 'patacones', menu_type: 'rapidas', is_active: 1, sort_order: 26 },
  { id: 'rap-pat-5', name: 'Patacón San Parrilla', price: 21000, category_id: 'patacones', menu_type: 'rapidas', is_active: 1, sort_order: 27 },

  // Sándwich
  { id: 'rap-san-1', name: 'Sándwich Clásico (Carne)', price: 15500, category_id: 'sandwich', menu_type: 'rapidas', is_active: 1, sort_order: 28 },
  { id: 'rap-san-2', name: 'Sándwich Clásico (Pollo)', price: 15500, category_id: 'sandwich', menu_type: 'rapidas', is_active: 1, sort_order: 29 },
  { id: 'rap-san-3', name: 'Sándwich Granjero', price: 16500, category_id: 'sandwich', menu_type: 'rapidas', is_active: 1, sort_order: 30 },
  { id: 'rap-san-4', name: 'Sándwich Porky', price: 19500, category_id: 'sandwich', menu_type: 'rapidas', is_active: 1, sort_order: 31 },
  { id: 'rap-san-5', name: 'Sándwich San Parrilla', price: 21000, category_id: 'sandwich', menu_type: 'rapidas', is_active: 1, sort_order: 32 },

  // Picadas Noche
  { id: 'rap-pic-1', name: 'Picada Personal', price: 27500, category_id: 'picadas_noche', menu_type: 'rapidas', is_active: 1, sort_order: 33 },
  { id: 'rap-pic-2', name: 'Picada Dúo', price: 50000, category_id: 'picadas_noche', menu_type: 'rapidas', is_active: 1, sort_order: 34 },
  { id: 'rap-pic-3', name: 'Picada Trío', price: 66000, category_id: 'picadas_noche', menu_type: 'rapidas', is_active: 1, sort_order: 35 },
  { id: 'rap-pic-4', name: 'Picada Berraca Noche', price: 55000, category_id: 'picadas_noche', menu_type: 'rapidas', is_active: 1, sort_order: 36 },

  // Especiales Noche
  { id: 'rap-esp-1', name: 'Bandeja San Parrilla (Carne a la plancha)', price: 21000, category_id: 'especiales_noche', menu_type: 'rapidas', is_active: 1, sort_order: 37 },
  { id: 'rap-esp-2', name: 'Bandeja San Parrilla (Pechuga a la plancha)', price: 21000, category_id: 'especiales_noche', menu_type: 'rapidas', is_active: 1, sort_order: 38 },
  { id: 'rap-esp-3', name: 'Bandeja San Parrilla (Lomo a la plancha)', price: 21000, category_id: 'especiales_noche', menu_type: 'rapidas', is_active: 1, sort_order: 39 },
  { id: 'rap-esp-4', name: 'Bandeja San Parrilla (Chuleta a la plancha)', price: 21000, category_id: 'especiales_noche', menu_type: 'rapidas', is_active: 1, sort_order: 40 },
  { id: 'rap-esp-5', name: 'Alitas BBQ (Noche)', price: 22000, category_id: 'especiales_noche', menu_type: 'rapidas', is_active: 1, sort_order: 41 },
  { id: 'rap-esp-6', name: 'Alitas Apanadas', price: 22000, category_id: 'especiales_noche', menu_type: 'rapidas', is_active: 1, sort_order: 42 },
  { id: 'rap-esp-7', name: 'Costillitas BBQ', price: 23000, category_id: 'especiales_noche', menu_type: 'rapidas', is_active: 1, sort_order: 43 },

  // Granizados y Jugos
  { id: 'rap-jug-1', name: 'Jugo / Granizado en Agua', price: 8500, category_id: 'granizados_jugos', menu_type: 'rapidas', is_active: 1, sort_order: 44, has_flavor: 1 },
  { id: 'rap-jug-2', name: 'Jugo / Granizado en Leche', price: 9500, category_id: 'granizados_jugos', menu_type: 'rapidas', is_active: 1, sort_order: 45, has_flavor: 1 },
  { id: 'rap-jug-3', name: 'Limonada Cerezada', price: 10000, category_id: 'granizados_jugos', menu_type: 'rapidas', is_active: 1, sort_order: 46 },

  // Bebidas
  { id: 'rap-beb-1', name: 'Botella de Agua', price: 3000, category_id: 'bebidas_rapidas', menu_type: 'rapidas', is_active: 1, sort_order: 47 },
  { id: 'rap-beb-2', name: 'Soda', price: 4500, category_id: 'bebidas_rapidas', menu_type: 'rapidas', is_active: 1, sort_order: 48 },
  { id: 'rap-beb-3', name: 'Gaseosa P400', price: 4000, category_id: 'bebidas_rapidas', menu_type: 'rapidas', is_active: 1, sort_order: 49 },
  { id: 'rap-beb-4', name: 'Gaseosa 1.5L', price: 8000, category_id: 'bebidas_rapidas', menu_type: 'rapidas', is_active: 1, sort_order: 50 },
  { id: 'rap-beb-5', name: 'Gaseosa Mega', price: 13500, category_id: 'bebidas_rapidas', menu_type: 'rapidas', is_active: 1, sort_order: 51 },
  { id: 'rap-beb-6', name: 'Cerveza Club Colombia / Águila', price: 5500, category_id: 'bebidas_rapidas', menu_type: 'rapidas', is_active: 1, sort_order: 52 },
];

export const conveniosProductList = [
  // Clínica Primero de Mayo (Pacientes) - Desayuno (9 dietas)
  { id: 'conv-des-normal', name: 'Desayuno Clínica - Dieta Normal', price: 12000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 100, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Normal' },
  { id: 'conv-des-hiposodica', name: 'Desayuno Clínica - Dieta Hiposódica', price: 12000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 101, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-des-hipoglucida', name: 'Desayuno Clínica - Dieta Hipoglúcida', price: 12000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 102, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-des-hipo-ambas', name: 'Desayuno Clínica - Dieta Hiposódica e Hipoglúcida', price: 12000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 103, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-des-liquida', name: 'Desayuno Clínica - Dieta Líquida', price: 12000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 104, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Líquida' },
  { id: 'conv-des-liq-hiposodica', name: 'Desayuno Clínica - Dieta Líquida Hiposódica', price: 12000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 105, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-des-liq-hipoglucida', name: 'Desayuno Clínica - Dieta Líquida Hipoglúcida', price: 12000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 106, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-des-hiperproteica', name: 'Desayuno Clínica - Dieta Hiperproteica', price: 12000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 107, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Hiperproteica' },
  { id: 'conv-des-blanda', name: 'Desayuno Clínica - Dieta Blanda', price: 12000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 108, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Blanda' },

  // Clínica Primero de Mayo (Pacientes) - Almuerzo (9 dietas)
  { id: 'conv-alm-normal', name: 'Almuerzo Clínica - Dieta Normal', price: 16500, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 110, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Normal' },
  { id: 'conv-alm-hiposodica', name: 'Almuerzo Clínica - Dieta Hiposódica', price: 16500, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 111, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-alm-hipoglucida', name: 'Almuerzo Clínica - Dieta Hipoglúcida', price: 16500, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 112, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-alm-hipo-ambas', name: 'Almuerzo Clínica - Dieta Hiposódica e Hipoglúcida', price: 16500, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 113, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-alm-liquida', name: 'Almuerzo Clínica - Dieta Líquida', price: 16500, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 114, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Líquida' },
  { id: 'conv-alm-liq-hiposodica', name: 'Almuerzo Clínica - Dieta Líquida Hiposódica', price: 16500, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 115, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-alm-liq-hipoglucida', name: 'Almuerzo Clínica - Dieta Líquida Hipoglúcida', price: 16500, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 116, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-alm-hiperproteica', name: 'Almuerzo Clínica - Dieta Hiperproteica', price: 16500, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 117, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Hiperproteica' },
  { id: 'conv-alm-blanda', name: 'Almuerzo Clínica - Dieta Blanda', price: 16500, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 118, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Blanda' },

  // Clínica Primero de Mayo (Pacientes) - Cena (9 dietas)
  { id: 'conv-cen-normal', name: 'Cena Clínica - Dieta Normal', price: 15000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 120, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Normal' },
  { id: 'conv-cen-hiposodica', name: 'Cena Clínica - Dieta Hiposódica', price: 15000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 121, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-cen-hipoglucida', name: 'Cena Clínica - Dieta Hipoglúcida', price: 15000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 122, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-cen-hipo-ambas', name: 'Cena Clínica - Dieta Hiposódica e Hipoglúcida', price: 15000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 123, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-cen-liquida', name: 'Cena Clínica - Dieta Líquida', price: 15000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 124, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Líquida' },
  { id: 'conv-cen-liq-hiposodica', name: 'Cena Clínica - Dieta Líquida Hiposódica', price: 15000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 125, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-cen-liq-hipoglucida', name: 'Cena Clínica - Dieta Líquida Hipoglúcida', price: 15000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 126, description: 'Clínica Primero de Mayo (Pacientes) — Incluye Botella con Agua ($0)' },
  { id: 'conv-cen-hiperproteica', name: 'Cena Clínica - Dieta Hiperproteica', price: 15000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 127, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Hiperproteica' },
  { id: 'conv-cen-blanda', name: 'Cena Clínica - Dieta Blanda', price: 15000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 128, description: 'Clínica Primero de Mayo (Pacientes) — Dieta Blanda' },

  // Botella con Agua ($0) automática para dietas Hipo + Convenios Corporativos
  { id: 'conv-agua-hipo', name: 'Botella con Agua (Dieta Hipo Clínica)', price: 0, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 130, description: 'Incluida automáticamente en dietas Hiposódicas e Hipoglúcidas ($0)' },
  { id: 'conv-desayuno-tubo', name: 'Desayuno Tubo', price: 14000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 131, description: 'Convenio Corporativo TuboDrilling' },
  { id: 'conv-desayuno-personal', name: 'Desayuno Personal', price: 14000, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 131.5, description: 'Desayuno Personal con especificaciones' },
  { id: 'conv-almuerzo-terpel', name: 'Almuerzo Especial Terpel', price: 16500, category_id: 'convenios_clinica', menu_type: 'convenios', is_active: 1, sort_order: 132, description: 'Tarifa exclusiva pactada Convenio Terpel Aeropuerto' },
];

export const initialProductList = [...lunchProductList, ...rapidasProductList, ...conveniosProductList];

let db = null;

// Initialize SQLite only in non-serverless local environments
if (!isVercel) {
  try {
    const modName = 'node' + ':sqlite';
    const sqlite = require(modName);
    if (sqlite && sqlite.DatabaseSync) {
      const dataDir = path.resolve(__dirname, '../../data');
      if (!fs.existsSync(dataDir)) {
        try { fs.mkdirSync(dataDir, { recursive: true }); } catch (e) {}
      }
      const dbPath = path.join(dataDir, 'sanparrilla.db');
      db = new sqlite.DatabaseSync(dbPath);
      try { db.exec('PRAGMA foreign_keys = ON;'); } catch (e) {}
      db.exec(`
        CREATE TABLE IF NOT EXISTS categories (id TEXT PRIMARY KEY, name TEXT NOT NULL, sort_order INTEGER DEFAULT 0);
        CREATE TABLE IF NOT EXISTS products (id TEXT PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL, category_id TEXT NOT NULL, description TEXT DEFAULT '', is_active INTEGER DEFAULT 1, is_featured INTEGER DEFAULT 0, sort_order INTEGER DEFAULT 0);
        CREATE TABLE IF NOT EXISTS daily_specials (id INTEGER PRIMARY KEY CHECK (id = 1), sopa TEXT NOT NULL, principios TEXT NOT NULL, acompanamientos TEXT NOT NULL, updated_at DATETIME DEFAULT CURRENT_TIMESTAMP);
        CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, phone TEXT NOT NULL UNIQUE, address TEXT NOT NULL, neighborhood TEXT DEFAULT '', notes TEXT DEFAULT '', order_count INTEGER DEFAULT 0, created_at DATETIME DEFAULT CURRENT_TIMESTAMP, updated_at DATETIME DEFAULT CURRENT_TIMESTAMP);
        CREATE TABLE IF NOT EXISTS cash_registers (id INTEGER PRIMARY KEY AUTOINCREMENT, opened_at DATETIME DEFAULT CURRENT_TIMESTAMP, closed_at DATETIME, initial_cash INTEGER NOT NULL DEFAULT 0, status TEXT DEFAULT 'open', total_cash_sales INTEGER DEFAULT 0, total_nequi_sales INTEGER DEFAULT 0, total_daviplata_sales INTEGER DEFAULT 0, total_card_sales INTEGER DEFAULT 0, final_cash_counted INTEGER DEFAULT 0, cash_difference INTEGER DEFAULT 0, notes TEXT DEFAULT '');
        CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, order_type TEXT NOT NULL, table_number TEXT, customer_id INTEGER, customer_name TEXT, customer_phone TEXT, delivery_address TEXT, delivery_neighborhood TEXT, delivery_notes TEXT, subtotal INTEGER NOT NULL, delivery_fee INTEGER DEFAULT 0, packaging_fee INTEGER DEFAULT 0, total INTEGER NOT NULL, payment_method TEXT NOT NULL, payment_change_for INTEGER DEFAULT 0, status TEXT DEFAULT 'completado', cash_register_id INTEGER, created_at DATETIME DEFAULT CURRENT_TIMESTAMP);
        CREATE TABLE IF NOT EXISTS order_items (id INTEGER PRIMARY KEY AUTOINCREMENT, order_id INTEGER NOT NULL, product_name TEXT NOT NULL, price INTEGER NOT NULL, quantity INTEGER NOT NULL DEFAULT 1, notes TEXT DEFAULT '');
        CREATE TABLE IF NOT EXISTS views_counter (date TEXT PRIMARY KEY, views_count INTEGER DEFAULT 0);
      `);
      try {
        // Sync products catalog with initialProductList (delete products first to avoid FK constraint on categories)
        db.exec('DELETE FROM products');
        const insertCat = db.prepare(
          'INSERT INTO categories (id, name, sort_order) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name, sort_order = excluded.sort_order'
        );
        for (const c of fallbackCategories) {
          insertCat.run(c.id, c.name, c.sort_order ?? 0);
        }
        const insertProd = db.prepare(`
          INSERT INTO products (id, name, price, category_id, description, is_active, is_featured, sort_order)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `);
        for (const p of initialProductList) {
          insertProd.run(
            String(p.id),
            String(p.name),
            Number(p.price ?? 0),
            String(p.category_id),
            String(p.description || ''),
            Number(p.is_active ?? 1),
            Number(p.is_featured ?? 0),
            Number(p.sort_order ?? 0)
          );
        }

        // Sync default daily specials if empty or outdated
        db.prepare(`
          INSERT OR REPLACE INTO daily_specials (id, sopa, principios, acompanamientos, updated_at)
          VALUES (1, ?, ?, ?, CURRENT_TIMESTAMP)
        `).run(
          fallbackDailySpecials.sopa,
          JSON.stringify(fallbackDailySpecials.principios),
          JSON.stringify(fallbackDailySpecials.acompanamientos)
        );
        const cashCount = db.prepare('SELECT count(*) as count FROM cash_registers').get().count;
        if (cashCount === 0) {
          db.prepare("INSERT INTO cash_registers (initial_cash, status, notes) VALUES (100000, 'open', 'Apertura inicial')").run();
        }
      } catch (e) {}
    }
  } catch (err) {
    db = null;
  }
}

// In-memory runtime state (used if DB is unavailable, in Vercel or as high-speed cache)
let memProducts = [...initialProductList];
let memSpecials = { ...fallbackDailySpecials };
let memCustomers = [...CORPORATE_CUSTOMERS];
let memOrders = [];
let memCash = {
  id: 1,
  opened_at: new Date().toISOString(),
  closed_at: null,
  initial_cash: 100000,
  status: 'open',
  total_cash_sales: 0,
  total_nequi_sales: 0,
  total_daviplata_sales: 0,
  total_card_sales: 0,
  final_cash_counted: 0,
  cash_difference: 0,
  notes: 'Apertura inicial de caja'
};
let memViews = 1;

// ==========================================
// EXPORTED FUNCTIONS
// ==========================================

export function getCategories() {
  if (db) {
    try {
      const rows = db.prepare('SELECT * FROM categories ORDER BY sort_order ASC').all();
      if (rows && rows.length > 0) return rows;
    } catch (e) {}
  }
  return fallbackCategories;
}

export const esCombo = (item) => {
  if (!item) return false;
  if (typeof item === 'object' && item.tipo_producto === 'combo') return true;
  const nombre = (typeof item === 'string' ? item : item.nombre || item.name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  return (
    nombre.includes('combo personal') ||
    nombre.includes('combinado personal') ||
    nombre.includes('combo san parrilla')
  );
};

const metaById = new Map(
  initialProductList.map((p) => [
    p.id,
    {
      menu_type: p.menu_type || (String(p.id).startsWith('rap-') ? 'rapidas' : String(p.id).startsWith('conv-') ? 'convenios' : 'almuerzo'),
      has_flavor: p.has_flavor || 0,
      special_badge: p.special_badge || '',
      tipo_producto: p.tipo_producto || (esCombo(p) ? 'combo' : 'estandar'),
      neon_id: p.neon_id ?? null,
      display_name: p.display_name || '',
    },
  ])
);

export const CANONICAL_DISH_DEFINITIONS = [
  {
    slugId: 'bandeja_paisa',
    neonIds: [20],
    legacyIds: ['t3-0'],
    nombre: 'Bandeja paisa',
    precio: 18000,
    aliases: ['bandeja paisa'],
  },
  {
    slugId: 'alitas_bbq',
    neonIds: [21],
    legacyIds: ['t3-1'],
    nombre: 'Alitas BBQ',
    precio: 18000,
    aliases: ['alitas bbq', 'barbacoa alitas', 'alitas a la bbq'],
  },
  {
    slugId: 'creps_pollo',
    neonIds: [22],
    legacyIds: ['t3-2'],
    nombre: 'Creps de pollo',
    precio: 18000,
    aliases: ['creps de pollo', 'crepes de pollo', 'crep de pollo'],
  },
  {
    slugId: 'bistec_caballo',
    neonIds: [23],
    legacyIds: ['t3-3'],
    nombre: 'Bistec a caballo',
    precio: 18000,
    aliases: ['bistec a caballo'],
  },
  {
    slugId: 'pechuga_hawaiana',
    neonIds: [24],
    legacyIds: ['t3-4'],
    nombre: 'Pechuga hawaiana',
    precio: 18000,
    aliases: ['pechuga hawaiana'],
  },
  {
    slugId: 'pechuga_bechamel',
    neonIds: [63],
    legacyIds: ['t3-4b'],
    nombre: 'Pechuga en salsa bechamel',
    precio: 18000,
    aliases: ['pechuga en salsa bechamel', 'pechuga bechamel'],
  },
  {
    slugId: 'combo_personal',
    neonIds: [25],
    legacyIds: ['t3-5'],
    nombre: 'Combo Personal',
    precio: 18000,
    aliases: ['combo personal', 'combinado personal'],
  },
  {
    slugId: 'sancocho_gallina',
    neonIds: [26],
    legacyIds: ['t3-sancocho'],
    nombre: 'Sancocho de gallina',
    precio: 18000,
    aliases: ['sancocho de gallina', 'sancocho gallina'],
  },
  {
    slugId: 'arroz_pollo',
    neonIds: [29],
    legacyIds: ['t3-7'],
    nombre: 'Arroz con pollo',
    precio: 18000,
    aliases: ['arroz con pollo'],
  },
  {
    slugId: 'espagueti_pollo',
    neonIds: [27, 132],
    legacyIds: ['t3-8'],
    nombre: 'Espagueti con pollo',
    precio: 18000,
    aliases: ['espagueti con pollo', 'espaguetis con pollo'],
  },
  {
    slugId: 'arroz_campesino',
    neonIds: [30],
    legacyIds: ['t3-9'],
    nombre: 'Arroz campesino',
    precio: 18000,
    aliases: ['arroz campesino'],
  },
  {
    slugId: 'arroz_mixto',
    neonIds: [131],
    legacyIds: ['t3-10'],
    nombre: 'Arroz mixto',
    precio: 18000,
    aliases: ['arroz mixto'],
  },
  {
    slugId: 'arroz_paisa',
    neonIds: [133],
    legacyIds: ['t3-11'],
    nombre: 'Arroz paisa',
    precio: 18000,
    aliases: ['arroz paisa'],
  },
  {
    slugId: 'espaguetis_bolonesa',
    neonIds: [28],
    legacyIds: ['t3-12'],
    nombre: 'Espaguetis boloñesa',
    precio: 18000,
    aliases: ['espaguetis bolonesa', 'espagueti bolonesa'],
  },
  {
    slugId: 'arroz_ranchero',
    neonIds: [64],
    legacyIds: ['t3-6'],
    nombre: 'Arroz ranchero',
    precio: 18000,
    aliases: ['arroz ranchero'],
  },
];

const normProdKey = (str) =>
  String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export function resolveCanonicalDish(idOrName, secondName = '') {
  const candidates = [idOrName, secondName].map(normProdKey).filter(Boolean);
  for (const c of candidates) {
    const num = /^\d+$/.test(c) ? Number(c) : null;
    for (const def of CANONICAL_DISH_DEFINITIONS) {
      if (num !== null && def.neonIds.includes(num)) return def;
      if (def.slugId === c) return def;
      if (def.legacyIds.includes(c)) return def;
      if (def.aliases.includes(c) || normProdKey(def.nombre) === c) return def;
    }
  }
  return null;
}

export function normalizeCanonicalDishName(rawName, categoryId = null) {
  const trimmed = String(rawName || '').trim();
  if (!trimmed) return '';
  const k = normProdKey(trimmed);
  if (Number(categoryId) === 15 && (k === 'alitas bbq' || k === 'barbacoa alitas')) {
    return 'Alitas BBQ (Noche)';
  }
  const canonical = resolveCanonicalDish(trimmed);
  if (canonical) return canonical.nombre;
  if (k === 'picada por uno' || k === 'picada por 1' || k === 'picada x 1') {
    return 'Picada x 1';
  }
  if (k === 'botella de agua' || k === 'agua') {
    return 'Botella de Agua';
  }
  if (
    k === 'porcion de papas a la francesa' ||
    k === 'papa francesa casera' ||
    k === 'porcion de papa a la francesa' ||
    k === 'porcion papas a la francesa'
  ) {
    return 'Porción de Papas a la Francesa';
  }
  return trimmed;
}

const dishOverridesMap = new Map();

export function setDishOverride(nameOrId, { disponible, precio } = {}) {
  const k = normProdKey(nameOrId);
  if (!k) return;
  const canonical = resolveCanonicalDish(nameOrId);
  const prev = dishOverridesMap.get(k) || {};
  const next = {
    ...prev,
    ...(disponible !== undefined ? { disponible: Boolean(disponible) } : {}),
    ...(precio !== undefined && Number(precio) > 0 ? { precio: Number(precio) } : {}),
  };
  dishOverridesMap.set(k, next);
  if (canonical) {
    dishOverridesMap.set(canonical.slugId, next);
    dishOverridesMap.set(normProdKey(canonical.nombre), next);
    for (const a of canonical.aliases) dishOverridesMap.set(a, next);
    for (const nid of canonical.neonIds) dishOverridesMap.set(String(nid), next);
    for (const lid of canonical.legacyIds) dishOverridesMap.set(lid, next);
  }
  if (k === 'picada x 1' || k === 'picada por uno' || k === 'picada por 1' || k === 'pic-1' || k === '65') {
    dishOverridesMap.set('picada x 1', next);
    dishOverridesMap.set('picada por uno', next);
    dishOverridesMap.set('picada por 1', next);
    dishOverridesMap.set('pic-1', next);
    dishOverridesMap.set('65', next);
  }
}

export function getDishOverrides() {
  const out = {};
  for (const [k, v] of dishOverridesMap.entries()) {
    out[k] = v;
  }
  return out;
}

export function applyDishOverridesMap(rawMap = {}) {
  if (!rawMap || typeof rawMap !== 'object') return;
  for (const [k, v] of Object.entries(rawMap)) {
    if (v && typeof v === 'object') {
      setDishOverride(k, v);
      if (v.disponible !== undefined) {
        toggleProductStock(k, v.disponible, k);
      }
      if (v.precio !== undefined && Number(v.precio) > 0) {
        updateProductPrice(k, v.precio, k);
      }
    }
  }
}

export const SP_OVR_PREFIX = '__SP_OVR__';

export function extractOverridesFromAcomp(rawAcomp) {
  const arr = Array.isArray(rawAcomp)
    ? rawAcomp.map((x) => String(x).trim()).filter(Boolean)
    : typeof rawAcomp === 'string' && rawAcomp.trim()
    ? rawAcomp.split(',').map((x) => x.trim()).filter(Boolean)
    : [];
  const cleanAcomp = [];
  let decodedMap = {};
  for (const item of arr) {
    if (item.startsWith(SP_OVR_PREFIX)) {
      const b64 = item.slice(SP_OVR_PREFIX.length).trim();
      if (b64) {
        try {
          const jsonStr = Buffer.from(b64, 'base64url').toString('utf8');
          const parsed = JSON.parse(jsonStr);
          if (parsed && typeof parsed === 'object') {
            decodedMap = { ...decodedMap, ...parsed };
          }
        } catch (_) {}
      }
    } else {
      cleanAcomp.push(item);
    }
  }
  const normalizedMap = normalizeDecodedOverrides(decodedMap);
  if (Object.keys(normalizedMap).length > 0) {
    applyDishOverridesMap(normalizedMap);
  }
  return { cleanAcomp, overrides: normalizedMap };
}

export function encodeOverridesToken(overridesObj = null) {
  const mapToEncode = overridesObj && typeof overridesObj === 'object' ? { ...getDishOverrides(), ...overridesObj } : getDishOverrides();
  const compact = {};
  for (const [k, v] of Object.entries(mapToEncode)) {
    if (!k || !v || typeof v !== 'object') continue;
    const entry = {};
    if (v.disponible !== undefined) entry.d = v.disponible ? 1 : 0;
    if (v.precio !== undefined && Number(v.precio) > 0) entry.p = Math.round(Number(v.precio));
    if (entry.d !== undefined || entry.p !== undefined) {
      compact[k] = entry;
    }
  }
  if (Object.keys(compact).length === 0) return '';
  try {
    return `${SP_OVR_PREFIX}${Buffer.from(JSON.stringify(compact), 'utf8').toString('base64url')}`;
  } catch (_) {
    return '';
  }
}

export function normalizeDecodedOverrides(rawMap = {}) {
  const out = {};
  if (!rawMap || typeof rawMap !== 'object') return out;
  for (const [k, v] of Object.entries(rawMap)) {
    if (!k || !v || typeof v !== 'object') continue;
    const normK = normProdKey(k);
    const entry = {};
    if (v.disponible !== undefined) entry.disponible = Boolean(v.disponible);
    else if (v.d !== undefined) entry.disponible = Boolean(v.d);
    if (v.precio !== undefined && Number(v.precio) > 0) entry.precio = Number(v.precio);
    else if (v.p !== undefined && Number(v.p) > 0) entry.precio = Number(v.p);
    if ((normK === 'picada x 1' || normK === 'picada por uno' || normK === 'picada por 1' || normK === 'pic-1') && entry.precio === 19500) {
      entry.precio = 27500;
    }
    if (entry.disponible !== undefined || entry.precio !== undefined) {
      out[normK] = entry;
    }
  }
  return out;
}

function enrichProductRow(row) {
  if (!row) return row;
  const meta = metaById.get(row.id);
  const nKey = normProdKey(row.name || row.nombre);
  const ovrByName = dishOverridesMap.get(nKey);
  const ovrById = dishOverridesMap.get(normProdKey(row.id));
  const ovr = ovrByName || ovrById;
  const isAct =
    ovr?.disponible !== undefined
      ? (ovr.disponible ? 1 : 0)
      : row.disponible !== undefined
      ? (row.disponible ? 1 : 0)
      : row.is_active !== undefined
      ? Number(row.is_active)
      : 1;
  const finalPrice = ovr?.precio !== undefined ? Number(ovr.precio) : Number(row.price ?? row.precio ?? 0);

  return {
    ...row,
    price: finalPrice,
    is_active: isAct,
    in_stock: Boolean(isAct),
    disponible: Boolean(isAct),
    menu_type: row.menu_type || meta?.menu_type,
    has_flavor: row.has_flavor ?? meta?.has_flavor,
    special_badge: row.special_badge || meta?.special_badge || undefined,
    neon_id: row.neon_id ?? meta?.neon_id ?? undefined,
    display_name: row.display_name || meta?.display_name || undefined,
  };
}

export function getProducts(onlyActive = true) {
  if (db) {
    try {
      const rows = onlyActive
        ? db.prepare('SELECT * FROM products WHERE is_active = 1 ORDER BY sort_order ASC').all()
        : db.prepare('SELECT * FROM products ORDER BY category_id, sort_order ASC').all();
      if (rows && rows.length > 0) return rows.map(enrichProductRow);
    } catch (e) {}
  }
  if (onlyActive) {
    return memProducts.filter(p => p.is_active === 1).map(enrichProductRow);
  }
  return memProducts.map(enrichProductRow);
}

// Productos de uso interno (solo visibles para el personal en el POS, nunca en la carta pública).
export const INTERNAL_PRODUCT_IDS = new Set([
  'test-print-sat',
  ...conveniosProductList.map((p) => p.id),
]);

const badgeById = new Map(
  initialProductList.filter((p) => p.special_badge).map((p) => [p.id, p.special_badge])
);

export function getPublicProducts() {
  const rows = getProducts(false) || [];
  const source = rows.length > 0 ? rows : initialProductList;
  return source
    .filter((p) => !INTERNAL_PRODUCT_IDS.has(p.id))
    .map((p) => (badgeById.has(p.id) && !p.special_badge ? { ...p, special_badge: badgeById.get(p.id) } : p));
}

export function getDailySpecials() {
  if (db) {
    try {
      const row = db.prepare('SELECT * FROM daily_specials WHERE id = 1').get();
      if (row) {
        return {
          ...memSpecials,
          sopa: row.sopa,
          sopa_dia: row.sopa,
          principios: JSON.parse(row.principios || '[]'),
          acompanamientos: JSON.parse(row.acompanamientos || '[]'),
          updated_at: row.updated_at
        };
      }
    } catch (e) {}
  }
  return memSpecials;
}

export function updateDailySpecials(sopa, principios, acompanamientos, extra = {}) {
  const cleanSopa = sopa || memSpecials.sopa || 'Campesina';
  const cleanPrincipios = Array.isArray(principios)
    ? principios
    : String(principios || '').split(',').map(s => s.trim()).filter(Boolean);
  const cleanAcomp = Array.isArray(acompanamientos)
    ? acompanamientos
    : String(acompanamientos || '').split(',').map(s => s.trim()).filter(Boolean);
  const cleanEsp165 = extra.especiales_16500
    ? (Array.isArray(extra.especiales_16500)
        ? extra.especiales_16500
        : String(extra.especiales_16500).split(',').map(s => s.trim()).filter(Boolean))
    : (memSpecials.especiales_16500 || ['Hígado al ajillo', 'Desgranado de carne']);

  const mostrar16k =
    extra.mostrar_rotativos_16k !== undefined
      ? Boolean(extra.mostrar_rotativos_16k)
      : memSpecials.mostrar_rotativos_16k !== false;
  const mostrarFinSemana =
    extra.mostrar_rotativo_fin_semana !== undefined
      ? Boolean(extra.mostrar_rotativo_fin_semana)
      : memSpecials.mostrar_rotativo_fin_semana !== false;

  memSpecials = {
    ...memSpecials,
    sopa: cleanSopa,
    sopa_dia: cleanSopa,
    principios: cleanPrincipios,
    acompanamientos: cleanAcomp,
    especiales_16500: cleanEsp165,
    especiales_16500_etiqueta: extra.especiales_16500_etiqueta || memSpecials.especiales_16500_etiqueta || '⭐ SOLO POR HOY',
    mostrar_rotativos_16k: mostrar16k,
    especial_arroz_nombre: extra.especial_arroz_nombre || memSpecials.especial_arroz_nombre || 'Arroz ranchero',
    especial_arroz_etiqueta: extra.especial_arroz_etiqueta || memSpecials.especial_arroz_etiqueta || '⭐ SOLO LOS LUNES',
    especial_arroz_precio: Number(extra.especial_arroz_precio || memSpecials.especial_arroz_precio || 18000),
    mostrar_rotativo_fin_semana: mostrarFinSemana,
    updated_at: new Date().toISOString()
  };
  if (db) {
    try {
      return db.prepare(`
        UPDATE daily_specials 
        SET sopa = ?, principios = ?, acompanamientos = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = 1
      `).run(cleanSopa, JSON.stringify(cleanPrincipios), JSON.stringify(cleanAcomp));
    } catch (e) {}
  }
  return memSpecials;
}

export function searchCustomers(query = '') {
  if (db) {
    try {
      if (!query || query.trim() === '') {
        return db.prepare('SELECT * FROM customers ORDER BY order_count DESC, id DESC LIMIT 15').all();
      }
      const q = `%${query.trim()}%`;
      return db.prepare(`
        SELECT * FROM customers 
        WHERE phone LIKE ? OR name LIKE ? OR address LIKE ?
        ORDER BY order_count DESC, id DESC LIMIT 20
      `).all(q, q, q);
    } catch (e) {}
  }
  const cleanQ = query.toLowerCase().trim();
  if (!cleanQ) return memCustomers.slice(0, 15);
  return memCustomers.filter(c => 
    c.phone.includes(cleanQ) || c.name.toLowerCase().includes(cleanQ) || c.address.toLowerCase().includes(cleanQ)
  );
}

export function getCustomerByPhone(phone) {
  const cleanPhone = phone.trim();
  if (db) {
    try {
      return db.prepare('SELECT * FROM customers WHERE phone = ?').get(cleanPhone);
    } catch (e) {}
  }
  return memCustomers.find(c => c.phone === cleanPhone) || null;
}

export function upsertCustomer(arg1, arg2 = '', arg3 = '', arg4 = '') {
  let name = '';
  let phone = '';
  let address = '';
  let neighborhood = '';
  let notes = '';
  if (arg1 && typeof arg1 === 'object') {
    name = arg1.name || arg1.nombre || '';
    phone = arg1.phone || arg1.telefono || '';
    address = arg1.address || arg1.direccion || '';
    neighborhood = arg1.neighborhood || arg1.barrio || '';
    notes = arg1.notes || arg1.notas || '';
  } else {
    phone = String(arg1 || '');
    name = String(arg2 || '');
    address = String(arg3 || '');
    neighborhood = String(arg4 || '');
    notes = String(arg4 || '');
  }
  const cleanPhone = phone.trim();
  if (db) {
    try {
      const existing = getCustomerByPhone(cleanPhone);
      if (existing) {
        db.prepare(`
          UPDATE customers 
          SET name = ?, address = ?, neighborhood = ?, notes = ?, updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `).run(name, address, neighborhood, notes, existing.id);
        return db.prepare('SELECT * FROM customers WHERE id = ?').get(existing.id);
      } else {
        const res = db.prepare(`
          INSERT INTO customers (name, phone, address, neighborhood, notes, order_count)
          VALUES (?, ?, ?, ?, ?, 1)
        `).run(name, cleanPhone, address, neighborhood, notes);
        return db.prepare('SELECT * FROM customers WHERE id = ?').get(res.lastInsertRowid);
      }
    } catch (e) {}
  }

  let cust = memCustomers.find(c => c.phone === cleanPhone);
  if (cust) {
    cust.name = name;
    cust.address = address;
    cust.neighborhood = neighborhood;
    cust.notes = notes;
    cust.order_count = (cust.order_count || 1) + 1;
  } else {
    cust = {
      id: memCustomers.length + 1,
      name,
      phone: cleanPhone,
      address,
      neighborhood,
      notes,
      order_count: 1,
      created_at: new Date().toISOString()
    };
    memCustomers.push(cust);
  }
  return cust;
}

export function getActiveCashRegister() {
  if (db) {
    try {
      return db.prepare("SELECT * FROM cash_registers WHERE status = 'open' ORDER BY id DESC LIMIT 1").get();
    } catch (e) {}
  }
  return memCash.status === 'open' ? memCash : null;
}

export function openCashRegister(initialCash = 0, notes = '') {
  if (db) {
    try {
      const current = getActiveCashRegister();
      if (current) return current;
      const res = db.prepare(`
        INSERT INTO cash_registers (initial_cash, status, notes)
        VALUES (?, 'open', ?)
      `).run(initialCash, notes);
      return db.prepare('SELECT * FROM cash_registers WHERE id = ?').get(res.lastInsertRowid);
    } catch (e) {}
  }
  memCash = {
    id: (memCash.id || 1) + 1,
    opened_at: new Date().toISOString(),
    closed_at: null,
    initial_cash: initialCash,
    status: 'open',
    total_cash_sales: 0,
    total_nequi_sales: 0,
    total_daviplata_sales: 0,
    total_card_sales: 0,
    final_cash_counted: 0,
    cash_difference: 0,
    notes
  };
  return memCash;
}

export function closeCashRegister(id, finalCashCounted, notes = '') {
  if (db) {
    try {
      const reg = db.prepare('SELECT * FROM cash_registers WHERE id = ?').get(id);
      if (reg) {
        const expectedCash = (reg.initial_cash || 0) + (reg.total_cash_sales || 0);
        const diff = Number(finalCashCounted) - expectedCash;
        db.prepare(`
          UPDATE cash_registers 
          SET status = 'closed', closed_at = CURRENT_TIMESTAMP, 
              final_cash_counted = ?, cash_difference = ?, notes = ?
          WHERE id = ?
        `).run(finalCashCounted, diff, notes, id);
        return db.prepare('SELECT * FROM cash_registers WHERE id = ?').get(id);
      }
    } catch (e) {}
  }
  const expected = memCash.initial_cash + memCash.total_cash_sales;
  memCash.status = 'closed';
  memCash.closed_at = new Date().toISOString();
  memCash.final_cash_counted = finalCashCounted;
  memCash.cash_difference = finalCashCounted - expected;
  memCash.notes = notes;
  return memCash;
}

export function createOrder(orderData, items = []) {
  let customerId = orderData.customerId || null;
  if (orderData.orderType === 'domicilio' && orderData.customerPhone) {
    const cust = upsertCustomer({
      name: orderData.customerName || 'Cliente Domicilio',
      phone: orderData.customerPhone,
      address: orderData.deliveryAddress || '',
      neighborhood: orderData.deliveryNeighborhood || '',
      notes: orderData.deliveryNotes || ''
    });
    customerId = cust.id;
  }

  if (db) {
    try {
      const activeCash = getActiveCashRegister();
      const cashRegisterId = activeCash ? activeCash.id : null;

      const stmt = db.prepare(`
        INSERT INTO orders (
          order_type, table_number, customer_id, customer_name, customer_phone,
          delivery_address, delivery_neighborhood, delivery_notes,
          subtotal, delivery_fee, packaging_fee, total,
          payment_method, payment_change_for, status, cash_register_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      const res = stmt.run(
        orderData.orderType,
        orderData.tableNumber || '',
        customerId,
        orderData.customerName || '',
        orderData.customerPhone || '',
        orderData.deliveryAddress || '',
        orderData.deliveryNeighborhood || '',
        orderData.deliveryNotes || '',
        orderData.subtotal,
        orderData.deliveryFee || 0,
        orderData.packagingFee || 0,
        orderData.total,
        orderData.paymentMethod,
        orderData.paymentChangeFor || 0,
        orderData.status || 'completado',
        cashRegisterId
      );

      const orderId = res.lastInsertRowid;
      const itemStmt = db.prepare(`
        INSERT INTO order_items (order_id, product_name, price, quantity, notes)
        VALUES (?, ?, ?, ?, ?)
      `);

      for (const item of items) {
        itemStmt.run(orderId, item.name, item.price, item.quantity || 1, item.notes || '');
      }

      if (cashRegisterId) {
        const pay = orderData.paymentMethod.toLowerCase();
        const tot = Number(orderData.total);
        if (pay === 'efectivo') {
          db.prepare('UPDATE cash_registers SET total_cash_sales = total_cash_sales + ? WHERE id = ?').run(tot, cashRegisterId);
        } else if (pay === 'nequi') {
          db.prepare('UPDATE cash_registers SET total_nequi_sales = total_nequi_sales + ? WHERE id = ?').run(tot, cashRegisterId);
        } else if (pay === 'daviplata') {
          db.prepare('UPDATE cash_registers SET total_daviplata_sales = total_daviplata_sales + ? WHERE id = ?').run(tot, cashRegisterId);
        } else {
          db.prepare('UPDATE cash_registers SET total_card_sales = total_card_sales + ? WHERE id = ?').run(tot, cashRegisterId);
        }
      }

      return getOrderDetails(orderId);
    } catch (e) {}
  }

  // Memory fallback order
  const orderId = memOrders.length + 1;
  const newOrder = {
    id: orderId,
    ...orderData,
    items,
    created_at: new Date().toISOString()
  };
  memOrders.push(newOrder);

  const pay = orderData.paymentMethod?.toLowerCase() || 'efectivo';
  const tot = Number(orderData.total) || 0;
  if (pay === 'efectivo') memCash.total_cash_sales += tot;
  else if (pay === 'nequi') memCash.total_nequi_sales += tot;
  else if (pay === 'daviplata') memCash.total_daviplata_sales += tot;
  else memCash.total_card_sales += tot;

  return newOrder;
}

export function getOrderDetails(orderId) {
  if (db) {
    try {
      const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
      if (order) {
        const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
        return { ...order, items };
      }
    } catch (e) {}
  }
  return memOrders.find(o => o.id === orderId) || null;
}

export function getRecentOrders(limit = 30) {
  if (db) {
    try {
      const orders = db.prepare(`
        SELECT o.*, 
          (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
        FROM orders o 
        ORDER BY o.id DESC 
        LIMIT ?
      `).all(limit);

      return orders.map(order => ({
        ...order,
        items: db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id)
      }));
    } catch (e) {}
  }
  return memOrders.slice(-limit).reverse();
}

export function recordView() {
  memViews += 1;
  if (db) {
    try {
      const today = new Date().toISOString().split('T')[0];
      db.prepare(`
        INSERT INTO views_counter (date, views_count) 
        VALUES (?, 1)
        ON CONFLICT(date) DO UPDATE SET views_count = views_count + 1
      `).run(today);
    } catch (e) {}
  }
}

export function getDashboardMetrics() {
  if (db) {
    try {
      const today = new Date().toISOString().split('T')[0];
      const todayOrders = db.prepare(`
        SELECT 
          COUNT(*) as count,
          COALESCE(SUM(total), 0) as total_sales,
          COALESCE(SUM(CASE WHEN payment_method = 'efectivo' THEN total ELSE 0 END), 0) as cash_sales,
          COALESCE(SUM(CASE WHEN payment_method = 'nequi' THEN total ELSE 0 END), 0) as nequi_sales,
          COALESCE(SUM(CASE WHEN payment_method = 'daviplata' THEN total ELSE 0 END), 0) as daviplata_sales,
          COALESCE(SUM(CASE WHEN payment_method = 'tarjeta' THEN total ELSE 0 END), 0) as card_sales
        FROM orders 
        WHERE date(created_at, 'localtime') = ?
      `).get(today);

      const topDishes = db.prepare(`
        SELECT product_name, SUM(quantity) as sold_count, SUM(price * quantity) as total_revenue
        FROM order_items
        GROUP BY product_name
        ORDER BY sold_count DESC
        LIMIT 6
      `).all();

      const totalCustomers = db.prepare('SELECT COUNT(*) as count FROM customers').get().count;
      const todayViews = db.prepare('SELECT views_count FROM views_counter WHERE date = ?').get(today)?.views_count || 0;
      const activeCash = getActiveCashRegister();

      return {
        todaySales: todayOrders.total_sales,
        todayOrderCount: todayOrders.count,
        cashSales: todayOrders.cash_sales,
        digitalSales: todayOrders.nequi_sales + todayOrders.daviplata_sales + todayOrders.card_sales,
        todayViews,
        totalCustomers,
        topDishes,
        activeCash
      };
    } catch (e) {}
  }

  const dishMap = new Map();
  for (const ord of memOrders) {
    for (const it of (ord.items || [])) {
      const name = it.name || it.product_name || 'Plato';
      const qty = Number(it.quantity || 1);
      const rev = Number(it.price || 0) * qty;
      const cur = dishMap.get(name) || { product_name: name, sold_count: 0, total_revenue: 0 };
      cur.sold_count += qty;
      cur.total_revenue += rev;
      dishMap.set(name, cur);
    }
  }
  const computedTopDishes = Array.from(dishMap.values())
    .sort((a, b) => b.sold_count - a.sold_count || b.total_revenue - a.total_revenue)
    .slice(0, 6);

  return {
    todaySales: memCash.total_cash_sales + memCash.total_nequi_sales + memCash.total_daviplata_sales + memCash.total_card_sales,
    todayOrderCount: memOrders.length,
    cashSales: memCash.total_cash_sales,
    digitalSales: memCash.total_nequi_sales + memCash.total_daviplata_sales + memCash.total_card_sales,
    todayViews: memViews,
    totalCustomers: memCustomers.length,
    topDishes: computedTopDishes,
    activeCash: memCash
  };
}

export function getAllCustomers() {
  return searchCustomers('');
}

export function getAllProducts() {
  return getProducts(false);
}

export function updateProductPrice(id, price, nombre = '') {
  const numPrice = Number(price || 0);
  const canonical = resolveCanonicalDish(id, nombre);
  const canonicalName = canonical?.nombre || normalizeCanonicalDishName(nombre || id);
  const targetKey = normProdKey(canonicalName || nombre || id);
  setDishOverride(canonicalName || nombre || id, { precio: numPrice });
  if (id) setDishOverride(String(id), { precio: numPrice });

  if (db) {
    try {
      db.prepare('UPDATE products SET price = ? WHERE id = ? OR lower(name) = lower(?)').run(
        numPrice,
        String(canonical?.slugId || id),
        String(canonicalName || nombre || id)
      );
    } catch (e) {}
  }
  memProducts = memProducts.map(p => {
    const pKey = normProdKey(p.name);
    if (
      String(p.id) === String(id) ||
      (canonical && (p.id === canonical.slugId || canonical.legacyIds.includes(p.id) || canonical.neonIds.includes(Number(p.neon_id)))) ||
      (targetKey && pKey === targetKey)
    ) {
      return { ...p, price: numPrice };
    }
    return p;
  });
}

export function toggleProductStock(id, isActive, nombre = '') {
  const act = isActive ? 1 : 0;
  const boolDisp = Boolean(isActive);
  const canonical = resolveCanonicalDish(id, nombre);
  const canonicalName = canonical?.nombre || normalizeCanonicalDishName(nombre || id);
  const targetKey = normProdKey(canonicalName || nombre || id);
  setDishOverride(canonicalName || nombre || id, { disponible: boolDisp });
  if (id) setDishOverride(String(id), { disponible: boolDisp });

  if (db) {
    try {
      db.prepare('UPDATE products SET is_active = ? WHERE id = ? OR lower(name) = lower(?)').run(
        act,
        String(canonical?.slugId || id),
        String(canonicalName || nombre || id)
      );
    } catch (e) {}
  }
  memProducts = memProducts.map(p => {
    const pKey = normProdKey(p.name);
    const isMatch =
      String(p.id) === String(id) ||
      (canonical &&
        (p.id === canonical.slugId ||
          canonical.legacyIds.includes(p.id) ||
          canonical.neonIds.includes(Number(p.neon_id)) ||
          canonical.aliases.includes(pKey))) ||
      (targetKey && pKey === targetKey);
    if (isMatch) {
      return { ...p, is_active: act, in_stock: boolDisp, disponible: boolDisp };
    }
    return p;
  });
}

export { db };
export default db;
