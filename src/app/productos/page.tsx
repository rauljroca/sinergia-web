import { client } from '@/sanity/client'
import Link from 'next/link'

export const revalidate = 60; // El 0 significa "Cero caché, trae datos frescos siempre" !!! tengo que borrarlo en pro

const query = `*[_type in ["product", "family", "application"]] {
  _type,
  _id,
  "title": coalesce(title, name),
  "slug": slug.current
}`

export default async function Home() {
    const data = await client.fetch(query)

    const products = data.filter((item: any) => item._type === 'product')
    const families = data.filter((item: any) => item._type === 'family')
    const apps = data.filter((item: any) => item._type === 'application')

    return (
        <main>
            {/* CABECERA AZUL CON MIGAS DE PAN */}
            <div className="font-sans p-8
                bg-linear-to-t from-sky-500 to-blue-900">
                <div className="max-w-6xl mx-auto p-8">
                    <h1 className="flex flex-wrap items-center gap-2
                    mb-4
                    text-white text-5xl font-heavy
                    ">
                        Productos
                    </h1>
                    <p className="text-2xl font-light text-gray-200 mb-4">
                        Contamos con una amplia gama de todo tipo de <span className="font-semibold">sistemas de energía</span> diseñados para garantizar un suministro eléctrico seguro y fiable.
                    </p>
                </div>
            </div>

            <section className="font-sans p-8">
                <div className="max-w-6xl mx-auto p-8

max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 p-8
                ">
                    <div className=" items-center md:col-span-6">
                        <h2 className="flex flex-wrap items-center gap-2
                    mb-4
                    text-2xl font-heavy
                    ">Familias</h2>
                        {families.map((f: any) => (
                            <Link key={f._id} href={`/familias/${f.slug}`} style={{ display: 'block', margin: '5px 0', color: 'green' }}>
                                {f.title}
                            </Link>
                        ))}
                    </div>
                    <div className=" items-center md:col-span-6">
                        <h2 className="flex flex-wrap items-center gap-2
                    mb-4
                    text-2xl font-heavy
                    ">Productos</h2>
                        {products.map((p: any) => (
                            <Link key={p._id} href={`/productos/${p.slug}`} style={{ display: 'block', margin: '5px 0', color: 'blue' }}>
                                {p.title}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="font-sans p-8">
                <div className="max-w-6xl mx-auto p-8">
                </div>
            </section>
        </main>
    )
}
