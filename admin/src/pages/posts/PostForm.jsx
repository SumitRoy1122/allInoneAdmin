import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
function PostForm() {

    const { id } = useParams();
    const navigate = useNavigate();

    const isEdit = Boolean(id);

    const [form, setForm] = useState({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        status: 'draft'
    });

    const [loading, setLoading] = useState(false);
    const [loadingPost, setLoadingPost] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Load post for edit
    useEffect(() => {

        if (isEdit) {
            fetchPost();
        }

    }, [id]);

    const fetchPost = async () => {

        try {

            setLoadingPost(true);
            setError('');

            const response = await api.get(`/posts/${id}`);

            if (response.data.success) {

                const post = response.data.data;

                setForm({
                    title: post.title || '',
                    slug: post.slug || '',
                    excerpt: post.excerpt || '',
                    content: post.content || '',
                    status: post.status || 'draft'
                });

            } else {

                setError(
                    response.data.message ||
                    'Failed to load post'
                );

            }

        } catch (error) {

            console.error('Fetch post error:', error);

            setError(
                error.response?.data?.message ||
                'Failed to load post'
            );

        } finally {

            setLoadingPost(false);

        }
    };

    // Handle input
    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

    };

    // Generate slug from title
    const generateSlug = () => {

        const slug = form.title
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');

        setForm(prev => ({
            ...prev,
            slug
        }));

    };

    // Submit form
    const handleSubmit = async (e) => {

        e.preventDefault();

        setError('');
        setSuccess('');

        if (!form.title.trim()) {
            setError('Title is required');
            return;
        }

        if (!form.slug.trim()) {
            setError('Slug is required');
            return;
        }

        try {

            setLoading(true);

            let response;

            if (isEdit) {

                response = await api.put(
                    `/posts/${id}`,
                    form
                );

            } else {

                response = await api.post(
                    '/posts',
                    form
                );

            }

            if (response.data.success) {

                setSuccess(
                    isEdit
                        ? 'Post updated successfully'
                        : 'Post created successfully'
                );

                // Go back to list
                setTimeout(() => {
                    navigate('/admin/posts');
                }, 800);

            } else {

                setError(
                    response.data.message ||
                    'Something went wrong'
                );

            }

        } catch (error) {

            console.error('Save post error:', error);

            setError(
                error.response?.data?.message ||
                'Failed to save post'
            );

        } finally {

            setLoading(false);

        }
    };

    if (loadingPost) {

        return (
            <div className="text-center py-5">

                <div
                    className="spinner-border text-primary"
                    role="status"
                >
                </div>

                <p className="text-muted mt-3">
                    Loading post...
                </p>

            </div>
        );

    }

    return (

        <div>

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="mb-1">
                        {isEdit ? 'Edit Post' : 'Add Post'}
                    </h2>

                    <p className="text-muted mb-0">
                        {isEdit
                            ? 'Update your blog post'
                            : 'Create a new blog post'
                        }
                    </p>

                </div>

                <Link
                    to="/admin/posts"
                    className="btn btn-outline-secondary"
                >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back
                </Link>

            </div>

            {/* Error */}
            {error && (
                <div className="alert alert-danger">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    {error}
                </div>
            )}

            {/* Success */}
            {success && (
                <div className="alert alert-success">
                    <i className="bi bi-check-circle me-2"></i>
                    {success}
                </div>
            )}

            {/* Form */}
            <div className="card border-0 shadow-sm">

                <div className="card-body p-4">

                    <form onSubmit={handleSubmit}>

                        {/* Title */}
                        <div className="mb-4">

                            <label className="form-label">
                                Title <span className="text-danger">*</span>
                            </label>

                            <input
                                type="text"
                                name="title"
                                className="form-control"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Enter post title"
                                required
                            />

                        </div>

                        {/* Slug */}
                        <div className="mb-4">

                            <label className="form-label">
                                Slug <span className="text-danger">*</span>
                            </label>

                            <div className="input-group">

                                <input
                                    type="text"
                                    name="slug"
                                    className="form-control"
                                    value={form.slug}
                                    onChange={handleChange}
                                    placeholder="post-url-slug"
                                    required
                                />

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={generateSlug}
                                >
                                    Generate
                                </button>

                            </div>

                            <small className="text-muted">
                                Example: my-first-blog-post
                            </small>

                        </div>

                        {/* Status */}
                        <div className="mb-4">

                            <label className="form-label">
                                Status
                            </label>

                            <select
                                name="status"
                                className="form-select"
                                value={form.status}
                                onChange={handleChange}
                            >

                                <option value="draft">
                                    Draft
                                </option>

                                <option value="published">
                                    Published
                                </option>

                            </select>

                        </div>

                        {/* Excerpt */}
                        <div className="mb-4">

                            <label className="form-label">
                                Excerpt
                            </label>
                            <ReactQuill
                            theme="snow"
                            value={form.excerpt}
                            onChange={(value) =>
                                setForm(prev => ({
                                    ...prev,
                                    excerpt: value
                                }))
                            }
                            modules={{
                                toolbar: [
                                    [{ header: [1, 2, 3, 4, 5, 6, false] }],
                                    ['bold', 'italic', 'underline', 'strike'],
                                    [{ color: [] }, { background: [] }],
                                    [{ align: [] }],
                                    [{ list: 'ordered' }, { list: 'bullet' }],
                                    [{ indent: '-1' }, { indent: '+1' }],
                                    ['blockquote', 'code-block'],
                                    ['link', 'image'],
                                    ['clean']
                                ]
                            }}
                            formats={[
                                'header',
                                'bold',
                                'italic',
                                'underline',
                                'strike',
                                'color',
                                'background',
                                'align',
                                'list',
                                'bullet',
                                'indent',
                                'blockquote',
                                'code-block',
                                'link',
                                'image'
                            ]}
                        />

                            <small className="text-muted">
                                Short summary of the post.
                            </small>

                        </div>

                        {/* Content */}
                       <div className="mb-4 post-editor">

                        <label className="form-label">
                            Content
                        </label>

                        <ReactQuill
                            theme="snow"
                            value={form.content}
                            onChange={(value) =>
                                setForm(prev => ({
                                    ...prev,
                                    content: value
                                }))
                            }
                            modules={{
                                toolbar: [
                                    [{ header: [1, 2, 3, 4, 5, 6, false] }],
                                    ['bold', 'italic', 'underline', 'strike'],
                                    [{ color: [] }, { background: [] }],
                                    [{ align: [] }],
                                    [{ list: 'ordered' }, { list: 'bullet' }],
                                    [{ indent: '-1' }, { indent: '+1' }],
                                    ['blockquote', 'code-block'],
                                    ['link', 'image'],
                                    ['clean']
                                ]
                            }}
                            formats={[
                                'header',
                                'bold',
                                'italic',
                                'underline',
                                'strike',
                                'color',
                                'background',
                                'align',
                                'list',
                                'bullet',
                                'indent',
                                'blockquote',
                                'code-block',
                                'link',
                                'image'
                            ]}
                        />

                    </div>

                        {/* Buttons */}
                        <div className="d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-primary"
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
                                            ? 'Update Post'
                                            : 'Save Post'
                                        }
                                    </>

                                )}

                            </button>

                            <Link
                                to="/admin/posts"
                                className="btn btn-secondary"
                            >
                                Cancel
                            </Link>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default PostForm;