import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import parse from 'html-react-parser';
function PostList() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Load posts
    const fetchPosts = async () => {

        try {

            setLoading(true);
            setError('');

            const response = await api.get('/posts');

            if (response.data.success) {
                setPosts(response.data.data);
            } else {
                setError('Failed to load posts');
            }

        } catch (error) {

            console.error('Fetch posts error:', error);

            setError(
                error.response?.data?.message ||
                'Failed to load posts'
            );

        } finally {

            setLoading(false);

        }
    };

    // Delete post
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this post?'
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await api.delete(`/posts/${id}`);

            if (response.data.success) {

                // Remove deleted post from current list
                setPosts(
                    posts.filter(post => post.id !== id)
                );

            } else {

                alert(
                    response.data.message ||
                    'Failed to delete post'
                );

            }

        } catch (error) {

            console.error('Delete post error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to delete post'
            );

        }
    };

        const stripHtml = (html) => {
    if (!html) return '';

    const div = document.createElement('div');
    div.innerHTML = html;

    return div.textContent || div.innerText || '';
};

    // Load posts when component loads
    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <div>

            {/* Page Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="mb-1">
                        Posts
                    </h2>

                    <p className="text-muted mb-0">
                        Manage your blog posts
                    </p>
                </div>

                <Link
                    to="/admin/posts/create"
                    className="btn btn-primary"
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Post
                </Link>

            </div>

            {/* Error */}
            {error && (
                <div className="alert alert-danger">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    {error}
                </div>
            )}

            {/* Card */}
            <div className="card border-0 shadow-sm">

                <div className="card-body">

                    {/* Loading */}
                    {loading ? (

                        <div className="text-center py-5">

                            <div
                                className="spinner-border text-primary"
                                role="status"
                            >
                            </div>

                            <p className="mt-3 text-muted">
                                Loading posts...
                            </p>

                        </div>

                    ) : posts.length === 0 ? (

                        /* Empty */
                        <div className="text-center py-5">

                            <i
                                className="bi bi-file-text"
                                style={{ fontSize: '50px' }}
                            ></i>

                            <h5 className="mt-3">
                                No posts found
                            </h5>

                            <p className="text-muted">
                                Start by creating your first post.
                            </p>

                            <Link
                                to="/admin/posts/create"
                                className="btn btn-primary"
                            >
                                <i className="bi bi-plus-lg me-2"></i>
                                Add Post
                            </Link>

                        </div>

                    ) : (

                        /* Table */
                        <div className="table-responsive">

                            <table className="table table-hover align-middle mb-0">

                                <thead>
                                    <tr>

                                        <th width="70">
                                            #
                                        </th>

                                        <th>
                                            Title
                                        </th>

                                        <th>
                                            Slug
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        <th>
                                            Created
                                        </th>

                                        <th
                                            className="text-end"
                                            width="150"
                                        >
                                            Action
                                        </th>

                                    </tr>
                                </thead>

                                <tbody>

                                    {posts.map((post, index) => (

                                        <tr key={post.id}>

                                            <td>
                                                {index + 1}
                                            </td>

                                            <td>

                                                <strong>
                                                    {post.title}
                                                </strong>

                                                {post.excerpt && (
                                                    <div className="small text-muted mt-1">
                                                        {post.excerpt.length > 80
                                                            ? `${stripHtml(post.excerpt).substring(0, 80)}...`
                                                            : stripHtml(post.excerpt)
                                                        }
                                                    </div>
                                                )}

                                            </td>

                                            <td>
                                                <code>
                                                    {post.slug}
                                                </code>
                                            </td>

                                            <td>

                                                {post.status === 'published' ? (

                                                    <span className="badge bg-success">
                                                        Published
                                                    </span>

                                                ) : (

                                                    <span className="badge bg-secondary">
                                                        Draft
                                                    </span>

                                                )}

                                            </td>

                                            <td>
                                                {post.created_at
                                                    ? new Date(
                                                        post.created_at
                                                    ).toLocaleDateString()
                                                    : '-'
                                                }
                                            </td>

                                            <td className="text-end">

                                                <Link
                                                    to={`/admin/posts/edit/${post.id}`}
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                    title="Edit"
                                                >
                                                    <i className="bi bi-pencil"></i>
                                                </Link>

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() =>
                                                        handleDelete(post.id)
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

export default PostList;