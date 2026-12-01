'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function FamilyFilterView({ allFamilies, currentFamily, subfamilies, familyFilters, products }: any) {
    // Si la página activa es una subfamilia, arrancamos seleccionando solo esa subfamilia
    const [selectedSubfamilies, setSelectedSubfamilies] = useState<string[]>(() => {
        const isCurrentASubfamily = subfamilies.some((sub: any) => sub._id === currentFamily._id)
        if (isCurrentASubfamily) {
            return [currentFamily._id]
        }
        return subfamilies.map((sub: any) => sub._id)
    })

    const [selectedFilters, setSelectedFilters] = useState<string[]>([])

    const filtersByCategory = familyFilters.reduce((acc: any, filter: any) => {
        const groupName = filter.groupTitle || 'Otros'
        if (!acc[groupName]) acc[groupName] = []
        acc[groupName].push(filter)
        return acc;
    }, {})

    const handleSubfamilyChange = (subfamilyId: string) => {
        setSelectedSubfamilies(prev =>
            prev.includes(subfamilyId) ? prev.filter(id => id !== subfamilyId) : [...prev, subfamilyId]
        )
    }

    const handleFilterChange = (filterId: string) => {
        setSelectedFilters(prev =>
            prev.includes(filterId) ? prev.filter(id => id !== filterId) : [...prev, filterId]
        )
    }

    const filteredProducts = products.filter((product: any) => {
        // FILTRO A: Si no hay subfamilias definidas o no hay ninguna marcada, o coincide la subfamilia
        const matchesSubfamily =
            subfamilies.length === 0 ||
            selectedSubfamilies.length === 0 ||
            !product.subfamilyId ||
            selectedSubfamilies.includes(product.subfamilyId)

        // FILTRO B: Filtros técnicos
        const matchesTechnical = selectedFilters.length === 0 ||
            selectedFilters.every(id => product.filterIds?.includes(id))

        return matchesSubfamily && matchesTechnical
    })

    // Detectar qué familia principal debe aparecer activa en el menú lateral
    const activeMainFamilySlug = currentFamily.parent ? currentFamily.parent.slug : currentFamily.slug

    return (

        <main>
            {/* CABECERA AZUL CON MIGAS DE PAN */}
            <div className="font-sans p-8
                bg-linear-to-t from-sky-500 to-blue-900">
                <div className="max-w-6xl mx-auto p-8">
                    <h1 className="flex flex-wrap items-center gap-2
                    mb-4
                    text-white text-5xl font-heavy
                    ">{currentFamily.name}</h1>
                    <p className="text-2xl font-light text-gray-200 mb-4">{currentFamily.description} </p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 p-8">
                {/* COLUMNA IZQUIERDA: Menú lateral de familias */}
                <aside className="md:col-span-1">

                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 30px 0' }}>
                        {allFamilies.map((fam: any) => {
                            const isActive = fam.slug === activeMainFamilySlug
                            return (
                                <li key={fam._id} style={{ margin: '8px 0' }}>
                                    <Link href={`/familias/${fam.slug}`} style={{
                                        display: 'block',
                                        padding: '10px',
                                        textDecoration: 'none',
                                        borderRadius: '6px',
                                        backgroundColor: isActive ? '#0066cc' : 'transparent',
                                        color: isActive ? '#fff' : '#333',
                                        fontWeight: isActive ? 'bold' : 'normal'
                                    }}>
                                        {fam.name} {isActive ? '▼' : '►'}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>

                    {/* BLOQUE DE FILTROS */}
                    <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
                        <h3 style={{ marginTop: 0 }}>Filtrar por:</h3>

                        {/* Checkboxes de Subfamilias */}
                        {subfamilies.length > 0 && (
                            <div style={{ marginBottom: '25px', borderBottom: '1px solid #ddd', paddingBottom: '15px' }}>
                                <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#333', textTransform: 'uppercase', fontWeight: 'bold' }}>
                                    Subfamilias
                                </h4>
                                {subfamilies.map((sub: any) => (
                                    <label key={sub._id} style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '8px 0', cursor: 'pointer', fontSize: '14px' }}>
                                        <input
                                            type="checkbox"
                                            checked={selectedSubfamilies.includes(sub._id)}
                                            onChange={() => handleSubfamilyChange(sub._id)}
                                        />
                                        {sub.name}
                                    </label>
                                ))}
                            </div>
                        )}

                        {/* Checkboxes de Filtros Técnicos */}
                        {Object.keys(filtersByCategory).map((groupName) => (
                            <div key={groupName} style={{ marginBottom: '20px' }}>
                                <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666', textTransform: 'uppercase' }}>
                                    {groupName}
                                </h4>
                                {filtersByCategory[groupName].map((filter: any) => (
                                    <label key={filter._id} style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '6px 0', cursor: 'pointer', fontSize: '14px' }}>
                                        <input
                                            type="checkbox"
                                            checked={selectedFilters.includes(filter._id)}
                                            onChange={() => handleFilterChange(filter._id)}
                                        />
                                        {filter.name}
                                    </label>
                                ))}
                            </div>
                        ))}
                    </div>
                </aside>

                {/* COLUMNA DERECHA: Productos */}
                <section className="md:col-span-3">
                    {/* Si es una subfamilia, mostramos su Padre como enlace clicable */}
                    {currentFamily.parent && (
                        <div style={{ marginBottom: '5px', fontSize: '14px', fontWeight: 'bold' }}>
                            <Link
                                href={`/familias/${currentFamily.parent.slug}`}
                                style={{ color: '#0066cc', textDecoration: 'none' }}
                            >
                                {currentFamily.parent.name}
                            </Link>
                            <span style={{ color: '#999', margin: '0 8px' }}>/</span>
                        </div>
                    )}

                    {/*
                    <h1 style={{ fontSize: '32px', margin: '0 0 10px 0' }}>{currentFamily.name}</h1>
                    <p style={{ color: '#666', marginBottom: '30px', lineHeight: '1.5' }}>{currentFamily.description}</p>
                    */}

                    <h2>Productos Disponibles ({filteredProducts.length})</h2>

                    {filteredProducts.length > 0 ? (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
                            {filteredProducts.map((product: any) => (
                                <div key={product._id}>
                                    <div className="mb-2" key={product._id} style={{ border: '1px solid #eaeaea', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
                                        <Link href={`/productos/${product.slug}`} style={{ textDecoration: 'none', color: '#333' }}>
                                            {product.imageUrl ? (
                                                <img src={product.imageUrl} alt={product.title} style={{ width: '100%', height: '140px', objectFit: 'contain' }} />
                                            ) : (
                                                <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>📦</div>
                                            )}
                                        </Link>
                                    </div>

                                    <h3 className="
                                        mb-4
                                        font-semibold
                                        text-sm
                                        text-black">
                                        {product.styledTitle?.mainTitle || product.styledTitle?.auxTitle ? (
                                            <>
                                                {product.styledTitle.mainTitle && (<span>{product.styledTitle.mainTitle} </span>)}
                                                {product.styledTitle.auxTitle && (<span style={{ color: '#666' }}>{product.styledTitle.auxTitle}</span>)}
                                            </>
                                        ) : (
                                            product.title
                                        )}
                                    </h3>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p style={{ color: '#999', marginTop: '20px', fontStyle: 'italic' }}>
                            Ningún producto coincide con la selección actual.
                        </p>
                    )}
                </section>
            </div>
        </main>
    )
}
