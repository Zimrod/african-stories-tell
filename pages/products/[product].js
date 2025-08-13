import { products } from '../../data/products'
import ProductSection from '@/components/ProductSection'

function ProductPage({ productData }) {  
  console.log('ProductPage render:', { productData })
  
  if (!productData) {
    return (
      <div className="min-h-screen py-12 sm:pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p>Sorry, the product you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 sm:pt-20">
      <ProductSection productData={productData} />
    </div>
  )
}

export async function getStaticPaths() {
  console.log('getStaticPaths: products array length:', products?.length)
  console.log('getStaticPaths: first product:', products?.[0])

  if (!products || !Array.isArray(products)) {
    console.error('getStaticPaths: products is not a valid array')
    return {
      paths: [],
      fallback: false,
    }
  }

  const paths = products
    .filter((product, index) => {
      if (!product || !product.handle) {
        console.warn(`getStaticPaths: Invalid product at index ${index}:`, product)
        return false
      }
      return true
    })
    .map((product) => ({
      params: { product: product.handle }
    }))

  console.log('getStaticPaths: generated paths:', paths)

  return {
    paths,
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  console.log('getStaticProps: params:', params)
  console.log('getStaticProps: products available:', !!products)

  if (!params || !params.product) {
    console.error('getStaticProps: No params or params.product')
    return {
      notFound: true
    }
  }

  if (!products || !Array.isArray(products)) {
    console.error('getStaticProps: products is not available or not an array')
    return {
      notFound: true
    }
  }

  const productData = products.find(p => {
    if (!p || !p.handle) {
      console.warn('getStaticProps: Found invalid product:', p)
      return false
    }
    return p.handle === params.product
  })

  console.log('getStaticProps: found productData:', {
    handle: productData?.handle,
    title: productData?.title,
    hasImages: !!productData?.images,
    imagesLength: productData?.images?.length,
    firstImage: productData?.images?.[0]
  })

  if (!productData) {
    console.error('getStaticProps: Product not found for handle:', params.product)
    return {
      notFound: true
    }
  }

  // Validate product data structure
  if (!productData.images || !Array.isArray(productData.images) || productData.images.length === 0) {
    console.error('getStaticProps: Product has invalid images array:', productData.handle)
    return {
      notFound: true
    }
  }

  if (!productData.variants || !Array.isArray(productData.variants) || productData.variants.length === 0) {
    console.error('getStaticProps: Product has invalid variants array:', productData.handle)
    return {
      notFound: true
    }
  }

  return {
    props: {
      productData,
    },
  }
}

export default ProductPage
