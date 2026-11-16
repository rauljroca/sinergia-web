'use client'

import { useState } from 'react'
import Link from 'next/link'

const DELEGACIONES_COL_1 = [
    {
        title: 'Madrid',
        phone: '91 830 65 45',
        email: 'sinergia@sinergiasl.com',
        address: ['Av. de los Hermanos Granda, 1', 'Pol. Ind. Fin de Semana', '28022'],
    },
    {
        title: 'Delegación Levante:',
        email: 'levante@sinergiasl.com',
        web: 'www.sinergiasl.com',
    },
    {
        title: 'Delegación Cataluña:',
        email: 'cataluna@sinergiasl.com',
        web: 'www.sinergiasl.com',
    },
    {
        title: 'Delegación Islas Baleares:',
        email: 'baleares@sinergiasl.com',
        web: 'www.sinergiasl.com',
    },
]

const DELEGACIONES_COL_2 = [
    {
        title: 'Delegación Norte:',
        email: 'norte@sinergiasl.com',
        web: 'www.sinergiasl.com',
    },
    {
        title: 'Delegación Sur:',
        email: 'sur@sinergiasl.com',
        web: 'www.sinergiasl.com',
    },
    {
        title: 'Delegación Islas Canarias:',
        email: 'canarias@sinergiasl.com',
        web: 'www.sinergiasl.com',
    },
    {
        title: 'Delegación Noroeste:',
        email: 'noroeste@sinergiasl.com',
        web: 'www.sinergiasl.com',
    },
]

const FOOTER_COLUMNS = [
    {
        title: 'EMPRESA',
        links: [
            { label: 'Quienes somos', href: '/nosotros' },
            { label: 'Política de Calidad y Medio Ambiente', href: '/politica-calidad' },
            { label: 'Política Integrada', href: '/politica-integrada' },
            { label: 'Trabaja con nosotros', href: '/trabaja-con-nosotros' },
        ],
    },
    {
        title: 'SECTORES DE ACTIVIDAD',
        links: [
            { label: 'Infraestructura', href: '/aplicaciones/infraestructura' },
            { label: 'Telecomunicaciones', href: '/aplicaciones/telecomunicaciones' },
            { label: 'Sanidad', href: '/aplicaciones/sanidad' },
            { label: 'Aplicaciones IT', href: '/aplicaciones/aplicaciones-it' },
        ],
    },
    {
        title: 'COMUNICACIÓN',
        links: [
            { label: 'Actualidad y Noticias', href: '/noticias' },
            { label: 'Artículos Técnicos', href: '/articulos-tecnicos' },
            { label: 'Información Útil', href: '/informacion-util' },
            { label: 'Preguntas Frecuentes', href: '/preguntas-frecuentes' },
            { label: 'Condiciones generales de venta', href: '/condiciones-venta' },
        ],
    },
    {
        title: 'PRODUCTOS',
        links: [
            { label: 'Sais Monofásicos', href: '/familias/monofasicos' },
            { label: 'Sais Trifásicos', href: '/familias/trifasicos' },
            { label: 'Sais Modulares', href: '/familias/modulares' },
            { label: 'Sistemas Industriales', href: '/familias/sistemas-industriales' },
            { label: 'Exterior', href: '/familias/exterior' },
            { label: 'Sistemas DC', href: '/familias/sistemas-dc' },
            { label: 'Energías renovables', href: '/familias/energias-renovables' },
            { label: 'Baterías', href: '/familias/baterias' },
            { label: 'Equipos a medida', href: '/familias/equipos-a-medida' },
            { label: 'Gestión remota/Software SNMP', href: '/familias/software-snmp' },
            { label: 'Ingeniería a medida', href: '/familias/ingenieria-a-medida' },
        ],
    },
    {
        title: 'SERVICIOS',
        links: [
            { label: 'Servicio Integral', href: '/servicios#integral' },
            { label: 'Instalación y arranque', href: '/servicios#instalacion' },
            { label: 'SAT Servicios Profesionales', href: '/servicios#sat' },
            { label: 'Mantenimiento', href: '/servicios#mantenimiento' },
            { label: 'Formación', href: '/servicios#formacion' },
            { label: 'Asistencia Técnica', href: '/servicios#asistencia' },
            { label: 'Análisis y Diagnóstico', href: '/servicios#analisis' },
            { label: 'Reposición tecnológica', href: '/servicios#reposicion' },
            { label: 'Alquiler de Equipos', href: '/servicios#alquiler' },
            { label: 'Software SNMP', href: '/servicios#snmp' },
            { label: 'Garantía', href: '/servicios#garantia' },
        ],
    },
]

export default function Footer() {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        mensaje: '',
    })
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Aquí conectarás más adelante con tu API route / servicio de envío de emails
        setSubmitted(true)
        setFormData({ nombre: '', email: '', telefono: '', mensaje: '' })
    }

    return (
        <footer className="w-full font-sans mt-16">
            {/* 1. CABECERA BLANCA CON TÍTULO "CONTACTO" */}
            <div className="bg-white pt-10 pb-36 px-4">
                <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-24">
                    Contacto
                </h2>
            </div>

            {/* 2. SECCIÓN AZUL: MAPA SUPERPUESTO + DELEGACIONES + FORMULARIO */}
            <div className="relative bg-[#07477A] text-white">
                {/* Mapa centrado solapando el borde superior */}
                <div className="max-w-4xl mx-auto px-4 -mt-28 mb-16 relative z-10">
                    <div className="rounded-lg overflow-hidden shadow-xl border border-gray-200 bg-white h-[260px] md:h-[310px]
                    relative -top-24 -mb-24"
                         id={"contact"}>
                        <iframe
                            title="Ubicación Sinergia Soluciones"
                            src="https://www.google.com/maps?q=Av.+de+los+Hermanos+Granda,+1,+28022+Madrid&output=embed"
                            className="w-full h-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>

                {/* Contenido principal: Delegaciones (Izquierda) + Formulario (Derecha) */}
                <div className="max-w-6xl mx-auto px-6 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* BLOQUE IZQUIERDO: DELEGACIONES */}
                    <div className="lg:col-span-7">
                        <h3 className="text-2xl font-bold uppercase tracking-wide mb-8">
                            DELEGACIONES
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-sm">
                            {/* Subcolumna 1 */}
                            <div className="space-y-6">
                                {DELEGACIONES_COL_1.map((del) => (
                                    <div key={del.title}>
                                        <h4 className="font-bold flex items-center gap-2 mb-1">
                                            <span className="w-2 h-2 bg-white inline-block shrink-0" />
                                            {del.title}
                                        </h4>
                                        <div className="pl-4 space-y-0.5 text-blue-100 text-xs leading-relaxed">
                                            {del.phone && (
                                                <p className="font-semibold text-white">{del.phone}</p>
                                            )}
                                            <p>
                                                <a href={`mailto:${del.email}`} className="hover:underline">
                                                    {del.email}
                                                </a>
                                            </p>
                                            {del.address?.map((line, idx) => (
                                                <p key={idx}>{line}</p>
                                            ))}
                                            {del.web && <p>{del.web}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Subcolumna 2 */}
                            <div className="space-y-6">
                                {DELEGACIONES_COL_2.map((del) => (
                                    <div key={del.title}>
                                        <h4 className="font-bold flex items-center gap-2 mb-1">
                                            <span className="w-2 h-2 bg-white inline-block shrink-0" />
                                            {del.title}
                                        </h4>
                                        <div className="pl-4 space-y-0.5 text-blue-100 text-xs leading-relaxed">
                                            <p>
                                                <a href={`mailto:${del.email}`} className="hover:underline">
                                                    {del.email}
                                                </a>
                                            </p>
                                            {del.web && <p>{del.web}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* BLOQUE DERECHO: TARJETA BLANCA DE FORMULARIO */}
                    <div className="lg:col-span-5">
                        <div className="bg-white text-gray-800 rounded-xl p-6 md:p-8 shadow-xl">
                            {submitted ? (
                                <div className="py-12 text-center space-y-3">
                                    <p className="text-lg font-bold text-[#07477A]">
                                        ¡Mensaje enviado!
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        Nos pondremos en contacto contigo lo antes posible.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setSubmitted(false)}
                                        className="mt-4 text-xs text-blue-600 underline"
                                    >
                                        Enviar otro mensaje
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                                            Nombre *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.nombre}
                                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#07477A]"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#07477A]"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                                            Teléfono
                                        </label>
                                        <input
                                            type="tel"
                                            placeholder="+34"
                                            value={formData.telefono}
                                            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                                            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#07477A]"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                                            Mensaje
                                        </label>
                                        <textarea
                                            rows={4}
                                            value={formData.mensaje}
                                            onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                                            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#07477A]"
                                        />
                                    </div>

                                    <div className="pt-2 text-center">
                                        <button
                                            type="submit"
                                            className="bg-black text-white text-xs font-semibold px-8 py-2.5 rounded-md hover:bg-gray-800 transition-colors cursor-pointer"
                                        >
                                            Enviar mensaje
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>

                {/* Corte diagonal hacia el bloque oscuro inferior */}
                <div className="w-full overflow-hidden leading-none">
                    <svg
                        viewBox="0 0 1440 50"
                        preserveAspectRatio="none"
                        className="w-full h-8 md:h-12 block"
                    >
                        <polygon fill="#ffffff" points="0,0 1440,50 0,50" />
                    </svg>
                </div>
            </div>

            {/* 3. BLOQUE OSCURO INFERIOR: LOGO + 5 COLUMNAS + COPYRIGHT */}
            <div className="bg-[#ffffff] text-white pt-12 pb-8 px-6">
                <div className="max-w-6xl mx-auto">

                    {/* Logo centrado */}
                    <div className="flex justify-center mb-14">
                        <Link href="/">
                            <img
                                src="/logos/sinergia.svg"
                                alt="Sinergia Soluciones"
                                className="h-11 w-auto"
                            />
                        </Link>
                    </div>
                </div>
            </div>

            {/* 3. BLOQUE OSCURO INFERIOR: LOGO + 5 COLUMNAS + COPYRIGHT */}
            <div className="bg-[#13171C] text-white pt-16 pb-12 px-6">
                <div className="max-w-6xl mx-auto">

                    {/* 5 Columnas de enlaces */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-xs">
                        {FOOTER_COLUMNS.map((col) => (
                            <div key={col.title}>
                                <h4 className="font-bold uppercase tracking-wider text-white flex items-start gap-2 mb-4">
                                    <span className="w-2 h-2 bg-white inline-block shrink-0 mt-1" />
                                    <span>{col.title}</span>
                                </h4>
                                <ul className="space-y-2 pl-4 text-gray-300">
                                    {col.links.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className="hover:text-white hover:underline transition-colors leading-snug block"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Copyright */}
                    <div className="mt-16 pt-6 text-center text-[11px] text-gray-400">
                        © {new Date().getFullYear()} Sinergia Soluciones S.L.
                    </div>
                </div>
            </div>
        </footer>
    )
}
