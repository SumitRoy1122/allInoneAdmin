import { useState } from 'react';

function MenuItem({
    item,
    items = [],
    level = 0,
    onEdit,
    onDelete,
    onMoveUp,
    onMoveDown,
    onParentChange
}) {

    const [expanded, setExpanded] = useState(true);

    // --------------------------------------------------
    // GET CHILD ITEMS
    // --------------------------------------------------

    const children = items.filter(
        child => Number(child.parent_id) === Number(item.id)
    );


    // --------------------------------------------------
    // GET ITEM TYPE LABEL
    // --------------------------------------------------

    const getTypeLabel = () => {

        switch (item.item_type) {

            case 'page':
                return 'Page';

            case 'post':
                return 'Post';

            case 'product':
                return 'Product';

            case 'category':
                return 'Category';

            case 'custom':
            default:
                return 'Custom Link';
        }
    };


    // --------------------------------------------------
    // GET ITEM TYPE ICON
    // --------------------------------------------------

    const getTypeIcon = () => {

        switch (item.item_type) {

            case 'page':
                return 'bi-file-earmark-text';

            case 'post':
                return 'bi-file-post';

            case 'product':
                return 'bi-box-seam';

            case 'category':
                return 'bi-folder';

            case 'custom':
            default:
                return 'bi-link-45deg';
        }
    };


    // --------------------------------------------------
    // HANDLE PARENT CHANGE
    // --------------------------------------------------

    const handleParentChange = (e) => {

        const value = e.target.value;

        onParentChange(
            item.id,
            value ? Number(value) : null
        );
    };


    // --------------------------------------------------
    // AVAILABLE PARENTS
    // --------------------------------------------------

    const parentOptions = items.filter(parent => {

        // Cannot become its own parent
        if (Number(parent.id) === Number(item.id)) {
            return false;
        }

        // Cannot select one of its own children
        const isChild = (parentId, childId) => {

            const directChildren = items.filter(
                child =>
                    Number(child.parent_id) === Number(parentId)
            );

            for (const child of directChildren) {

                if (Number(child.id) === Number(childId)) {
                    return true;
                }

                if (isChild(child.id, childId)) {
                    return true;
                }
            }

            return false;
        };

        return !isChild(item.id, parent.id);
    });


    return (
        <div>

            {/* -------------------------------------------------- */}
            {/* MENU ITEM */}
            {/* -------------------------------------------------- */}

            <div
                className="card border mb-2"
                style={{
                    marginLeft: `${level * 30}px`
                }}
            >

                <div className="card-body py-2 px-3">

                    <div className="d-flex align-items-center">


                        {/* DRAG HANDLE */}

                        <div
                            className="me-3 text-muted"
                            style={{
                                cursor: 'grab'
                            }}
                            title="Drag to reorder"
                        >
                            <i className="bi bi-grip-vertical fs-5"></i>
                        </div>


                        {/* EXPAND / COLLAPSE */}

                        {children.length > 0 ? (

                            <button
                                type="button"
                                className="btn btn-sm btn-light me-2"
                                onClick={() =>
                                    setExpanded(!expanded)
                                }
                                title={
                                    expanded
                                        ? 'Collapse'
                                        : 'Expand'
                                }
                            >

                                <i
                                    className={
                                        expanded
                                            ? 'bi bi-chevron-down'
                                            : 'bi bi-chevron-right'
                                    }
                                ></i>

                            </button>

                        ) : (

                            <div
                                style={{
                                    width: '34px'
                                }}
                            />

                        )}


                        {/* ICON */}

                        <div
                            className="rounded bg-light d-flex align-items-center justify-content-center me-3"
                            style={{
                                width: '40px',
                                height: '40px'
                            }}
                        >

                            <i
                                className={`bi ${getTypeIcon()} text-primary`}
                            ></i>

                        </div>


                        {/* TITLE */}

                        <div className="flex-grow-1">

                            <div className="fw-semibold">

                                {item.title || 'Untitled Menu Item'}

                            </div>


                            <div className="small text-muted">

                                <span className="me-2">
                                    {getTypeLabel()}
                                </span>


                                {item.item_id && (
                                    <span className="me-2">
                                        ID: {item.item_id}
                                    </span>
                                )}


                                {item.url && (
                                    <span>
                                        {item.url}
                                    </span>
                                )}

                            </div>

                        </div>


                        {/* STATUS */}

                        <div className="me-3">

                            {item.status === 'active' ? (

                                <span className="badge bg-success">
                                    Active
                                </span>

                            ) : (

                                <span className="badge bg-secondary">
                                    Inactive
                                </span>

                            )}

                        </div>


                        {/* TARGET */}

                        {item.target === '_blank' && (

                            <span
                                className="badge bg-light text-dark border me-3"
                                title="Opens in new tab"
                            >

                                <i className="bi bi-box-arrow-up-right"></i>

                            </span>

                        )}


                        {/* ACTIONS */}

                        <div className="d-flex gap-1">


                            {/* MOVE UP */}

                            <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() =>
                                    onMoveUp(item)
                                }
                                title="Move Up"
                            >

                                <i className="bi bi-chevron-up"></i>

                            </button>


                            {/* MOVE DOWN */}

                            <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() =>
                                    onMoveDown(item)
                                }
                                title="Move Down"
                            >

                                <i className="bi bi-chevron-down"></i>

                            </button>


                            {/* EDIT */}

                            <button
                                type="button"
                                className="btn btn-sm btn-outline-primary"
                                onClick={() =>
                                    onEdit(item)
                                }
                                title="Edit"
                            >

                                <i className="bi bi-pencil"></i>

                            </button>


                            {/* DELETE */}

                            <button
                                type="button"
                                className="btn btn-sm btn-outline-danger"
                                onClick={() =>
                                    onDelete(item.id)
                                }
                                title="Delete"
                            >

                                <i className="bi bi-trash"></i>

                            </button>

                        </div>

                    </div>


                    {/* -------------------------------------------------- */}
                    {/* ITEM OPTIONS */}
                    {/* -------------------------------------------------- */}

                    <div className="mt-3 pt-3 border-top">

                        <div className="row g-2">


                            {/* PARENT */}

                            <div className="col-md-5">

                                <label className="form-label small mb-1">
                                    Parent Menu
                                </label>

                                <select
                                    className="form-select form-select-sm"
                                    value={item.parent_id || ''}
                                    onChange={handleParentChange}
                                >

                                    <option value="">
                                        No Parent
                                    </option>

                                    {parentOptions.map(parent => (

                                        <option
                                            key={parent.id}
                                            value={parent.id}
                                        >

                                            {'— '.repeat(
                                                getParentLevel(
                                                    parent,
                                                    items
                                                )
                                            )}

                                            {parent.title}

                                        </option>

                                    ))}

                                </select>

                            </div>


                            {/* SORT ORDER */}

                            <div className="col-md-2">

                                <label className="form-label small mb-1">
                                    Order
                                </label>

                                <input
                                    type="number"
                                    className="form-control form-control-sm"
                                    value={item.sort_order ?? 0}
                                    readOnly
                                />

                            </div>


                            {/* TYPE */}

                            <div className="col-md-2">

                                <label className="form-label small mb-1">
                                    Type
                                </label>

                                <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    value={getTypeLabel()}
                                    readOnly
                                />

                            </div>


                            {/* TARGET */}

                            <div className="col-md-3">

                                <label className="form-label small mb-1">
                                    Link Target
                                </label>

                                <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    value={
                                        item.target === '_blank'
                                            ? 'New Window'
                                            : 'Same Window'
                                    }
                                    readOnly
                                />

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* -------------------------------------------------- */}
            {/* CHILD ITEMS */}
            {/* -------------------------------------------------- */}

            {expanded && children.length > 0 && (

                <div>

                    {children
                        .sort(
                            (a, b) =>
                                Number(a.sort_order || 0) -
                                Number(b.sort_order || 0)
                        )
                        .map(child => (

                            <MenuItem
                                key={child.id}
                                item={child}
                                items={items}
                                level={level + 1}
                                onEdit={onEdit}
                                onDelete={onDelete}
                                onMoveUp={onMoveUp}
                                onMoveDown={onMoveDown}
                                onParentChange={onParentChange}
                            />

                        ))}

                </div>

            )}

        </div>
    );
}


// --------------------------------------------------
// GET PARENT LEVEL
// --------------------------------------------------

function getParentLevel(item, items) {

    let level = 0;

    let currentParentId = item.parent_id;

    while (currentParentId) {

        const parent = items.find(
            item =>
                Number(item.id) ===
                Number(currentParentId)
        );

        if (!parent) {
            break;
        }

        level++;

        currentParentId = parent.parent_id;
    }

    return level;
}


export default MenuItem;
