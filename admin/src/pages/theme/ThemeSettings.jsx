import { useEffect, useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import axios from 'axios';
import api from '../../services/api';
function ThemeSettings() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [form, setForm] = useState({
        site_name: '',
        site_tagline: '',
        site_logo: '',
        favicon: '',

        top_bar_enabled: 1,
        top_bar_text: '',
        top_bar_phone: '',
        top_bar_email: '',
        top_bar_background: '#212529',
        top_bar_text_color: '#ffffff',

        header_layout: 'default',
        header_background: '#ffffff',
        header_background_image: '',
        header_text_color: '#212529',
        header_sticky: 0,
        header_border_color: '#eeeeee',
        header_height: 70,

        nav_background: '#ffffff',
        nav_text_color: '#212529',
        nav_hover_color: '#0d6efd',
        nav_active_color: '#0d6efd',
        nav_font_size: 15,

        facebook_url: '',
        instagram_url: '',
        youtube_url: '',
        twitter_url: '',
        linkedin_url: '',
        pinterest_url: '',
        whatsapp_url: '',
        telegram_url: '',

        footer_logo: '',
        footer_background: '#212529',
        footer_background_image: '',
        footer_text_color: '#ffffff',
        footer_about: '',
        footer_copyright: '',
        footer_border_color: '#444444',

        meta_title: '',
        meta_description: '',
        default_og_image: '',

        google_analytics: '',
        custom_css: '',
        custom_js: ''
    });

    /*
    |--------------------------------------------------------------------------
    | Cropper State
    |--------------------------------------------------------------------------
    */

    const [showCropper, setShowCropper] = useState(false);

    const [cropImage, setCropImage] = useState(null);
    const [cropField, setCropField] = useState('');

    const [crop, setCrop] = useState({
        x: 0,
        y: 0
    });

    const [zoom, setZoom] = useState(1);

    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

    const [uploading, setUploading] = useState(false);

    /*
    |--------------------------------------------------------------------------
    | Image Aspect Ratios
    |--------------------------------------------------------------------------
    */

    const getAspectRatio = (field) => {
        switch (field) {
            case 'site_logo':
                return 3 / 1;

            case 'favicon':
                return 1 / 1;

            case 'header_background_image':
                return 16 / 5;

            case 'footer_logo':
                return 3 / 1;

            case 'footer_background_image':
                return 16 / 6;

            case 'default_og_image':
                return 1200 / 630;

            default:
                return 1 / 1;
        }
    };

    /*
    |--------------------------------------------------------------------------
    | Image Labels
    |--------------------------------------------------------------------------
    */

    const getImageLabel = (field) => {
        const labels = {
            site_logo: 'Site Logo',
            favicon: 'Favicon',
            header_background_image: 'Header Background',
            footer_logo: 'Footer Logo',
            footer_background_image: 'Footer Background',
            default_og_image: 'Default OG Image'
        };

        return labels[field] || 'Image';
    };

    /*
    |--------------------------------------------------------------------------
    | Image URL
    |--------------------------------------------------------------------------
    */


const getImageUrl = (url) => {
    if (!url) return '';

    // Already a complete URL
    if (
        url.startsWith('http://') ||
        url.startsWith('https://') ||
        url.startsWith('data:')
    ) {
        return url;
    }

    const cleanUrl = url.trim();

    if (cleanUrl.startsWith('/')) {
        return `http://localhost:3000${cleanUrl}`;
    }

    return `http://localhost:3000/${cleanUrl}`;
};





    /*
    |--------------------------------------------------------------------------
    | Load Theme
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        fetchTheme();
    }, []);

   
const fetchTheme = async () => {
    try {
        setLoading(true);

        const response = await api.get('/theme');

        console.log('THEME FROM SERVER:', response.data);

        const theme = response.data.theme;

        if (!theme) {
            console.error('Theme data not found');
            return;
        }

        setForm({
            site_name: theme.site_name || '',
            site_logo: theme.site_logo || '',
            favicon: theme.favicon || theme.site_favicon || '',
            site_tagline: theme.site_tagline || '',

            top_bar_enabled: Number(theme.top_bar_enabled) === 1,
            top_bar_text: theme.top_bar_text || '',
            top_bar_phone: theme.top_bar_phone || '',
            top_bar_email: theme.top_bar_email || '',
            top_bar_background: theme.top_bar_background || '#212529',
            top_bar_text_color: theme.top_bar_text_color || '#ffffff',

            header_layout: theme.header_layout || 'default',
            header_background: theme.header_background || '#ffffff',
            header_background_image: theme.header_background_image || '',
            header_text_color: theme.header_text_color || '#212529',
            header_sticky: Number(theme.header_sticky) === 1,
            header_border_color: theme.header_border_color || '#eeeeee',
            header_height: theme.header_height || 70,

            nav_background: theme.nav_background || '#ffffff',
            nav_text_color: theme.nav_text_color || '#212529',
            nav_hover_color: theme.nav_hover_color || '#0d6efd',
            nav_active_color: theme.nav_active_color || '#0d6efd',
            nav_font_size: theme.nav_font_size || 15,

            facebook_url: theme.facebook_url || '',
            instagram_url: theme.instagram_url || '',
            youtube_url: theme.youtube_url || '',
            twitter_url: theme.twitter_url || '',
            linkedin_url: theme.linkedin_url || '',
            pinterest_url: theme.pinterest_url || '',
            whatsapp_url: theme.whatsapp_url || '',
            telegram_url: theme.telegram_url || '',

            footer_logo: theme.footer_logo || '',
            footer_background: theme.footer_background || '#212529',
            footer_background_image: theme.footer_background_image || '',
            footer_text_color: theme.footer_text_color || '#ffffff',
            footer_about: theme.footer_about || '',
            footer_copyright: theme.footer_copyright || '',
            footer_border_color: theme.footer_border_color || '#444444',

            meta_title: theme.meta_title || '',
            meta_description: theme.meta_description || '',
            default_og_image: theme.default_og_image || '',

            google_analytics: theme.google_analytics || '',
            custom_css: theme.custom_css || '',
            custom_js: theme.custom_js || ''
        });

    } catch (error) {
        console.error('Load Theme Error:', error);
        console.error('Server Response:', error.response?.data);

        alert(
            error.response?.data?.message ||
            'Failed to load theme settings.'
        );
    } finally {
        setLoading(false);
    }
};



    /*
    |--------------------------------------------------------------------------
    | Input Change
    |--------------------------------------------------------------------------
    */

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]:
                type === 'checkbox'
                    ? checked
                        ? 1
                        : 0
                    : value
        }));
    };

    /*
    |--------------------------------------------------------------------------
    | Create Cropped Image
    |--------------------------------------------------------------------------
    */

    const createCroppedImage = (imageSrc, crop) => {
        return new Promise((resolve, reject) => {
            const image = new Image();

            image.onload = () => {
                try {
                    if (!crop) {
                        reject(
                            new Error(
                                'Crop area is not available.'
                            )
                        );
                        return;
                    }

                    const canvas =
                        document.createElement('canvas');

                    const ctx = canvas.getContext('2d');

                    if (!ctx) {
                        reject(
                            new Error(
                                'Could not create canvas context.'
                            )
                        );
                        return;
                    }

                    const width = Math.round(crop.width);
                    const height = Math.round(crop.height);

                    if (width <= 0 || height <= 0) {
                        reject(
                            new Error(
                                'Invalid crop dimensions.'
                            )
                        );
                        return;
                    }

                    canvas.width = width;
                    canvas.height = height;

                    ctx.drawImage(
                        image,
                        crop.x,
                        crop.y,
                        crop.width,
                        crop.height,
                        0,
                        0,
                        width,
                        height
                    );

                    canvas.toBlob(
                        (blob) => {
                            if (!blob) {
                                reject(
                                    new Error(
                                        'Could not create image blob.'
                                    )
                                );
                                return;
                            }

                            resolve(blob);
                        },
                        'image/jpeg',
                        0.92
                    );
                } catch (error) {
                    reject(error);
                }
            };

            image.onerror = () => {
                reject(
                    new Error(
                        'Unable to load selected image.'
                    )
                );
            };

            image.src = imageSrc;
        });
    };

    /*
    |--------------------------------------------------------------------------
    | Select Image
    |--------------------------------------------------------------------------
    */

    const handleImageSelect = (e, field) => {
        const input = e.target;
        const file = input.files?.[0];

        if (!file) {
            return;
        }

        /*
        | Validate type
        */

        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image.');

            input.value = '';
            return;
        }

        /*
        | SVG is not recommended for canvas cropping
        */

        if (file.type === 'image/svg+xml') {
            alert(
                'SVG images are not supported for cropping. Please use JPG, PNG or WebP.'
            );

            input.value = '';
            return;
        }

        /*
        | Validate size
        */

        if (file.size > 5 * 1024 * 1024) {
            alert('Image size must be less than 5MB.');

            input.value = '';
            return;
        }

        /*
        | Create temporary browser URL
        */

        const objectUrl = URL.createObjectURL(file);

        setCropImage(objectUrl);
        setCropField(field);

        setCrop({
            x: 0,
            y: 0
        });

        setZoom(1);

        setCroppedAreaPixels(null);

        setShowCropper(true);

        /*
        | Clear input so same image can be selected again
        */

        input.value = '';
    };

    /*
    |--------------------------------------------------------------------------
    | Crop Complete
    |--------------------------------------------------------------------------
    */

    const onCropComplete = (
        croppedArea,
        croppedAreaPixelsValue
    ) => {
        setCroppedAreaPixels(croppedAreaPixelsValue);
    };

    /*
    |--------------------------------------------------------------------------
    | Upload Cropped Image
    |--------------------------------------------------------------------------
    */

    const handleCropUpload = async () => {
    if (!cropImage) {
        alert('Please select an image first.');
        return;
    }

    if (!croppedAreaPixels) {
        alert('Please wait for the crop area to initialize.');
        return;
    }

    try {
        setUploading(true);

        const blob = await createCroppedImage(
            cropImage,
            croppedAreaPixels
        );

        if (!blob) {
            throw new Error(
                'Unable to create cropped image.'
            );
        }

        console.log('Cropped blob:', blob);
        console.log('Blob size:', blob.size);
        console.log('Blob type:', blob.type);

        const formData = new FormData();

        formData.append(
            'image',
            blob,
            `theme-${Date.now()}.jpg`
        );

        /*
         * Check FormData before sending
         */
        for (const [key, value] of formData.entries()) {
            console.log(
                'FormData:',
                key,
                value
            );
        }

        /*
         * IMPORTANT:
         * Do NOT set Content-Type manually.
         */
        const response = await api.post(
            '/theme/upload-image',
            formData
        );

        console.log(
            'Upload response:',
            response.data
        );

        if (response.data?.success) {

            setForm((prev) => ({
                ...prev,
                [cropField]: response.data.url
            }));

            closeCropper();

            alert('Image uploaded successfully.');

        } else {
            throw new Error(
                response.data?.message ||
                'Image upload failed.'
            );
        }

    } catch (error) {

        console.error(
            'Image Upload Error:',
            error
        );

        console.error(
            'Status:',
            error.response?.status
        );

        console.error(
            'Server Response:',
            error.response?.data
        );

        alert(
            error.response?.data?.message ||
            error.message ||
            'Image upload failed.'
        );

    } finally {
        setUploading(false);
    }
};

    /*
    |--------------------------------------------------------------------------
    | Close Cropper
    |--------------------------------------------------------------------------
    */

    const closeCropper = () => {
        if (cropImage) {
            URL.revokeObjectURL(cropImage);
        }

        setShowCropper(false);
        setCropImage(null);
        setCropField('');

        setCrop({
            x: 0,
            y: 0
        });

        setZoom(1);

        setCroppedAreaPixels(null);
    };

    /*
    |--------------------------------------------------------------------------
    | Save Theme
    |--------------------------------------------------------------------------
    */

    const handleSave = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            const response = await api.put(
                '/theme',
                form
            );

            if (response.data?.success) {
                alert(
                    'Theme settings saved successfully!'
                );

                await fetchTheme();
            } else {
                throw new Error(
                    response.data?.message ||
                    'Failed to save theme.'
                );
            }
        } catch (error) {
            console.error(
                'Save Theme Error:',
                error
            );

            alert(
                error.response?.data?.message ||
                error.message ||
                'Failed to save theme settings.'
            );
        } finally {
            setSaving(false);
        }
    };

    /*
    |--------------------------------------------------------------------------
    | Image Upload Field
    |--------------------------------------------------------------------------
    */

    const ImageUploadField = ({
        field,
        label,
        description
    }) => {
        return (
            <div className="mb-4">

                <label className="form-label fw-bold">
                    {label}
                </label>

                {description && (
                    <div className="text-muted small mb-2">
                        {description}
                    </div>
                )}

                <div className="border rounded p-3 bg-light">

                    {form[field] && (
                        <div className="mb-3">

                            <img
                                src={getImageUrl(form[field])}
                                alt={label}
                                style={{
                                    maxWidth: '100%',
                                    maxHeight: '180px',
                                    objectFit: 'contain',
                                    background: '#ffffff',
                                    border: '1px solid #ddd',
                                    borderRadius: '6px',
                                    padding: '8px'
                                }}
                            />

                            <div className="mt-2">
                                <button
                                    type="button"
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() =>
                                        setForm((prev) => ({
                                            ...prev,
                                            [field]: ''
                                        }))
                                    }
                                >
                                    <i className="bi bi-trash me-1"></i>
                                    Remove
                                </button>
                            </div>

                        </div>
                    )}

                    <input
                        type="file"
                        className="form-control"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={(e) =>
                            handleImageSelect(
                                e,
                                field
                            )
                        }
                    />

                    <div className="form-text">
                        Maximum 5MB. JPG, PNG, WebP or GIF.
                    </div>

                </div>
            </div>
        );
    };

    /*
    |--------------------------------------------------------------------------
    | Loading
    |--------------------------------------------------------------------------
    */

    if (loading) {
        return (
            <div className="container-fluid">

                <div className="d-flex justify-content-center align-items-center py-5">

                    <div
                        className="spinner-border text-primary"
                        role="status"
                    >
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>

                </div>

            </div>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Render
    |--------------------------------------------------------------------------
    */

    return (
        <div className="container-fluid">

            {/* Header */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="mb-1">
                        Theme Settings
                    </h2>

                    <p className="text-muted mb-0">
                        Manage website appearance,
                        images, navigation and SEO settings.
                    </p>
                </div>

                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleSave}
                    disabled={saving}
                >
                    {saving ? (
                        <>
                            <span
                                className="spinner-border spinner-border-sm me-2"
                            ></span>

                            Saving...
                        </>
                    ) : (
                        <>
                            <i className="bi bi-check-lg me-2"></i>
                            Save Settings
                        </>
                    )}
                </button>

            </div>

            <form onSubmit={handleSave}>

                {/* =====================================================
                    GENERAL
                ====================================================== */}

                <div className="card shadow-sm mb-4">

                    <div className="card-header">
                        <h5 className="mb-0">
                            <i className="bi bi-globe me-2"></i>
                            General Settings
                        </h5>
                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6">

                                <label className="form-label">
                                    Site Name
                                </label>

                                <input
                                    type="text"
                                    name="site_name"
                                    className="form-control"
                                    value={form.site_name}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6">

                                <label className="form-label">
                                    Site Tagline
                                </label>

                                <input
                                    type="text"
                                    name="site_tagline"
                                    className="form-control"
                                    value={form.site_tagline}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <hr />

                        <div className="row">

                            <div className="col-md-6">

                                <ImageUploadField
                                    field="site_logo"
                                    label="Site Logo"
                                    description="Recommended ratio: 3:1"
                                />

                            </div>

                            <div className="col-md-6">

                                <ImageUploadField
                                    field="favicon"
                                    label="Favicon"
                                    description="Recommended ratio: 1:1"
                                />

                            </div>

                        </div>

                    </div>

                </div>

                {/* =====================================================
                    TOP BAR
                ====================================================== */}

                <div className="card shadow-sm mb-4">

                    <div className="card-header">

                        <div className="form-check form-switch">

                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="top_bar_enabled"
                                name="top_bar_enabled"
                                checked={
                                    Number(
                                        form.top_bar_enabled
                                    ) === 1
                                }
                                onChange={handleChange}
                            />

                            <label
                                className="form-check-label fw-bold"
                                htmlFor="top_bar_enabled"
                            >
                                Enable Top Bar
                            </label>

                        </div>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Top Bar Text
                                </label>

                                <input
                                    type="text"
                                    name="top_bar_text"
                                    className="form-control"
                                    value={
                                        form.top_bar_text
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    Phone
                                </label>

                                <input
                                    type="text"
                                    name="top_bar_phone"
                                    className="form-control"
                                    value={
                                        form.top_bar_phone
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="top_bar_email"
                                    className="form-control"
                                    value={
                                        form.top_bar_email
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <div className="row">

                            <div className="col-md-6">

                                <label className="form-label">
                                    Background Color
                                </label>

                                <div className="input-group">

                                    <input
                                        type="color"
                                        className="form-control form-control-color"
                                        name="top_bar_background"
                                        value={
                                            form.top_bar_background
                                        }
                                        onChange={handleChange}
                                    />

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="top_bar_background"
                                        value={
                                            form.top_bar_background
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            <div className="col-md-6">

                                <label className="form-label">
                                    Text Color
                                </label>

                                <div className="input-group">

                                    <input
                                        type="color"
                                        className="form-control form-control-color"
                                        name="top_bar_text_color"
                                        value={
                                            form.top_bar_text_color
                                        }
                                        onChange={handleChange}
                                    />

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="top_bar_text_color"
                                        value={
                                            form.top_bar_text_color
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* =====================================================
                    HEADER
                ====================================================== */}

                <div className="card shadow-sm mb-4">

                    <div className="card-header">

                        <h5 className="mb-0">
                            <i className="bi bi-layout-text-window-reverse me-2"></i>
                            Header Settings
                        </h5>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Header Layout
                                </label>

                                <select
                                    name="header_layout"
                                    className="form-select"
                                    value={
                                        form.header_layout
                                    }
                                    onChange={handleChange}
                                >
                                    <option value="default">
                                        Default
                                    </option>

                                    <option value="centered">
                                        Centered
                                    </option>

                                    <option value="logo-left">
                                        Logo Left
                                    </option>

                                    <option value="logo-center">
                                        Logo Center
                                    </option>

                                </select>

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Header Height
                                </label>

                                <input
                                    type="number"
                                    name="header_height"
                                    className="form-control"
                                    value={
                                        form.header_height
                                    }
                                    onChange={handleChange}
                                    min="40"
                                    max="200"
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <div className="form-check form-switch mt-4">

                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="header_sticky"
                                        name="header_sticky"
                                        checked={
                                            Number(
                                                form.header_sticky
                                            ) === 1
                                        }
                                        onChange={handleChange}
                                    />

                                    <label
                                        className="form-check-label"
                                        htmlFor="header_sticky"
                                    >
                                        Sticky Header
                                    </label>

                                </div>

                            </div>

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Header Background
                                </label>

                                <div className="input-group">

                                    <input
                                        type="color"
                                        className="form-control form-control-color"
                                        name="header_background"
                                        value={
                                            form.header_background
                                        }
                                        onChange={handleChange}
                                    />

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="header_background"
                                        value={
                                            form.header_background
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Header Text Color
                                </label>

                                <div className="input-group">

                                    <input
                                        type="color"
                                        className="form-control form-control-color"
                                        name="header_text_color"
                                        value={
                                            form.header_text_color
                                        }
                                        onChange={handleChange}
                                    />

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="header_text_color"
                                        value={
                                            form.header_text_color
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Header Border Color
                                </label>

                                <div className="input-group">

                                    <input
                                        type="color"
                                        className="form-control form-control-color"
                                        name="header_border_color"
                                        value={
                                            form.header_border_color
                                        }
                                        onChange={handleChange}
                                    />

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="header_border_color"
                                        value={
                                            form.header_border_color
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                        </div>

                        <ImageUploadField
                            field="header_background_image"
                            label="Header Background Image"
                            description="Recommended ratio: 16:5"
                        />

                    </div>

                </div>

                {/* =====================================================
                    NAVIGATION
                ====================================================== */}

                <div className="card shadow-sm mb-4">

                    <div className="card-header">

                        <h5 className="mb-0">
                            <i className="bi bi-list me-2"></i>
                            Navigation Settings
                        </h5>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Navigation Background
                                </label>

                                <div className="input-group">

                                    <input
                                        type="color"
                                        className="form-control form-control-color"
                                        name="nav_background"
                                        value={
                                            form.nav_background
                                        }
                                        onChange={handleChange}
                                    />

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="nav_background"
                                        value={
                                            form.nav_background
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Navigation Text
                                </label>

                                <div className="input-group">

                                    <input
                                        type="color"
                                        className="form-control form-control-color"
                                        name="nav_text_color"
                                        value={
                                            form.nav_text_color
                                        }
                                        onChange={handleChange}
                                    />

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="nav_text_color"
                                        value={
                                            form.nav_text_color
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Hover Color
                                </label>

                                <input
                                    type="color"
                                    className="form-control form-control-color w-100"
                                    name="nav_hover_color"
                                    value={
                                        form.nav_hover_color
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Active Color
                                </label>

                                <input
                                    type="color"
                                    className="form-control form-control-color w-100"
                                    name="nav_active_color"
                                    value={
                                        form.nav_active_color
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Font Size
                                </label>

                                <div className="input-group">

                                    <input
                                        type="number"
                                        name="nav_font_size"
                                        className="form-control"
                                        value={
                                            form.nav_font_size
                                        }
                                        onChange={handleChange}
                                        min="10"
                                        max="30"
                                    />

                                    <span className="input-group-text">
                                        px
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* =====================================================
                    SOCIAL MEDIA
                ====================================================== */}

                <div className="card shadow-sm mb-4">

                    <div className="card-header">

                        <h5 className="mb-0">
                            <i className="bi bi-share me-2"></i>
                            Social Media
                        </h5>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            {[
                                ['facebook_url', 'Facebook'],
                                ['instagram_url', 'Instagram'],
                                ['youtube_url', 'YouTube'],
                                ['twitter_url', 'X / Twitter'],
                                ['linkedin_url', 'LinkedIn'],
                                ['pinterest_url', 'Pinterest'],
                                ['whatsapp_url', 'WhatsApp'],
                                ['telegram_url', 'Telegram']
                            ].map(([field, label]) => (
                                <div
                                    className="col-md-6 mb-3"
                                    key={field}
                                >

                                    <label className="form-label">
                                        {label}
                                    </label>

                                    <input
                                        type="url"
                                        name={field}
                                        className="form-control"
                                        placeholder={`https://${label.toLowerCase()}.com/...`}
                                        value={
                                            form[field]
                                        }
                                        onChange={handleChange}
                                    />

                                </div>
                            ))}

                        </div>

                    </div>

                </div>

                {/* =====================================================
                    FOOTER
                ====================================================== */}

                <div className="card shadow-sm mb-4">

                    <div className="card-header">

                        <h5 className="mb-0">
                            <i className="bi bi-layout-text-sidebar-reverse me-2"></i>
                            Footer Settings
                        </h5>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6">

                                <ImageUploadField
                                    field="footer_logo"
                                    label="Footer Logo"
                                    description="Recommended ratio: 3:1"
                                />

                            </div>

                            <div className="col-md-6">

                                <ImageUploadField
                                    field="footer_background_image"
                                    label="Footer Background Image"
                                    description="Recommended ratio: 16:6"
                                />

                            </div>

                        </div>

                        <div className="row">

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Footer Background
                                </label>

                                <input
                                    type="color"
                                    className="form-control form-control-color w-100"
                                    name="footer_background"
                                    value={
                                        form.footer_background
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Footer Text Color
                                </label>

                                <input
                                    type="color"
                                    className="form-control form-control-color w-100"
                                    name="footer_text_color"
                                    value={
                                        form.footer_text_color
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Footer Border Color
                                </label>

                                <input
                                    type="color"
                                    className="form-control form-control-color w-100"
                                    name="footer_border_color"
                                    value={
                                        form.footer_border_color
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Footer About
                            </label>

                            <textarea
                                name="footer_about"
                                className="form-control"
                                rows="4"
                                value={
                                    form.footer_about
                                }
                                onChange={handleChange}
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Footer Copyright
                            </label>

                            <input
                                type="text"
                                name="footer_copyright"
                                className="form-control"
                                value={
                                    form.footer_copyright
                                }
                                onChange={handleChange}
                                placeholder="© 2026 My Website. All rights reserved."
                            />

                        </div>

                    </div>

                </div>

                {/* =====================================================
                    SEO
                ====================================================== */}

                <div className="card shadow-sm mb-4">

                    <div className="card-header">

                        <h5 className="mb-0">
                            <i className="bi bi-search me-2"></i>
                            SEO & Social Sharing
                        </h5>

                    </div>

                    <div className="card-body">

                        <div className="mb-3">

                            <label className="form-label">
                                Meta Title
                            </label>

                            <input
                                type="text"
                                name="meta_title"
                                className="form-control"
                                value={
                                    form.meta_title
                                }
                                onChange={handleChange}
                                maxLength="255"
                            />

                            <div className="form-text">
                                Recommended: 50–60 characters.
                            </div>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Meta Description
                            </label>

                            <textarea
                                name="meta_description"
                                className="form-control"
                                rows="4"
                                value={
                                    form.meta_description
                                }
                                onChange={handleChange}
                            />

                            <div className="form-text">
                                Recommended: 150–160 characters.
                            </div>

                        </div>

                        <ImageUploadField
                            field="default_og_image"
                            label="Default Open Graph Image"
                            description="Recommended size: 1200 × 630 pixels"
                        />

                    </div>

                </div>

                {/* =====================================================
                    ADVANCED
                ====================================================== */}

                <div className="card shadow-sm mb-4">

                    <div className="card-header">

                        <h5 className="mb-0">
                            <i className="bi bi-code-slash me-2"></i>
                            Advanced Settings
                        </h5>

                    </div>

                    <div className="card-body">

                        <div className="mb-4">

                            <label className="form-label">
                                Google Analytics
                            </label>

                            <textarea
                                name="google_analytics"
                                className="form-control font-monospace"
                                rows="4"
                                value={
                                    form.google_analytics
                                }
                                onChange={handleChange}
                                placeholder="G-XXXXXXXXXX"
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">
                                Custom CSS
                            </label>

                            <textarea
                                name="custom_css"
                                className="form-control font-monospace"
                                rows="10"
                                value={
                                    form.custom_css
                                }
                                onChange={handleChange}
                                placeholder="/* Custom CSS */"
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Custom JavaScript
                            </label>

                            <textarea
                                name="custom_js"
                                className="form-control font-monospace"
                                rows="10"
                                value={
                                    form.custom_js
                                }
                                onChange={handleChange}
                                placeholder="// Custom JavaScript"
                            />

                        </div>

                    </div>

                </div>

                {/* =====================================================
                    SAVE
                ====================================================== */}

                <div className="card shadow-sm mb-5">

                    <div className="card-body text-end">

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            disabled={saving}
                        >

                            {saving ? (
                                <>
                                    <span
                                        className="spinner-border spinner-border-sm me-2"
                                    ></span>

                                    Saving...
                                </>
                            ) : (
                                <>
                                    <i className="bi bi-check-lg me-2"></i>

                                    Save Theme Settings
                                </>
                            )}

                        </button>

                    </div>

                </div>

            </form>

            {/* =========================================================
                CROPPER MODAL
            ========================================================== */}

            {showCropper && cropImage && (

                <div
                    className="modal d-block"
                    style={{
                        backgroundColor:
                            'rgba(0,0,0,0.75)',
                        zIndex: 9999
                    }}
                >

                    <div className="modal-dialog modal-lg modal-dialog-centered">

                        <div className="modal-content">

                            <div className="modal-header">

                                <h5 className="modal-title">
                                    Crop{' '}
                                    {getImageLabel(
                                        cropField
                                    )}
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={
                                        closeCropper
                                    }
                                    disabled={
                                        uploading
                                    }
                                ></button>

                            </div>

                            <div className="modal-body">

                                <div
                                    style={{
                                        position:
                                            'relative',
                                        width: '100%',
                                        height: '450px',
                                        background:
                                            '#222'
                                    }}
                                >

                                    <Cropper
                                        image={cropImage}
                                        crop={crop}
                                        zoom={zoom}
                                        aspect={getAspectRatio(
                                            cropField
                                        )}
                                        onCropChange={
                                            setCrop
                                        }
                                        onZoomChange={
                                            setZoom
                                        }
                                        onCropComplete={
                                            onCropComplete
                                        }
                                        restrictPosition={
                                            true
                                        }
                                    />

                                </div>

                                <div className="mt-4">

                                    <label className="form-label">
                                        Zoom
                                    </label>

                                    <input
                                        type="range"
                                        className="form-range"
                                        min="1"
                                        max="3"
                                        step="0.1"
                                        value={zoom}
                                        onChange={(e) =>
                                            setZoom(
                                                Number(
                                                    e.target
                                                        .value
                                                )
                                            )
                                        }
                                    />

                                </div>

                                <div className="text-muted small">
                                    Drag the image to position
                                    it correctly and use the
                                    slider to zoom.
                                </div>

                            </div>

                            <div className="modal-footer">

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={
                                        closeCropper
                                    }
                                    disabled={
                                        uploading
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
                                    disabled={
                                        uploading ||
                                        !croppedAreaPixels
                                    }
                                >

                                    {uploading ? (
                                        <>
                                            <span
                                                className="spinner-border spinner-border-sm me-2"
                                            ></span>

                                            Uploading...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-cloud-upload me-2"></i>

                                            Crop & Upload
                                        </>
                                    )}

                                </button>

                            </div>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default ThemeSettings;