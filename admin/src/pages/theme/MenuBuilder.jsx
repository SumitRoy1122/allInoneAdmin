import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';

const MenuBuilder = () => {
    const { id: menuId } = useParams();
    const navigate = useNavigate();

    // =========================================================
    // MENU DATA
    // =========================================================

    const [menu, setMenu] = useState(null);
    const [menuItems, setMenuItems] = useState([]);

    const [pages, setPages] = useState([]);
    const [posts, setPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);

    // =========================================================
    // FORM
    // =========================================================

    const [itemType, setItemType] = useState('page');
    const [selectedItemId, setSelectedItemId] = useState('');

    const [customText, setCustomText] = useState('');
    const [customUrl, setCustomUrl] = useState('');

    const [parentId, setParentId] = useState('');

    const [editingItemId, setEditingItemId] = useState(null);

    // =========================================================
    // UI
    // =========================================================

    const [loading, setLoading] = useState(true);
    const [loadingContent, setLoadingContent] = useState(true);
    const [saving, setSaving] = useState(false);

    const [draggedItemId, setDraggedItemId] = useState(null);

    const [dropTargetId, setDropTargetId] = useState(null);

    const [dropPosition, setDropPosition] = useState(null);

    // =========================================================
    // LOAD
    // =========================================================

    useEffect(() => {
        if (!menuId) {
            return;
        }

        loadMenu();
        loadContent();
    }, [menuId]);

    // =========================================================
    // LOAD MENU
    // =========================================================

    const loadMenu = async () => {
        try {
            setLoading(true);

            const response = await api.get(`/menus/${menuId}`);

            console.log('MENU RESPONSE:', response.data);

            const data = response.data || {};

            const loadedMenu =
                data.menu ||
                data.data?.menu ||
                data.data ||
                null;

            const loadedItems =
                data.items ||
                data.menuItems ||
                data.data?.items ||
                data.data?.menuItems ||
                [];

            setMenu(loadedMenu);

            setMenuItems(
                normalizeItems(loadedItems)
            );

        } catch (error) {
            console.error('Load Menu Error:', error);
            console.error(
                'Server:',
                error.response?.data
            );

            alert(
                error.response?.data?.message ||
                'Failed to load menu.'
            );

        } finally {
            setLoading(false);
        }
    };

    // =========================================================
    // LOAD CONTENT
    // =========================================================

    const loadContent = async () => {
        try {
            setLoadingContent(true);

            const [
                pagesResponse,
                postsResponse,
                categoriesResponse,
                productsResponse
            ] = await Promise.all([
                api.get('/pages'),
                api.get('/posts'),
                api.get('/categories'),
                api.get('/products', {
                    params: {
                        page: 1,
                        limit: 1000
                    }
                })
            ]);

            setPages(
                extractList(
                    pagesResponse.data,
                    ['pages', 'data', 'items']
                )
            );

            setPosts(
                extractList(
                    postsResponse.data,
                    ['posts', 'data', 'items']
                )
            );

            setCategories(
                extractList(
                    categoriesResponse.data,
                    ['categories', 'data', 'items']
                )
            );

            setProducts(
                extractList(
                    productsResponse.data,
                    ['products', 'data', 'items']
                )
            );

        } catch (error) {
            console.error(
                'Load Content Error:',
                error
            );
        } finally {
            setLoadingContent(false);
        }
    };

    // =========================================================
    // EXTRACT LIST
    // =========================================================

    const extractList = (
        responseData,
        keys = []
    ) => {
        if (Array.isArray(responseData)) {
            return responseData;
        }

        if (!responseData) {
            return [];
        }

        for (const key of keys) {
            if (
                Array.isArray(
                    responseData[key]
                )
            ) {
                return responseData[key];
            }
        }

        if (
            responseData.data &&
            Array.isArray(responseData.data)
        ) {
            return responseData.data;
        }

        if (
            responseData.data &&
            typeof responseData.data === 'object'
        ) {
            for (const key of keys) {
                if (
                    Array.isArray(
                        responseData.data[key]
                    )
                ) {
                    return responseData.data[key];
                }
            }
        }

        return [];
    };

    // =========================================================
    // NORMALIZE ITEMS
    // =========================================================

    const normalizeItems = (items) => {
        if (!Array.isArray(items)) {
            return [];
        }

        return items
            .map((item, index) => ({
                ...item,

                id:
                    item.id ||
                    item.item_id,

                title:
                    item.title ||
                    item.label ||
                    item.name ||
                    'Untitled',

                type:
                    item.type ||
                    item.item_type ||
                    'custom',

                item_type:
                    item.item_type ||
                    item.type ||
                    'custom',

                item_id:
                    item.item_id ||
                    null,

                url:
                    item.url ||
                    item.link ||
                    item.custom_url ||
                    '#',

                parent_id:
                    item.parent_id ||
                    null,

                sort_order:
                    Number(
                        item.sort_order ??
                        item.order ??
                        index
                    )
            }))
            .sort(
                (a, b) =>
                    Number(a.sort_order || 0) -
                    Number(b.sort_order || 0)
            );
    };

    // =========================================================
    // CONTENT HELPERS
    // =========================================================

    const getContentList = () => {
        switch (itemType) {
            case 'page':
                return pages;

            case 'post':
                return posts;

            case 'category':
                return categories;

            case 'product':
                return products;

            default:
                return [];
        }
    };

    const getContentId = (item) => {
        return (
            item.id ||
            item.page_id ||
            item.post_id ||
            item.category_id ||
            item.product_id
        );
    };

    const getContentTitle = (item) => {
        return (
            item.title ||
            item.name ||
            item.label ||
            item.category_name ||
            'Untitled'
        );
    };

    const getContentSlug = (item) => {
        return item.slug || '';
    };

    // =========================================================
    // GENERATE URL
    // =========================================================

    const generateUrl = (
        type,
        item
    ) => {
        if (!item) {
            return '#';
        }

        const slug =
            getContentSlug(item);

        switch (type) {
            case 'page':
                return slug
                    ? `/page/${slug}`
                    : '#';

            case 'post':
                return slug
                    ? `/post/${slug}`
                    : '#';

            case 'category':
                return slug
                    ? `/category/${slug}`
                    : '#';

            case 'product':
                return slug
                    ? `/product/${slug}`
                    : '#';

            default:
                return '#';
        }
    };

    // =========================================================
    // TYPE CHANGE
    // =========================================================

    const handleTypeChange = (
        event
    ) => {
        const type =
            event.target.value;

        setItemType(type);

        setSelectedItemId('');

        setCustomText('');

        setCustomUrl('');
    };

    // =========================================================
    // ADD / UPDATE ITEM
    // =========================================================

    const handleAddItem = async (
        event
    ) => {
        event.preventDefault();

        let title = '';
        let url = '';
        let contentId = null;

        // -----------------------------------------------------
        // CUSTOM
        // -----------------------------------------------------

        if (itemType === 'custom') {
            title =
                customText.trim();

            url =
                customUrl.trim();

            if (!title) {
                alert(
                    'Please enter link text.'
                );
                return;
            }

            if (!url) {
                alert(
                    'Please enter custom URL.'
                );
                return;
            }
        }

        // -----------------------------------------------------
        // CONTENT
        // -----------------------------------------------------

        else {
            if (!selectedItemId) {
                alert(
                    `Please select a ${itemType}.`
                );
                return;
            }

            const list =
                getContentList();

            const selected =
                list.find(
                    (item) =>
                        String(
                            getContentId(item)
                        ) ===
                        String(
                            selectedItemId
                        )
                );

            if (!selected) {
                alert(
                    'Selected item was not found.'
                );
                return;
            }

            contentId =
                getContentId(selected);

            title =
                getContentTitle(selected);

            url =
                generateUrl(
                    itemType,
                    selected
                );
        }

        try {
            setSaving(true);

            // =================================================
            // UPDATE
            // =================================================

            if (editingItemId) {
                await api.put(
                    `/menus/items/${editingItemId}`,
                    {
                        menu_id:
                            Number(menuId),

                        title,

                        type:
                            itemType,

                        item_type:
                            itemType,

                        item_id:
                            contentId,

                        url,

                        custom_url:
                            itemType === 'custom'
                                ? url
                                : null,

                        parent_id:
                            parentId === ''
                                ? null
                                : Number(
                                    parentId
                                )
                    }
                );

            }

            // =================================================
            // CREATE
            // =================================================

            else {
                await api.post(
                    `/menus/${menuId}/items`,
                    {
                        menu_id:
                            Number(menuId),

                        title,

                        type:
                            itemType,

                        item_type:
                            itemType,

                        item_id:
                            contentId,

                        url,

                        custom_url:
                            itemType === 'custom'
                                ? url
                                : null,

                        parent_id:
                            parentId === ''
                                ? null
                                : Number(
                                    parentId
                                ),

                        sort_order:
                            menuItems.length
                    }
                );
            }

            resetForm();

            await loadMenu();

        } catch (error) {
            console.error(
                'Save Menu Item Error:',
                error
            );

            alert(
                error.response?.data?.message ||
                'Failed to save menu item.'
            );

        } finally {
            setSaving(false);
        }
    };

    // =========================================================
    // RESET FORM
    // =========================================================

    const resetForm = () => {
        setItemType('page');

        setSelectedItemId('');

        setCustomText('');

        setCustomUrl('');

        setParentId('');

        setEditingItemId(null);
    };

    // =========================================================
    // EDIT ITEM
    // =========================================================

    const handleEditItem = (
        item
    ) => {
        setEditingItemId(
            item.id
        );

        const type =
            item.item_type ||
            item.type ||
            'custom';

        setItemType(type);

        setParentId(
            item.parent_id
                ? String(
                    item.parent_id
                )
                : ''
        );

        if (
            type === 'custom'
        ) {
            setCustomText(
                item.title || ''
            );

            setCustomUrl(
                item.custom_url ||
                item.url ||
                ''
            );

            setSelectedItemId('');

        } else {
            setSelectedItemId(
                item.item_id
                    ? String(
                        item.item_id
                    )
                    : ''
            );

            setCustomText('');

            setCustomUrl('');
        }

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // =========================================================
    // DELETE
    // =========================================================

    const handleDeleteItem = async (
        itemId
    ) => {
        if (!itemId) {
            return;
        }

        if (
            !window.confirm(
                'Are you sure you want to delete this menu item?'
            )
        ) {
            return;
        }

        try {
            setSaving(true);

            await api.delete(
                `/menus/items/${itemId}`
            );

            await loadMenu();

        } catch (error) {
            console.error(
                'Delete Menu Item Error:',
                error
            );

            alert(
                error.response?.data?.message ||
                'Failed to delete menu item.'
            );

        } finally {
            setSaving(false);
        }
    };

    // =========================================================
    // DRAG START
    // =========================================================

    const handleDragStart = (
        event,
        itemId
    ) => {
        setDraggedItemId(
            itemId
        );

        event.dataTransfer.effectAllowed =
            'move';

        event.dataTransfer.setData(
            'text/plain',
            String(itemId)
        );
    };

    // =========================================================
    // DRAG OVER ITEM
    //
    // We calculate whether the mouse is:
    //
    // TOP    = reorder before item
    // MIDDLE = make submenu
    // BOTTOM = reorder after item
    // =========================================================

    const handleDragOver = (
        event,
        targetItemId
    ) => {
        event.preventDefault();

        if (!draggedItemId) {
            return;
        }

        if (
            String(
                draggedItemId
            ) ===
            String(
                targetItemId
            )
        ) {
            return;
        }

        const rect =
            event.currentTarget.getBoundingClientRect();

        const y =
            event.clientY -
            rect.top;

        const height =
            rect.height;

        let position =
            'inside';

        if (
            y <
            height * 0.25
        ) {
            position =
                'before';

        } else if (
            y >
            height * 0.75
        ) {
            position =
                'after';

        } else {
            position =
                'inside';
        }

        setDropTargetId(
            targetItemId
        );

        setDropPosition(
            position
        );

        event.dataTransfer.dropEffect =
            'move';
    };

    // =========================================================
    // DROP
    // =========================================================

    const handleDrop = (
        event,
        targetItemId
    ) => {
        event.preventDefault();

        const sourceItemId =
            draggedItemId ||
            event.dataTransfer.getData(
                'text/plain'
            );

        if (!sourceItemId) {
            return;
        }

        if (
            String(
                sourceItemId
            ) ===
            String(
                targetItemId
            )
        ) {
            clearDragState();
            return;
        }

        const source =
            menuItems.find(
                (item) =>
                    String(item.id) ===
                    String(sourceItemId)
            );

        const target =
            menuItems.find(
                (item) =>
                    String(item.id) ===
                    String(targetItemId)
            );

        if (
            !source ||
            !target
        ) {
            clearDragState();
            return;
        }

        // -----------------------------------------------------
        // PREVENT CIRCULAR NESTING
        // -----------------------------------------------------

        if (
            isDescendant(
                target.id,
                source.id
            )
        ) {
            alert(
                'You cannot move a parent item inside its own child.'
            );

            clearDragState();
            return;
        }

        let updatedItems = [
            ...menuItems
        ];

        // -----------------------------------------------------
        // REMOVE SOURCE
        // -----------------------------------------------------

        updatedItems =
            updatedItems.filter(
                (item) =>
                    String(item.id) !==
                    String(sourceItemId)
            );

        // -----------------------------------------------------
        // INSIDE
        // -----------------------------------------------------

        if (
            dropPosition ===
            'inside'
        ) {
            source.parent_id =
                target.id;

            const targetIndex =
                updatedItems.findIndex(
                    (item) =>
                        String(
                            item.id
                        ) ===
                        String(
                            target.id
                        )
                );

            updatedItems.splice(
                targetIndex + 1,
                0,
                source
            );
        }

        // -----------------------------------------------------
        // BEFORE
        // -----------------------------------------------------

        else if (
            dropPosition ===
            'before'
        ) {
            source.parent_id =
                target.parent_id ||
                null;

            const targetIndex =
                updatedItems.findIndex(
                    (item) =>
                        String(
                            item.id
                        ) ===
                        String(
                            target.id
                        )
                );

            updatedItems.splice(
                targetIndex,
                0,
                source
            );
        }

        // -----------------------------------------------------
        // AFTER
        // -----------------------------------------------------

        else if (
            dropPosition ===
            'after'
        ) {
            source.parent_id =
                target.parent_id ||
                null;

            const targetIndex =
                updatedItems.findIndex(
                    (item) =>
                        String(
                            item.id
                        ) ===
                        String(
                            target.id
                        )
                );

            updatedItems.splice(
                targetIndex + 1,
                0,
                source
            );
        }

        // -----------------------------------------------------
        // REBUILD SORT ORDER
        // -----------------------------------------------------

        updatedItems =
            rebuildSortOrder(
                updatedItems
            );

        setMenuItems(
            updatedItems
        );

        clearDragState();
    };

    // =========================================================
    // DROP TO ROOT
    // =========================================================

    const handleDropToRoot = (
        event
    ) => {
        event.preventDefault();

        const sourceItemId =
            draggedItemId ||
            event.dataTransfer.getData(
                'text/plain'
            );

        if (!sourceItemId) {
            return;
        }

        const source =
            menuItems.find(
                (item) =>
                    String(item.id) ===
                    String(sourceItemId)
            );

        if (!source) {
            return;
        }

        const updatedItems =
            menuItems.map(
                (item) => {
                    if (
                        String(
                            item.id
                        ) ===
                        String(
                            sourceItemId
                        )
                    ) {
                        return {
                            ...item,
                            parent_id:
                                null
                        };
                    }

                    return item;
                }
            );

        setMenuItems(
            rebuildSortOrder(
                updatedItems
            )
        );

        clearDragState();
    };

    // =========================================================
    // REBUILD SORT ORDER
    // =========================================================

    const rebuildSortOrder = (
        items
    ) => {
        const result = [];

        let order = 0;

        const addItems = (
            parentId
        ) => {
            const children =
                items
                    .filter(
                        (item) => {
                            if (
                                parentId ===
                                null
                            ) {
                                return (
                                    !item.parent_id ||
                                    Number(
                                        item.parent_id
                                    ) === 0
                                );
                            }

                            return (
                                String(
                                    item.parent_id
                                ) ===
                                String(
                                    parentId
                                )
                            );
                        }
                    );

            children.forEach(
                (item) => {
                    result.push({
                        ...item,
                        sort_order:
                            order++
                    });

                    addItems(
                        item.id
                    );
                }
            );
        };

        addItems(null);

        // Handle orphaned items
        items.forEach(
            (item) => {
                const exists =
                    result.some(
                        (x) =>
                            String(
                                x.id
                            ) ===
                            String(
                                item.id
                            )
                    );

                if (!exists) {
                    result.push({
                        ...item,
                        parent_id:
                            null,
                        sort_order:
                            order++
                    });
                }
            }
        );

        return result;
    };

    // =========================================================
    // DRAG END
    // =========================================================

    const handleDragEnd = () => {
        clearDragState();
    };

    const clearDragState = () => {
        setDraggedItemId(null);
        setDropTargetId(null);
        setDropPosition(null);
    };

    // =========================================================
    // CHECK DESCENDANT
    // =========================================================

    const isDescendant = (
        possibleChildId,
        parentIdToCheck
    ) => {
        const children =
            menuItems.filter(
                (item) =>
                    String(
                        item.parent_id
                    ) ===
                    String(
                        parentIdToCheck
                    )
            );

        for (
            const child of children
        ) {
            if (
                String(
                    child.id
                ) ===
                String(
                    possibleChildId
                )
            ) {
                return true;
            }

            if (
                isDescendant(
                    possibleChildId,
                    child.id
                )
            ) {
                return true;
            }
        }

        return false;
    };

    // =========================================================
    // SAVE STRUCTURE
    // =========================================================

    const handleSaveStructure =
        async () => {
            try {
                setSaving(true);

                const items =
                    menuItems.map(
                        (
                            item,
                            index
                        ) => ({
                            id:
                                item.id,

                            menu_id:
                                Number(
                                    menuId
                                ),

                            parent_id:
                                item.parent_id ||
                                null,

                            sort_order:
                                index
                        })
                    );

                console.log(
                    'SAVING MENU:',
                    items
                );

                await api.put(
                    `/menus/${menuId}/items/reorder`,
                    {
                        items
                    }
                );

                alert(
                    'Menu structure saved successfully.'
                );

                await loadMenu();

            } catch (error) {
                console.error(
                    'Save Menu Error:',
                    error
                );

                console.error(
                    'Server:',
                    error.response?.data
                );

                alert(
                    error.response?.data?.message ||
                    'Failed to save menu structure.'
                );

            } finally {
                setSaving(false);
            }
        };

    // =========================================================
    // ROOT ITEMS
    // =========================================================

    const rootItems =
        useMemo(() => {
            return menuItems
                .filter(
                    (item) =>
                        !item.parent_id ||
                        Number(
                            item.parent_id
                        ) === 0
                )
                .sort(
                    (a, b) =>
                        Number(
                            a.sort_order ||
                            0
                        ) -
                        Number(
                            b.sort_order ||
                            0
                        )
                );
        }, [menuItems]);

    // =========================================================
    // CHILDREN
    // =========================================================

    const getChildren = (
        parentId
    ) => {
        return menuItems
            .filter(
                (item) =>
                    String(
                        item.parent_id
                    ) ===
                    String(
                        parentId
                    )
            )
            .sort(
                (a, b) =>
                    Number(
                        a.sort_order ||
                        0
                    ) -
                    Number(
                        b.sort_order ||
                        0
                    )
            );
    };

    // =========================================================
    // TYPE LABEL
    // =========================================================

    const getItemTypeLabel = (
        type
    ) => {
        switch (type) {
            case 'page':
                return 'Page';

            case 'post':
                return 'Post';

            case 'category':
                return 'Category';

            case 'product':
                return 'Product';

            case 'custom':
                return 'Custom Link';

            default:
                return 'Menu Item';
        }
    };

    // =========================================================
    // RENDER ITEM
    // =========================================================

    const renderMenuItem = (
        item,
        level = 0
    ) => {
        const children =
            getChildren(
                item.id
            );

        const isDragging =
            String(
                draggedItemId
            ) ===
            String(
                item.id
            );

        const isTarget =
            String(
                dropTargetId
            ) ===
            String(
                item.id
            );

        return (
            <React.Fragment
                key={item.id}
            >

                {/* BEFORE DROP LINE */}
                {isTarget &&
                    dropPosition ===
                        'before' && (
                        <div
                            className="drop-line"
                            style={{
                                marginLeft:
                                    `${level * 35}px`
                            }}
                        >
                            Drop here
                        </div>
                    )}

                <div
                    draggable
                    onDragStart={(
                        event
                    ) =>
                        handleDragStart(
                            event,
                            item.id
                        )
                    }
                    onDragOver={(
                        event
                    ) =>
                        handleDragOver(
                            event,
                            item.id
                        )
                    }
                    onDrop={(
                        event
                    ) =>
                        handleDrop(
                            event,
                            item.id
                        )
                    }
                    onDragEnd={
                        handleDragEnd
                    }

                    className={`
                        menu-item
                        ${
                            isDragging
                                ? 'is-dragging'
                                : ''
                        }
                        ${
                            isTarget &&
                            dropPosition ===
                                'inside'
                                ? 'drop-inside'
                                : ''
                        }
                    `}

                    style={{
                        marginLeft:
                            `${level * 35}px`
                    }}
                >

                    <div className="d-flex align-items-center">

                        {/* DRAG HANDLE */}

                        <div
                            className="drag-handle me-3"
                            title="Drag item"
                        >
                            <i className="bi bi-grip-vertical"></i>
                        </div>

                        {/* MENU ITEM */}

                        <div className="flex-grow-1">

                            <div className="d-flex align-items-center gap-2">

                                <strong>
                                    {item.title}
                                </strong>

                                {level >
                                    0 && (
                                    <span className="badge bg-secondary">
                                        Submenu
                                    </span>
                                )}

                            </div>

                            <div className="small text-muted">

                                {getItemTypeLabel(
                                    item.type ||
                                        item.item_type
                                )}

                                {' · '}

                                {item.url ||
                                    '#'}

                            </div>

                        </div>

                        {/* ACTIONS */}

                        <button
                            type="button"
                            className="btn btn-sm btn-outline-primary me-2"
                            onClick={() =>
                                handleEditItem(
                                    item
                                )
                            }
                        >
                            <i className="bi bi-pencil"></i>
                        </button>

                        <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() =>
                                handleDeleteItem(
                                    item.id
                                )
                            }
                        >
                            <i className="bi bi-trash"></i>
                        </button>

                    </div>

                    {/* CHILDREN */}

                    {children.length >
                        0 && (
                        <div className="children-container mt-2">

                            {children.map(
                                (
                                    child
                                ) =>
                                    renderMenuItem(
                                        child,
                                        level +
                                            1
                                    )
                            )}

                        </div>
                    )}

                </div>

                {/* AFTER DROP LINE */}

                {isTarget &&
                    dropPosition ===
                        'after' && (
                        <div
                            className="drop-line"
                            style={{
                                marginLeft:
                                    `${level * 35}px`
                            }}
                        >
                            Drop here
                        </div>
                    )}

            </React.Fragment>
        );
    };

    // =========================================================
    // LOADING
    // =========================================================

    if (loading) {
        return (
            <div className="container-fluid">

                <div className="text-center py-5">

                    <div
                        className="spinner-border text-primary"
                    ></div>

                    <div className="mt-3">
                        Loading menu...
                    </div>

                </div>

            </div>
        );
    }

    // =========================================================
    // PAGE
    // =========================================================

    return (
        <div className="container-fluid">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="mb-1">
                        Manage Menu Items
                    </h2>

                    <div className="text-muted">
                        Menu:{' '}

                        <strong>
                            {menu?.name ||
                                menu?.title ||
                                `Menu #${menuId}`}
                        </strong>
                    </div>

                </div>

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                        navigate(
                            '/admin/theme/menus'
                        )
                    }
                >
                    <i className="bi bi-arrow-left me-1"></i>
                    Back to Menus
                </button>

            </div>

            {/* =================================================
                TWO COLUMNS
            ================================================= */}

            <div className="row">

                {/* =================================================
                    LEFT
                ================================================= */}

                <div className="col-lg-5">

                    <div className="card mb-4">

                        <div className="card-header">
                            <strong>
                                Add Menu Item
                            </strong>
                        </div>

                        <div className="card-body">

                            {/* TYPE */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Item Type
                                </label>

                                <select
                                    className="form-select"
                                    value={
                                        itemType
                                    }
                                    onChange={
                                        handleTypeChange
                                    }
                                >

                                    <option value="page">
                                        Page
                                    </option>

                                    <option value="post">
                                        Post
                                    </option>

                                    <option value="category">
                                        Category
                                    </option>

                                    <option value="product">
                                        Product
                                    </option>

                                    <option value="custom">
                                        Custom Link
                                    </option>

                                </select>

                            </div>

                            {/* PAGE */}

                            {itemType ===
                                'page' && (
                                <div className="mb-3">

                                    <label className="form-label">
                                        Select Page
                                    </label>

                                    <select
                                        className="form-select"
                                        value={
                                            selectedItemId
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setSelectedItemId(
                                                event
                                                    .target
                                                    .value
                                            )
                                        }
                                    >

                                        <option value="">
                                            -- Select Page --
                                        </option>

                                        {pages.map(
                                            (
                                                page
                                            ) => (
                                                <option
                                                    key={getContentId(
                                                        page
                                                    )}
                                                    value={getContentId(
                                                        page
                                                    )}
                                                >
                                                    {getContentTitle(
                                                        page
                                                    )}
                                                </option>
                                            )
                                        )}

                                    </select>

                                </div>
                            )}

                            {/* POST */}

                            {itemType ===
                                'post' && (
                                <div className="mb-3">

                                    <label className="form-label">
                                        Select Post
                                    </label>

                                    <select
                                        className="form-select"
                                        value={
                                            selectedItemId
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setSelectedItemId(
                                                event
                                                    .target
                                                    .value
                                            )
                                        }
                                    >

                                        <option value="">
                                            -- Select Post --
                                        </option>

                                        {posts.map(
                                            (
                                                post
                                            ) => (
                                                <option
                                                    key={getContentId(
                                                        post
                                                    )}
                                                    value={getContentId(
                                                        post
                                                    )}
                                                >
                                                    {getContentTitle(
                                                        post
                                                    )}
                                                </option>
                                            )
                                        )}

                                    </select>

                                </div>
                            )}

                            {/* CATEGORY */}

                            {itemType ===
                                'category' && (
                                <div className="mb-3">

                                    <label className="form-label">
                                        Select Category
                                    </label>

                                    <select
                                        className="form-select"
                                        value={
                                            selectedItemId
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setSelectedItemId(
                                                event
                                                    .target
                                                    .value
                                            )
                                        }
                                    >

                                        <option value="">
                                            -- Select Category --
                                        </option>

                                        {categories.map(
                                            (
                                                category
                                            ) => (
                                                <option
                                                    key={getContentId(
                                                        category
                                                    )}
                                                    value={getContentId(
                                                        category
                                                    )}
                                                >
                                                    {getContentTitle(
                                                        category
                                                    )}
                                                </option>
                                            )
                                        )}

                                    </select>

                                </div>
                            )}

                            {/* PRODUCT */}

                            {itemType ===
                                'product' && (
                                <div className="mb-3">

                                    <label className="form-label">
                                        Select Product
                                    </label>

                                    <select
                                        className="form-select"
                                        value={
                                            selectedItemId
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setSelectedItemId(
                                                event
                                                    .target
                                                    .value
                                            )
                                        }
                                    >

                                        <option value="">
                                            -- Select Product --
                                        </option>

                                        {products.map(
                                            (
                                                product
                                            ) => (
                                                <option
                                                    key={getContentId(
                                                        product
                                                    )}
                                                    value={getContentId(
                                                        product
                                                    )}
                                                >
                                                    {getContentTitle(
                                                        product
                                                    )}
                                                </option>
                                            )
                                        )}

                                    </select>

                                </div>
                            )}

                            {/* CUSTOM */}

                            {itemType ===
                                'custom' && (
                                <>
                                    <div className="mb-3">

                                        <label className="form-label">
                                            Link Text
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            value={
                                                customText
                                            }
                                            placeholder="Contact Us"
                                            onChange={(
                                                event
                                            ) =>
                                                setCustomText(
                                                    event
                                                        .target
                                                        .value
                                                )
                                            }
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label className="form-label">
                                            URL
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            value={
                                                customUrl
                                            }
                                            placeholder="/contact-us"
                                            onChange={(
                                                event
                                            ) =>
                                                setCustomUrl(
                                                    event
                                                        .target
                                                        .value
                                                )
                                            }
                                        />

                                    </div>
                                </>
                            )}

                            {/* PARENT */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Parent Menu
                                </label>

                                <select
                                    className="form-select"
                                    value={
                                        parentId
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setParentId(
                                            event
                                                .target
                                                .value
                                        )
                                    }
                                >

                                    <option value="">
                                        — Main Menu —
                                    </option>

                                    {menuItems
                                        .filter(
                                            (
                                                item
                                            ) =>
                                                String(
                                                    item.id
                                                ) !==
                                                String(
                                                    editingItemId
                                                )
                                        )
                                        .map(
                                            (
                                                item
                                            ) => (
                                                <option
                                                    key={
                                                        item.id
                                                    }
                                                    value={
                                                        item.id
                                                    }
                                                >
                                                    └─{' '}
                                                    {
                                                        item.title
                                                    }
                                                </option>
                                            )
                                        )}

                                </select>

                            </div>

                            {/* BUTTONS */}

                            <div className="d-flex gap-2">

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    disabled={
                                        saving ||
                                        loadingContent
                                    }
                                    onClick={
                                        handleAddItem
                                    }
                                >

                                    {editingItemId
                                        ? 'Update Item'
                                        : 'Add to Menu'}

                                </button>

                                {editingItemId && (
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={
                                            resetForm
                                        }
                                    >
                                        Cancel
                                    </button>
                                )}

                            </div>

                        </div>

                    </div>

                </div>

                {/* =================================================
                    RIGHT
                ================================================= */}

                <div className="col-lg-7">

                    <div className="card">

                        <div className="card-header d-flex justify-content-between align-items-center">

                            <strong>
                                Menu Structure
                            </strong>

                            <button
                                type="button"
                                className="btn btn-success btn-sm"
                                disabled={
                                    saving
                                }
                                onClick={
                                    handleSaveStructure
                                }
                            >

                                <i className="bi bi-save me-1"></i>

                                {saving
                                    ? 'Saving...'
                                    : 'Save Menu'}

                            </button>

                        </div>

                        <div className="card-body">

                            {/* HELP */}

                            <div className="alert alert-info">

                                <strong>
                                    <i className="bi bi-arrows-move me-1"></i>
                                    Drag & Drop
                                </strong>

                                <ul className="mb-0 mt-2 small">

                                    <li>
                                        Drop near the
                                        <strong>
                                            top
                                        </strong>
                                        of an item to place
                                        before it.
                                    </li>

                                    <li>
                                        Drop near the
                                        <strong>
                                            bottom
                                        </strong>
                                        to place after it.
                                    </li>

                                    <li>
                                        Drop in the
                                        <strong>
                                            middle
                                        </strong>
                                        to create a submenu.
                                    </li>

                                    <li>
                                        Drop into the
                                        <strong>
                                            top-level area
                                        </strong>
                                        to make it a main
                                        menu item.
                                    </li>

                                </ul>

                            </div>

                            {/* ROOT DROP */}

                            <div
                                className="root-drop-area mb-3"
                                onDragOver={(
                                    event
                                ) => {
                                    event.preventDefault();

                                    event.dataTransfer.dropEffect =
                                        'move';

                                    setDropTargetId(
                                        'root'
                                    );

                                    setDropPosition(
                                        'root'
                                    );
                                }}
                                onDrop={
                                    handleDropToRoot
                                }
                            >

                                <i className="bi bi-arrow-up me-2"></i>

                                Drop here to make this a
                                <strong>
                                    {' '}
                                    Main Menu Item
                                </strong>

                            </div>

                            {/* MENU */}

                            {rootItems.length ===
                            0 ? (

                                <div className="text-center text-muted py-5">

                                    <i
                                        className="bi bi-list-ul"
                                        style={{
                                            fontSize:
                                                '40px'
                                        }}
                                    ></i>

                                    <div className="mt-2">
                                        No menu items.
                                    </div>

                                </div>

                            ) : (

                                <div>

                                    {rootItems.map(
                                        (
                                            item
                                        ) =>
                                            renderMenuItem(
                                                item,
                                                0
                                            )
                                    )}

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </div>

            {/* =================================================
                CSS
            ================================================= */}

            <style>{`

                .menu-item {
                    position: relative;
                    background: #fff;
                    border: 1px solid #dee2e6;
                    border-radius: 6px;
                    padding: 13px 15px;
                    margin-bottom: 8px;
                    transition: all 0.15s ease;
                    cursor: default;
                }

                .menu-item:hover {
                    box-shadow:
                        0 2px 8px rgba(0,0,0,0.08);
                }

                .menu-item.is-dragging {
                    opacity: 0.45;
                    transform: scale(0.99);
                }

                .menu-item.drop-inside {
                    background: #eef7ff;
                    border:
                        2px dashed #0d6efd;
                }

                .drag-handle {
                    width: 25px;
                    text-align: center;
                    color: #6c757d;
                    font-size: 20px;
                    cursor: grab;
                    user-select: none;
                }

                .drag-handle:hover {
                    color: #0d6efd;
                }

                .children-container {
                    border-left:
                        2px solid #e9ecef;
                    padding-left: 10px;
                }

                .drop-line {
                    height: 30px;
                    margin-top: -4px;
                    margin-bottom: -4px;
                    border-top:
                        3px solid #0d6efd;
                    color: #0d6efd;
                    font-size: 11px;
                    font-weight: 600;
                    padding-left: 8px;
                    display: flex;
                    align-items: center;
                }

                .root-drop-area {
                    border:
                        2px dashed #adb5bd;
                    background: #f8f9fa;
                    color: #6c757d;
                    padding: 14px;
                    border-radius: 6px;
                    text-align: center;
                    transition: all 0.15s ease;
                }

                .root-drop-area:hover {
                    border-color: #0d6efd;
                    color: #0d6efd;
                    background: #eef7ff;
                }

            `}</style>

        </div>
    );
};

export default MenuBuilder;

