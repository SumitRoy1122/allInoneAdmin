import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import Cropper from 'react-easy-crop';

const API_URL = 'http://localhost:3000';

const ProductForm = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const isEdit = Boolean(id);

    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);
    const [saving, setSaving] = useState(false);
    const [galleryImages, setGalleryImages] = useState([]);



    const [form, setForm] = useState({
        name: '',
        slug: '',
        sku: '',
        category_id: '',
        price: '',
        sale_price: '',
        stock: '',
        status: 'active',
        short_description: '',
        description: '',

        featured_image: '',
        gallery_images: []
    });
    
    /*
    |--------------------------------------------------------------------------
    | Cropper
    |--------------------------------------------------------------------------
    */

    const [cropOpen, setCropOpen] = useState(false);
    const [cropField, setCropField] = useState('');
    const [cropImage, setCropImage] = useState('');
    const [crop, setCrop] = useState({
        x: 0,
        y: 0
    });

    const [zoom, setZoom] = useState(1);

    const [croppedAreaPixels, setCroppedAreaPixels] =
        useState(null);


    /*
    |--------------------------------------------------------------------------
    | Load
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        fetchCategories();

        if (isEdit) {
            fetchProduct();
        }

    }, [id]);


    /*
    |--------------------------------------------------------------------------
    | Categories
    |--------------------------------------------------------------------------
    */

    const fetchCategories = async () => {

        try {

            const response =
                await api.get('/categories');

            const data = response.data;

            const list =
                Array.isArray(data?.categories)
                    ? data.categories
                    : Array.isArray(data?.data)
                        ? data.data
                        : Array.isArray(data)
                            ? data
                            : [];

            setCategories(list);

        } catch (error) {

            console.error(
                'Category Error:',
                error
            );

        }

    };


    /*
    |--------------------------------------------------------------------------
    | Product
    |--------------------------------------------------------------------------
    */

    const fetchProduct = async () => {

        try {

            setLoading(true);

            const response =
                await api.get(`/products/${id}`);

            const product =
                response.data.product ||
                response.data.data ||
                response.data;

            let gallery = [];

            if (product.gallery_images) {

                try {

                    gallery =
                        typeof product.gallery_images === 'string'
                            ? JSON.parse(product.gallery_images)
                            : product.gallery_images;

                } catch (error) {

                    console.error(
                        'Gallery JSON Error:',
                        error
                    );

                    gallery = [];

                }

            }

            setForm({

                name: product.name || '',

                slug: product.slug || '',

                sku: product.sku || '',

                category_id:
                    product.category_id || '',

                price:
                    product.price || '',

                sale_price:
                    product.sale_price || '',

                stock:
                    product.stock || '',

                status:
                    product.status || 'active',

                short_description:
                    product.short_description || '',

                description:
                    product.description || '',

                featured_image:
                    product.featured_image || '',

                gallery_images:
                    Array.isArray(gallery)
                        ? gallery
                        : []

            });

        } catch (error) {

            console.error(
                'Product Load Error:',
                error
            );

        } finally {

            setLoading(false);

        }

    };


    /*
    |--------------------------------------------------------------------------
    | Input
    |--------------------------------------------------------------------------
    */

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

    };


    /*
    |--------------------------------------------------------------------------
    | Image URL
    |--------------------------------------------------------------------------
    */

    const getImageUrl = (url) => {

        if (!url) {
            return '';
        }

        url = String(url).trim();

        if (
            url.startsWith('http://') ||
            url.startsWith('https://') ||
            url.startsWith('data:')
        ) {
            return url;
        }

        if (url.startsWith('/')) {
            return `${API_URL}${url}`;
        }

        return `${API_URL}/${url}`;

    };


    /*
    |--------------------------------------------------------------------------
    | Featured Image Select
    |--------------------------------------------------------------------------
    */

    const handleFeaturedImageSelect = (e) => {

        const file =
            e.target.files?.[0];

        if (!file) {
            return;
        }

        if (!file.type.startsWith('image/')) {

            alert(
                'Please select an image file.'
            );

            return;

        }

        if (file.size > 5 * 1024 * 1024) {

            alert(
                'Image size must be less than 5MB.'
            );

            return;

        }

        const imageUrl =
            URL.createObjectURL(file);

        setCropField('featured_image');
        setCropImage(imageUrl);

        setCrop({
            x: 0,
            y: 0
        });

        setZoom(1);

        setCropOpen(true);

    };


    /*
    |--------------------------------------------------------------------------
    | Gallery Image Select
    |--------------------------------------------------------------------------
    */

    const handleGallerySelect = (e) => {

        const files =
            Array.from(e.target.files || []);

        if (!files.length) {
            return;
        }

        const validFiles =
            files.filter(file => {

                if (!file.type.startsWith('image/')) {
                    return false;
                }

                if (file.size > 5 * 1024 * 1024) {
                    return false;
                }

                return true;

            });

        if (!validFiles.length) {

            alert(
                'Please select valid images under 5MB.'
            );

            return;

        }

        const previews =
            validFiles.map(file => ({
                file,
                preview:
                    URL.createObjectURL(file)
            }));

        setForm(prev => ({

            ...prev,

            gallery_images: [
                ...prev.gallery_images,
                ...previews
            ]

        }));

        e.target.value = '';

    };


    /*
    |--------------------------------------------------------------------------
    | Crop Complete
    |--------------------------------------------------------------------------
    */

    const onCropComplete = (
        croppedArea,
        croppedAreaPixels
    ) => {

        setCroppedAreaPixels(
            croppedAreaPixels
        );

    };


    /*
    |--------------------------------------------------------------------------
    | Create Cropped Image
    |--------------------------------------------------------------------------
    */

    const createCroppedImage = async (
        imageSrc,
        pixelCrop
    ) => {

        const image =
            await new Promise(
                (resolve, reject) => {

                    const img =
                        new Image();

                    img.onload = () =>
                        resolve(img);

                    img.onerror = reject;

                    img.src = imageSrc;

                }
            );

        const canvas =
            document.createElement(
                'canvas'
            );

        canvas.width =
            pixelCrop.width;

        canvas.height =
            pixelCrop.height;

        const ctx =
            canvas.getContext('2d');

        ctx.drawImage(
            image,

            pixelCrop.x,
            pixelCrop.y,
            pixelCrop.width,
            pixelCrop.height,

            0,
            0,
            pixelCrop.width,
            pixelCrop.height
        );

        return new Promise(
            (resolve, reject) => {

                canvas.toBlob(
                    blob => {

                        if (!blob) {
                            reject(
                                new Error(
                                    'Canvas conversion failed.'
                                )
                            );

                            return;
                        }

                        resolve(blob);

                    },
                    'image/jpeg',
                    0.92
                );

            }
        );

    };


    /*
    |--------------------------------------------------------------------------
    | Upload Featured Image
    |--------------------------------------------------------------------------
    */

    const uploadFeaturedImage = async (
        blob
    ) => {

        const formData =
            new FormData();

        formData.append(
            'image',
            blob,
            `product-featured-${Date.now()}.jpg`
        );

        const response =
            await api.post(
                '/products/upload-image',
                formData
            );

        if (
            !response.data.success
        ) {

            throw new Error(
                response.data.message ||
                'Image upload failed.'
            );

        }

        return response.data.url;

    };


    /*
    |--------------------------------------------------------------------------
    | Crop Upload
    |--------------------------------------------------------------------------
    */

    const handleCropUpload = async () => {

        if (
            !cropImage ||
            !croppedAreaPixels
        ) {
            return;
        }

        try {

            setLoading(true);

            const blob =
                await createCroppedImage(
                    cropImage,
                    croppedAreaPixels
                );

            const imageUrl =
                await uploadFeaturedImage(
                    blob
                );

            setForm(prev => ({

                ...prev,

                featured_image:
                    imageUrl

            }));

            closeCropper();

        } catch (error) {

            console.error(
                'Featured Image Error:',
                error
            );

            alert(
                error.response?.data?.message ||
                error.message ||
                'Image upload failed.'
            );

        } finally {

            setLoading(false);

        }

    };


    /*
    |--------------------------------------------------------------------------
    | Close Cropper
    |--------------------------------------------------------------------------
    */

    const closeCropper = () => {

        if (cropImage) {
            URL.revokeObjectURL(
                cropImage
            );
        }

        setCropOpen(false);
        setCropImage('');
        setCropField('');
        setCroppedAreaPixels(null);
        setZoom(1);

    };


    /*
    |--------------------------------------------------------------------------
    | Remove Featured
    |--------------------------------------------------------------------------
    */

    const removeFeaturedImage = () => {

        setForm(prev => ({
            ...prev,
            featured_image: ''
        }));

    };


    /*
    |--------------------------------------------------------------------------
    | Remove Gallery Image
    |--------------------------------------------------------------------------
    */

    const removeGalleryImage = (index) => {

        setForm(prev => {

            const gallery =
                [...prev.gallery_images];

            const item =
                gallery[index];

            if (
                item?.preview &&
                item.preview.startsWith('blob:')
            ) {
                URL.revokeObjectURL(
                    item.preview
                );
            }

            gallery.splice(index, 1);

            return {
                ...prev,
                gallery_images: gallery
            };

        });

    };


    /*
    |--------------------------------------------------------------------------
    | Upload Gallery Images
    |--------------------------------------------------------------------------
    */

    const uploadGalleryImages = async () => {

        const uploaded = [];

        for (
            const item of form.gallery_images
        ) {

            // Existing server image
            if (
                typeof item === 'string'
            ) {

                uploaded.push(item);

                continue;

            }

            // New local file
            if (item.file) {

                const formData =
                    new FormData();

                formData.append(
                    'image',
                    item.file,
                    item.file.name
                );

                const response =
                    await api.post(
                        '/products/upload-image',
                        formData
                    );

                if (
                    response.data.success
                ) {

                    uploaded.push(
                        response.data.url
                    );

                }

            }

        }

        return uploaded;

    };


    /*
    |--------------------------------------------------------------------------
    | Save Product
    |--------------------------------------------------------------------------
    */

 
const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
        alert('Product name is required.');
        return;
    }

    if (!form.slug.trim()) {
        alert('Product slug is required.');
        return;
    }

    try {
        setSaving(true);

        const payload = {
            name: form.name.trim(),
            slug: form.slug.trim(),
            sku: form.sku || '',
            category_id: form.category_id || null,
            price: form.price || 0,
            sale_price: form.sale_price || null,
            stock: form.stock || 0,
            status: form.status || 'active',
            short_description: form.short_description || '',
            description: form.description || '',
            featured_image: form.featured_image || '',
            gallery_images: JSON.stringify(galleryImages || [])
        };

        console.log('PRODUCT PAYLOAD:', payload);

        let response;

        if (id) {
            response = await api.put(`/products/${id}`, payload);
        } else {
            response = await api.post('/products', payload);
        }

        console.log('PRODUCT SAVE RESPONSE:', response.data);

        if (response.data?.success) {
            alert('Product saved successfully.');
            navigate('/admin/products');
        } else {
            alert(response.data?.message || 'Failed to save product.');
        }

    } catch (error) {
        console.error('Product Save Error:', error);
        console.error('Server Response:', error.response?.data);

        alert(
            error.response?.data?.message ||
            'Failed to save product.'
        );
    } finally {
        setSaving(false);
    }
};




    /*
    |--------------------------------------------------------------------------
    | Render
    |--------------------------------------------------------------------------
    */

    if (loading && isEdit && !form.name) {

        return (
            <div className="text-center py-5">
                <div className="spinner-border"></div>
            </div>
        );

    }


    return (
        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2>
                        {isEdit
                            ? 'Edit Product'
                            : 'Add Product'}
                    </h2>

                    <div className="text-muted">
                        {isEdit
                            ? 'Update product information'
                            : 'Create a new product'}
                    </div>

                </div>

            </div>


            <form onSubmit={handleSubmit}>

                <div className="row">

                    {/* ==================================================
                        LEFT
                    ================================================== */}

                    <div className="col-lg-8">

                        <div className="card shadow-sm mb-4">

                            <div className="card-header">
                                <h5 className="mb-0">
                                    Product Information
                                </h5>
                            </div>

                            <div className="card-body">
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="mb-3">

                                            <label className="form-label">
                                                Product Name
                                            </label>

                                            <input
                                                type="text"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                className="form-control"
                                                required
                                            />

                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="mb-3">

                                            <label className="form-label">
                                                Product Slug
                                            </label>

                                            <input
                                                type="text"
                                                name="slug"
                                                value={form.slug}
                                                onChange={handleChange}
                                                className="form-control"
                                                placeholder="product-slug"
                                            />

                                        </div>
                                    </div>
                                </div>

                                <div className="row">

                                    <div className="col-md-6">

                                        <div className="mb-3">

                                            <label className="form-label">
                                                SKU
                                            </label>

                                            <input
                                                type="text"
                                                name="sku"
                                                value={form.sku}
                                                onChange={handleChange}
                                                className="form-control"
                                            />

                                        </div>

                                    </div>


                                    <div className="col-md-6">

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Category
                                            </label>

                                            <select
                                                name="category_id"
                                                value={
                                                    form.category_id
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                className="form-select"
                                            >

                                                <option value="">
                                                    Select Category
                                                </option>

                                                {categories.map(
                                                    category => (

                                                        <option
                                                            key={
                                                                category.id
                                                            }
                                                            value={
                                                                category.id
                                                            }
                                                        >
                                                            {
                                                                category.name
                                                            }
                                                        </option>

                                                    )
                                                )}

                                            </select>

                                        </div>

                                    </div>

                                </div>


                                <div className="row">

                                    <div className="col-md-4">

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Price
                                            </label>

                                            <input
                                                type="number"
                                                step="0.01"
                                                name="price"
                                                value={
                                                    form.price
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                className="form-control"
                                            />

                                        </div>

                                    </div>


                                    <div className="col-md-4">

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Sale Price
                                            </label>

                                            <input
                                                type="number"
                                                step="0.01"
                                                name="sale_price"
                                                value={
                                                    form.sale_price
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                className="form-control"
                                            />

                                        </div>

                                    </div>


                                    <div className="col-md-4">

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Stock
                                            </label>

                                            <input
                                                type="number"
                                                name="stock"
                                                value={
                                                    form.stock
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                className="form-control"
                                            />

                                        </div>

                                    </div>

                                </div>


                                <div className="mb-3">

                                    <label className="form-label">
                                        Short Description
                                    </label>

                                    <textarea
                                        name="short_description"
                                        value={
                                            form.short_description
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        rows="4"
                                        className="form-control"
                                    />

                                </div>


                                <div className="mb-3">

                                    <label className="form-label">
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={
                                            form.description
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        rows="8"
                                        className="form-control"
                                    />

                                </div>

                            </div>

                        </div>


                        {/* ==================================================
                            PRODUCT GALLERY
                        ================================================== */}

                        <div className="card shadow-sm mb-4">

                            <div className="card-header">

                                <h5 className="mb-0">
                                    <i className="bi bi-images me-2"></i>
                                    Product Gallery
                                </h5>

                            </div>

                            <div className="card-body">

                                <label className="form-label">
                                    Upload Product Images
                                </label>

                                <input
                                    type="file"
                                    className="form-control mb-3"
                                    accept="image/jpeg,image/png,image/webp,image/gif"
                                    multiple
                                    onChange={
                                        handleGallerySelect
                                    }
                                />

                                <div className="form-text mb-3">
                                    You can select multiple images.
                                    Maximum 5MB per image.
                                </div>


                                {form.gallery_images.length > 0 && (

                                    <div className="row g-3">

                                        {form.gallery_images.map(
                                            (item, index) => {

                                                const image =
                                                    typeof item === 'string'
                                                        ? getImageUrl(
                                                            item
                                                        )
                                                        : item.preview;

                                                return (

                                                    <div
                                                        className="col-6 col-md-4 col-lg-3"
                                                        key={
                                                            index
                                                        }
                                                    >

                                                        <div className="position-relative border rounded p-2 bg-light">

                                                            <img
                                                                src={image}
                                                                alt={`Gallery ${
                                                                    index +
                                                                    1
                                                                }`}
                                                                className="img-fluid rounded"
                                                                style={{
                                                                    width:
                                                                        '100%',
                                                                    height:
                                                                        '150px',
                                                                    objectFit:
                                                                        'cover'
                                                                }}
                                                            />

                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                                                                onClick={() =>
                                                                    removeGalleryImage(
                                                                        index
                                                                    )
                                                                }
                                                            >
                                                                <i className="bi bi-trash"></i>
                                                            </button>

                                                            <div className="small text-muted text-center mt-2">
                                                                Image{' '}
                                                                {index +
                                                                    1}
                                                            </div>

                                                        </div>

                                                    </div>

                                                );

                                            }
                                        )}

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>


                    {/* ==================================================
                        RIGHT
                    ================================================== */}

                    <div className="col-lg-4">


                        {/* ==================================================
                            FEATURED IMAGE
                        ================================================== */}

                        <div className="card shadow-sm mb-4">

                            <div className="card-header">

                                <h5 className="mb-0">
                                    <i className="bi bi-image me-2"></i>
                                    Featured Image
                                </h5>

                            </div>

                            <div className="card-body">

                                {form.featured_image ? (

                                    <div className="position-relative">

                                        <img
                                            src={getImageUrl(
                                                form.featured_image
                                            )}
                                            alt="Featured"
                                            className="img-fluid rounded border"
                                            style={{
                                                width: '100%',
                                                maxHeight:
                                                    '300px',
                                                objectFit:
                                                    'contain'
                                            }}
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2"
                                            onClick={
                                                removeFeaturedImage
                                            }
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>

                                    </div>

                                ) : (

                                    <div
                                        className="border rounded d-flex flex-column align-items-center justify-content-center bg-light"
                                        style={{
                                            height: '250px'
                                        }}
                                    >

                                        <i className="bi bi-image fs-1 text-muted"></i>

                                        <div className="text-muted mt-2">
                                            No featured image
                                        </div>

                                    </div>

                                )}


                                <input
                                    type="file"
                                    className="form-control mt-3"
                                    accept="image/jpeg,image/png,image/webp,image/gif"
                                    onChange={
                                        handleFeaturedImageSelect
                                    }
                                />

                                <div className="form-text">
                                    Recommended: 1200 × 1200px.
                                    Maximum 5MB.
                                </div>

                            </div>

                        </div>


                        {/* ==================================================
                            STATUS
                        ================================================== */}

                        <div className="card shadow-sm mb-4">

                            <div className="card-header">

                                <h5 className="mb-0">
                                    Publish
                                </h5>

                            </div>

                            <div className="card-body">

                                <label className="form-label">
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                    className="form-select"
                                >

                                    <option value="active">
                                        Active
                                    </option>

                                    <option value="inactive">
                                        Inactive
                                    </option>

                                    <option value="draft">
                                        Draft
                                    </option>

                                    <option value="published">
                                        Published
                                    </option>

                                </select>

                            </div>

                        </div>


                        <button
                            type="submit"
                            className="btn btn-primary btn-lg w-100"
                            disabled={loading}
                        >

                            {loading ? (

                                <>
                                    <span
                                        className="spinner-border spinner-border-sm me-2"
                                    ></span>

                                    Saving...
                                </>

                            ) : (

                                <>
                                    <i className="bi bi-check-lg me-2"></i>

                                    {isEdit
                                        ? 'Update Product'
                                        : 'Save Product'}
                                </>

                            )}

                        </button>

                    </div>

                </div>

            </form>


            {/* ==========================================================
                CROPPER MODAL
            ========================================================== */}

            {cropOpen && (

                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{
                        background:
                            'rgba(0,0,0,0.75)',
                        zIndex: 9999
                    }}
                >

                    <div
                        className="bg-white rounded shadow"
                        style={{
                            width: '90%',
                            maxWidth: '800px'
                        }}
                    >

                        <div className="p-3 border-bottom d-flex justify-content-between">

                            <h5 className="mb-0">
                                Crop Featured Image
                            </h5>

                            <button
                                type="button"
                                className="btn-close"
                                onClick={
                                    closeCropper
                                }
                            ></button>

                        </div>


                        <div
                            className="position-relative bg-dark"
                            style={{
                                height: '450px'
                            }}
                        >

                            <Cropper
                                image={cropImage}
                                crop={crop}
                                zoom={zoom}
                                aspect={1}
                                onCropChange={
                                    setCrop
                                }
                                onZoomChange={
                                    setZoom
                                }
                                onCropComplete={
                                    onCropComplete
                                }
                            />

                        </div>


                        <div className="p-3">

                            <label className="form-label">
                                Zoom
                            </label>

                            <input
                                type="range"
                                min="1"
                                max="3"
                                step="0.1"
                                value={zoom}
                                onChange={e =>
                                    setZoom(
                                        Number(
                                            e.target.value
                                        )
                                    )
                                }
                                className="form-range"
                            />


                            <div className="d-flex justify-content-end gap-2">

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={
                                        closeCropper
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={
                                        handleCropUpload
                                    }
                                    disabled={loading}
                                >

                                    {loading
                                        ? 'Uploading...'
                                        : 'Crop & Upload'}

                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

export default ProductForm;