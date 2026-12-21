import { useEffect, useState } from 'react';
import api from '../../services/api';

function SliderList() {

    const emptyForm = {
        title: '',
        subtitle: '',
        image: '',
        button_text: '',
        button_url: '',
        status: 'active',
        sort_order: 0
    };

    const [sliders, setSliders] = useState([]);
    const [form, setForm] = useState(emptyForm);

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    // -----------------------------------------
    // FETCH SLIDERS
    // -----------------------------------------

    const fetchSliders = async () => {

        try {

            setLoading(true);

            const response = await api.get('/sliders');

            if (response.data.success) {
                setSliders(response.data.data);
            }

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                'Failed to load sliders'
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {
        fetchSliders();
    }, []);


    // -----------------------------------------
    // HANDLE INPUT
    // -----------------------------------------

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


    // -----------------------------------------
    // RESET FORM
    // -----------------------------------------

    const resetForm = () => {

        setForm(emptyForm);

        setEditingId(null);

    };


    // -----------------------------------------
    // EDIT SLIDER
    // -----------------------------------------

    const editSlider = (slider) => {

        setEditingId(slider.id);

        setForm({
            title: slider.title || '',
            subtitle: slider.subtitle || '',
            image: slider.image || '',
            button_text: slider.button_text || '',
            button_url: slider.button_url || '',
            status: slider.status || 'active',
            sort_order: slider.sort_order || 0
        });

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    };


    // -----------------------------------------
    // SAVE SLIDER
    // -----------------------------------------

    const handleSubmit = async (e) => {

        e.preventDefault();


        if (!form.image.trim()) {

            alert('Slider image is required');

            return;

        }


        setSaving(true);


        try {

            let response;


            if (editingId) {

                response = await api.put(
                    `/sliders/${editingId}`,
                    form
                );

            } else {

                response = await api.post(
                    '/sliders',
                    form
                );

            }


            if (response.data.success) {

                alert(
                    editingId
                        ? 'Slider updated successfully'
                        : 'Slider created successfully'
                );


                resetForm();

                fetchSliders();

            }

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                'Failed to save slider'
            );

        } finally {

            setSaving(false);

        }

    };


    // -----------------------------------------
    // DELETE SLIDER
    // -----------------------------------------

    const deleteSlider = async (id) => {

        if (
            !window.confirm(
                'Are you sure you want to delete this slider?'
            )
        ) {
            return;
        }


        try {

            const response = await api.delete(
                `/sliders/${id}`
            );


            if (response.data.success) {

                alert('Slider deleted successfully');

                fetchSliders();

            }

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                'Failed to delete slider'
            );

        }

    };


    // -----------------------------------------
    // TOGGLE STATUS
    // -----------------------------------------

    const toggleStatus = async (slider) => {

        try {

            const newStatus =
                slider.status === 'active'
                    ? 'inactive'
                    : 'active';


            const response = await api.put(
                `/sliders/${slider.id}`,
                {
                    ...slider,
                    status: newStatus
                }
            );


            if (response.data.success) {

                fetchSliders();

            }

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                'Failed to update slider status'
            );

        }

    };


    return (

        <div>

            {/* -------------------------------- */}
            {/* PAGE HEADER */}
            {/* -------------------------------- */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="mb-1">
                        Slider
                    </h2>

                    <p className="text-muted mb-0">
                        Manage homepage sliders and banners
                    </p>

                </div>

            </div>


            {/* -------------------------------- */}
            {/* SLIDER FORM */}
            {/* -------------------------------- */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center mb-4">

                        <h5 className="mb-0">

                            {editingId
                                ? 'Edit Slider'
                                : 'Add Slider'
                            }

                        </h5>


                        {editingId && (

                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-sm"
                                onClick={resetForm}
                            >
                                <i className="bi bi-x-lg me-1"></i>
                                Cancel
                            </button>

                        )}

                    </div>


                    <form onSubmit={handleSubmit}>

                        <div className="row">


                            {/* IMAGE */}

                            <div className="col-lg-4">

                                <div className="mb-3">

                                    <label className="form-label">
                                        Slider Image *
                                    </label>

                                    <input
                                        type="text"
                                        name="image"
                                        className="form-control"
                                        value={form.image}
                                        onChange={handleChange}
                                        placeholder="https://example.com/slider.jpg"
                                    />

                                </div>


                                {form.image && (

                                    <div className="border rounded p-2 mb-3">

                                        <img
                                            src={form.image}
                                            alt="Slider Preview"
                                            className="img-fluid rounded"
                                            style={{
                                                width: '100%',
                                                height: '180px',
                                                objectFit: 'cover'
                                            }}
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                            }}
                                        />

                                    </div>

                                )}

                            </div>


                            {/* CONTENT */}

                            <div className="col-lg-8">

                                <div className="row">


                                    {/* TITLE */}

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">
                                            Title
                                        </label>

                                        <input
                                            type="text"
                                            name="title"
                                            className="form-control"
                                            value={form.title}
                                            onChange={handleChange}
                                            placeholder="Slider title"
                                        />

                                    </div>


                                    {/* SORT ORDER */}

                                    <div className="col-md-3 mb-3">

                                        <label className="form-label">
                                            Sort Order
                                        </label>

                                        <input
                                            type="number"
                                            name="sort_order"
                                            className="form-control"
                                            value={form.sort_order}
                                            onChange={handleChange}
                                            min="0"
                                        />

                                    </div>


                                    {/* STATUS */}

                                    <div className="col-md-3 mb-3">

                                        <label className="form-label">
                                            Status
                                        </label>

                                        <select
                                            name="status"
                                            className="form-select"
                                            value={form.status}
                                            onChange={handleChange}
                                        >

                                            <option value="active">
                                                Active
                                            </option>

                                            <option value="inactive">
                                                Inactive
                                            </option>

                                        </select>

                                    </div>


                                    {/* SUBTITLE */}

                                    <div className="col-12 mb-3">

                                        <label className="form-label">
                                            Subtitle
                                        </label>

                                        <textarea
                                            name="subtitle"
                                            className="form-control"
                                            rows="3"
                                            value={form.subtitle}
                                            onChange={handleChange}
                                            placeholder="Slider description"
                                        />

                                    </div>


                                    {/* BUTTON TEXT */}

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">
                                            Button Text
                                        </label>

                                        <input
                                            type="text"
                                            name="button_text"
                                            className="form-control"
                                            value={form.button_text}
                                            onChange={handleChange}
                                            placeholder="Shop Now"
                                        />

                                    </div>


                                    {/* BUTTON URL */}

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">
                                            Button URL
                                        </label>

                                        <input
                                            type="text"
                                            name="button_url"
                                            className="form-control"
                                            value={form.button_url}
                                            onChange={handleChange}
                                            placeholder="/products"
                                        />

                                    </div>

                                </div>


                                {/* SAVE */}

                                <div className="d-flex gap-2">

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={saving}
                                    >

                                        <i className="bi bi-check-lg me-2"></i>

                                        {saving
                                            ? 'Saving...'
                                            : editingId
                                                ? 'Update Slider'
                                                : 'Add Slider'
                                        }

                                    </button>


                                    {editingId && (

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={resetForm}
                                        >
                                            Cancel
                                        </button>

                                    )}

                                </div>

                            </div>

                        </div>

                    </form>

                </div>

            </div>


            {/* -------------------------------- */}
            {/* SLIDER LIST */}
            {/* -------------------------------- */}

            <div className="card border-0 shadow-sm">

                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center mb-3">

                        <h5 className="mb-0">
                            Slider List
                        </h5>

                        <span className="badge bg-secondary">
                            {sliders.length} Sliders
                        </span>

                    </div>


                    {loading ? (

                        <div className="text-center py-5">

                            <div
                                className="spinner-border text-primary"
                                role="status"
                            >
                            </div>

                            <div className="mt-2 text-muted">
                                Loading sliders...
                            </div>

                        </div>

                    ) : sliders.length === 0 ? (

                        <div className="text-center py-5">

                            <i className="bi bi-images fs-1 text-muted"></i>

                            <h5 className="mt-3">
                                No sliders found
                            </h5>

                            <p className="text-muted">
                                Add your first homepage slider above.
                            </p>

                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead>

                                    <tr>

                                        <th width="70">
                                            #
                                        </th>

                                        <th width="180">
                                            Image
                                        </th>

                                        <th>
                                            Slider
                                        </th>

                                        <th>
                                            Button
                                        </th>

                                        <th>
                                            Order
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        <th width="150">
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {sliders.map((slider) => (

                                        <tr key={slider.id}>

                                            <td>
                                                {slider.id}
                                            </td>


                                            <td>

                                                {slider.image ? (

                                                    <img
                                                        src={slider.image}
                                                        alt={slider.title || 'Slider'}
                                                        style={{
                                                            width: '160px',
                                                            height: '80px',
                                                            objectFit: 'cover'
                                                        }}
                                                        className="rounded border"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none';
                                                        }}
                                                    />

                                                ) : (

                                                    <div
                                                        className="bg-light rounded d-flex align-items-center justify-content-center"
                                                        style={{
                                                            width: '160px',
                                                            height: '80px'
                                                        }}
                                                    >
                                                        <i className="bi bi-image text-muted fs-3"></i>
                                                    </div>

                                                )}

                                            </td>


                                            <td>

                                                <strong>
                                                    {slider.title || 'Untitled Slider'}
                                                </strong>


                                                {slider.subtitle && (

                                                    <div className="text-muted small mt-1">

                                                        {slider.subtitle.length > 100
                                                            ? slider.subtitle.substring(0, 100) + '...'
                                                            : slider.subtitle
                                                        }

                                                    </div>

                                                )}

                                            </td>


                                            <td>

                                                {slider.button_text ? (

                                                    <div>

                                                        <span className="badge bg-light text-dark border">
                                                            {slider.button_text}
                                                        </span>

                                                        {slider.button_url && (

                                                            <div className="small text-muted mt-1">

                                                                {slider.button_url}

                                                            </div>

                                                        )}

                                                    </div>

                                                ) : (

                                                    '-'

                                                )}

                                            </td>


                                            <td>

                                                <span className="badge bg-light text-dark border">
                                                    {slider.sort_order}
                                                </span>

                                            </td>


                                            <td>

                                                <button
                                                    type="button"
                                                    className={
                                                        slider.status === 'active'
                                                            ? 'btn btn-sm btn-success'
                                                            : 'btn btn-sm btn-secondary'
                                                    }
                                                    onClick={() =>
                                                        toggleStatus(slider)
                                                    }
                                                >

                                                    {slider.status === 'active'
                                                        ? 'Active'
                                                        : 'Inactive'
                                                    }

                                                </button>

                                            </td>


                                            <td>

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                    onClick={() =>
                                                        editSlider(slider)
                                                    }
                                                    title="Edit"
                                                >

                                                    <i className="bi bi-pencil"></i>

                                                </button>


                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() =>
                                                        deleteSlider(slider.id)
                                                    }
                                                    title="Delete"
                                                >

                                                    <i className="bi bi-trash"></i>

                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

}

export default SliderList;

